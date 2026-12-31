/**
 * A thing that can be shorn: a letter, a clock, the sun, the sky.
 *
 * Each piece has its own canvas and a coarse grid of cells over it. The
 * clipper makes the canvas transparent and the cells dead. Once enough of it
 * is gone the rest falls off and `onpop` runs, which is where the rules of the
 * game change.
 */
import { lose, patch, save } from "./state";
import { pop as popSound } from "./sound";
import { R, S, TAU, clamp, debris, rnd, shaggy, tuft, type Ctx, type Sprite } from "./world";

const PAD = 9;

export interface PieceOpts {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Paints into (0,0)-(w,h). */
  draw: (c: Ctx) => void;
  cell?: number;
  /** How long the hair stands on the GPU, 0 to 1. */
  nap?: number;
  /** The clipper slides over it. */
  solid?: boolean;
  /** Never buried. */
  top?: boolean;
  /** See Sprite.curl */
  curl?: number;
  /** Without a GPU: hairs per cell, their length and lie. */
  fur?: number;
  len?: number;
  flow?: number;
  /** The share that must go before the rest falls off. */
  pop?: number;
  /** Small enough that a graze cuts it, whatever is on top. */
  loose?: boolean;
  /** How much it slows the clipper. */
  drag?: number;
  wool?: boolean;
  /** Stays gone after a reload. */
  keep?: boolean;
  /** Part of the game-over overlay. */
  ov?: boolean;
  /** Repainted while in use, so the cuts must be remembered. */
  live?: boolean;
  group?: { x: number; y: number };
  ch?: string;
  onpop?: () => void;
}

export class Piece {
  readonly o: PieceOpts;
  readonly cv = document.createElement("canvas");
  dead = false;
  /** See Sprite.v */
  v = 0;
  left = 0;
  total = 0;
  private c: Ctx;
  private cw: number;
  private rows: number;
  private cell: number;
  private px!: Uint8ClampedArray;
  private alive!: Uint8Array;
  private cuts: [number, number, number][] = [];
  private last = 0;

  /** With `like`, a copy of a piece already painted: much cheaper than painting it again. */
  constructor(o: PieceOpts, like?: Piece) {
    this.o = o;
    this.cell = o.cell ?? 4;
    this.cw = Math.ceil((o.w + PAD * 2) / this.cell);
    this.rows = Math.ceil((o.h + PAD * 2) / this.cell);
    this.cv.width = Math.ceil((o.w + PAD * 2) * R);
    this.cv.height = Math.ceil((o.h + PAD * 2) * R);
    this.c = this.cv.getContext("2d")!;
    if (!like) {
      this.paint();
      return;
    }
    this.c.drawImage(like.cv, 0, 0);
    this.c.setTransform(R, 0, 0, R, PAD * R, PAD * R);
    this.px = like.px;
    this.alive = like.alive.slice();
    this.total = this.left = like.total;
    this.v = 1;
  }

  get x() { return this.o.x + (this.o.group?.x ?? 0); }
  get y() { return this.o.y + (this.o.group?.y ?? 0); }
  get w() { return this.cv.width / R; }
  get h() { return this.cv.height / R; }
  get mid(): [number, number] { return [this.x + this.o.w / 2, this.y + this.o.h / 2]; }

  paint() {
    const { c, cell } = this;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, this.cv.width, this.cv.height);
    c.setTransform(R, 0, 0, R, PAD * R, PAD * R);
    c.save();
    this.o.draw(c);
    c.restore();
    // Shrink the picture to one pixel per cell: what is there, and in what colour.
    const small = document.createElement("canvas");
    small.width = this.cw;
    small.height = this.rows;
    const q = small.getContext("2d", { willReadFrequently: true })!;
    q.scale(1 / cell, 1 / cell);
    q.drawImage(this.cv, 0, 0, this.w, this.h);
    this.px = q.getImageData(0, 0, this.cw, this.rows).data;
    this.alive = new Uint8Array(this.cw * this.rows);
    this.total = 0;
    for (let i = 0; i < this.alive.length; i++) {
      if (this.px[i * 4 + 3]! > 90) {
        this.alive[i] = 1;
        this.total++;
      }
    }
    this.left = this.total;
    this.v++;
    if (!shaggy && this.o.fur !== 0) this.comb();
    const cuts = this.cuts;
    this.cuts = [];
    for (const [x, y, r] of cuts) this.wipe(x, y, r);
  }

  /** The colour at a cell, a little lighter or darker. */
  private tint(i: number, d: number): [number, number, number] {
    const f = (n: number) => clamp(Math.round(this.px[i * 4 + n]! + d), 0, 255);
    return [f(0), f(1), f(2)];
  }
  /** Its colour, wherever some of it is left. */
  get hue() { return this.tint(Math.max(0, this.alive.indexOf(1)), 6); }

  /** Everything grows hair: longer round the edges, lying along `flow` inside. */
  private comb() {
    const { c, cell: s, cw, alive } = this;
    const { fur = 1, len = 6, flow = 1.4 } = this.o;
    c.lineCap = "round";
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < cw; x++) {
        const i = y * cw + x;
        if (!alive[i]) continue;
        const ex = (alive[i + 1] ? 0 : 1) - (alive[i - 1] ? 0 : 1);
        const ey = (alive[i + cw] ? 0 : 1) - (alive[i - cw] ? 0 : 1);
        const edge = ex !== 0 || ey !== 0;
        const n = edge ? 2 : Math.floor(fur + Math.random());
        for (let j = 0; j < n; j++) {
          const a = edge ? Math.atan2(ey, ex) + rnd(-0.8, 0.8) : flow + rnd(-0.7, 0.7);
          const l = len * rnd(0.6, 1.2);
          const px = x * s - PAD + rnd(s);
          const py = y * s - PAD + rnd(s);
          c.strokeStyle = `rgb(${this.tint(i, rnd(-16, 16)).join()})`;
          c.lineWidth = rnd(0.8, 1.7);
          c.beginPath();
          c.moveTo(px, py);
          c.quadraticCurveTo(px + Math.cos(a + 0.5) * l * 0.6, py + Math.sin(a + 0.5) * l * 0.6, px + Math.cos(a) * l, py + Math.sin(a) * l);
          c.stroke();
        }
      }
    }
  }

  /** Living cells within a circle, in the piece's own coordinates. Stops when `fn` returns true. */
  private some(x: number, y: number, r: number, fn: (i: number) => boolean | void) {
    const s = this.cell;
    x += PAD;
    y += PAD;
    const x1 = Math.min(this.cw - 1, Math.floor((x + r) / s));
    const y1 = Math.min(this.rows - 1, Math.floor((y + r) / s));
    for (let v = Math.max(0, Math.floor((y - r) / s)); v <= y1; v++) {
      for (let u = Math.max(0, Math.floor((x - r) / s)); u <= x1; u++) {
        const i = v * this.cw + u;
        if (this.alive[i] && Math.hypot((u + 0.5) * s - x, (v + 0.5) * s - y) <= r && fn(i)) return true;
      }
    }
    return false;
  }

  touches(x: number, y: number, r: number) {
    return this.some(x - this.x, y - this.y, r, () => true);
  }

  private wipe(x: number, y: number, r: number) {
    let n = 0;
    this.some(x, y, r, (i) => {
      this.alive[i] = 0;
      this.last = i;
      n++;
    });
    if (!n) return 0;
    this.left -= n;
    this.v++;
    const c = this.c;
    c.globalCompositeOperation = "destination-out";
    c.fillStyle = "#000";
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    for (let j = 0; j < 5; j++) {
      const a = rnd(TAU);
      c.moveTo(x, y);
      c.arc(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, r * 0.33, 0, TAU);
    }
    c.fill();
    c.globalCompositeOperation = "source-over";
    if (this.o.live) this.cuts.push([x, y, r]);
    return n;
  }

  /** Take a bite, throwing up more or less `dust`. Returns how many cells came off. */
  cut(x: number, y: number, r: number, dust = 1) {
    if (this.dead || this.o.solid) return 0;
    if (x + r < this.x - PAD || y + r < this.y - PAD || x - r > this.x + this.o.w + PAD || y - r > this.y + this.o.h + PAD) return 0;
    const n = this.wipe(x - this.x, y - this.y, r);
    if (!n) return 0;
    S.dirty = true;
    for (let k = Math.min(5, n * 0.14) * dust; k > 0; k--) {
      if (Math.random() > Math.min(0.9, k)) continue;
      tuft(x + rnd(-r, r) * 0.7, y + rnd(-r, r) * 0.7, this.tint(this.last, 6), this.o.wool ? 1.35 : 0.8);
    }
    if (1 - this.left / this.total >= (this.o.pop ?? 0.5)) this.fall();
    return n;
  }

  /** Enough: drop what is left, without counting it as shorn. */
  drop() {
    if (this.dead) return;
    this.dead = true;
    debris.push({ sprite: this.sprite(), vx: rnd(-60, 60), vy: -140, va: rnd(-2, 2) });
  }

  private fall() {
    const { o } = this;
    const col = this.hue;
    this.drop();
    for (let j = 0; j < (o.wool ? 8 : 7); j++) tuft(this.x + rnd(o.w), this.y + rnd(o.h), col, o.wool ? 1.4 : 0.9);
    popSound();
    if (o.keep) lose(o.id);
    if (!o.wool) patch({ other: save.peek().other + 1 });
    o.onpop?.();
  }

  sprite(): Sprite {
    const [x, y] = this.mid;
    const fidget = S.itch && S.t % 2.2 < 0.55 && S.itch() === this;
    return {
      cv: this.cv, v: this.v, w: this.w, h: this.h, fur: this.o.nap ?? 0.15, curl: this.o.curl,
      x: x - this.o.w / 2 - PAD + this.w / 2, y: y - this.o.h / 2 - PAD + this.h / 2,
      rot: fidget ? Math.sin(S.t * 38) * 0.1 : 0,
      dim: !this.o.loose && !this.o.ov,
    };
  }
}
