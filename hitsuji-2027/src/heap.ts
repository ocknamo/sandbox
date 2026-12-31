/**
 * The wool shorn so far. It never goes away: it piles up in front of
 * everything, until neither the sheep nor the prices can be seen. The blade
 * can dig a hole to look through, which soon fills in again.
 */
import { H, S, W, blade, clamp, rnd, tuft, type Actor, type Ctx, type Sprite } from "./world";

const COL = 6; // width of one column of the pile
const PAD = 18; // how far it goes on past the sides of the screen
const REFILL = 1.8; // seconds for a hole to close
const CURL = 1.5;
/** The pile grows by whole rows of locks, so the hair already there stays put. */
const ROW = 11 * CURL;

export class Heap implements Actor {
  readonly dead = false;
  private cols: Float32Array;
  private art = document.createElement("canvas");
  private c: Ctx;
  private v = 0;
  private tall = 0;
  private drawn = -1;
  private wait = 0;
  private sunk = 0;
  private fall = 0;

  private holes: { x: number; y: number; r: number; t: number }[] = [];

  /** `n` sheep are in it already. */
  constructor(private n: number) {
    this.c = this.art.getContext("2d")!;
    this.cols = new Float32Array(Math.ceil((W + PAD * 2) / COL) + 1);
    const goal = this.goal();
    const [p, q] = [rnd(6), rnd(6)];
    this.cols.forEach((_, i) => (this.cols[i] = goal * (1 + 0.13 * Math.sin(i * 0.09 + p) + 0.07 * Math.sin(i * 0.23 + q))));
  }

  /** A hundred bury the shop, and somewhere past a thousand the screen is full. */
  private goal() {
    return H * Math.min(1.2, 0.85 * (this.n / 1000) ** 0.55);
  }

  /** The surface, at x. */
  at(x: number) {
    const i = clamp(Math.round((x + PAD) / COL), 0, this.cols.length - 1);
    return H - this.cols[i]! + this.sunk;
  }

  /** One sheep's worth, mostly where it was shorn. */
  add(x: number) {
    this.n++;
    let have = 0;
    for (const h of this.cols) have += h;
    let more = Math.max(0, this.goal() * this.cols.length - have) * COL;
    for (let k = 0; k < 5; k++) {
      const at = k < 3 ? x + rnd(-70, 70) : rnd(W);
      const wide = rnd(28, 60);
      const high = Math.min(more / 5 / (wide * 1.77), 60);
      this.cols.forEach((h, i) => (this.cols[i] = h + high * Math.exp(-(((i * COL - PAD - at) / wide) ** 2))));
    }
    this.v++;
  }

  tick(dt: number) {
    if (this.fall) {
      this.fall += 1500 * dt;
      this.sunk += this.fall * dt;
    }
    this.dig();
    this.wait -= dt;
    if ((this.v === this.drawn && !this.holes.length) || this.wait > 0) return;
    this.wait = 0.05;
    // Too steep to hold: it slides.
    const c = this.cols;
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 1; i < c.length; i++) {
        const over = c[i]! - c[i - 1]!;
        const slip = (Math.abs(over) - COL * 0.8) * 0.3;
        if (slip <= 0) continue;
        c[i]! -= Math.sign(over) * slip;
        c[i - 1]! += Math.sign(over) * slip;
      }
    }
    this.holes = this.holes.filter((h) => S.t - h.t < REFILL);
    this.drawn = ++this.v;
    this.paint();
  }

  private dig() {
    if (!blade.seen || blade.life <= 0 || blade.y < this.at(blade.x) - 20) return;
    const { x, y } = blade;
    const last = this.holes.at(-1);
    if (last && Math.hypot(last.x - x, last.y - y) < 12) {
      last.t = S.t;
      return;
    }
    this.holes.push({ x, y, r: (S.blade ?? 19) * 1.1 + 22, t: S.t });
    if (blade.on && Math.random() < 0.4) tuft(x, y, [255, 245, 226], 1);
  }

  /** Down with everything else, at the end. */
  drop() { this.fall ||= 60; }
  hit() { return false; }

  private paint() {
    const { c, cols, art } = this;
    const most = Math.max(...cols);
    this.tall = Math.ceil((most + 14) / ROW) * ROW;
    art.width = Math.ceil((W + PAD * 2) / 2);
    art.height = Math.ceil(this.tall / 2);
    c.setTransform(0.5, 0, 0, 0.5, 0, 0);
    const shade = c.createLinearGradient(0, this.tall - most, 0, this.tall);
    shade.addColorStop(0, "#fffaf0");
    shade.addColorStop(Math.min(0.9, 90 / Math.max(most, 1)), "#f3eadb");
    shade.addColorStop(1, "#d9cec0");
    c.fillStyle = shade;
    c.beginPath();
    c.moveTo(0, this.tall);
    cols.forEach((h, i) => c.lineTo(i * COL, this.tall - h));
    c.lineTo(W + PAD * 2, this.tall);
    c.fill();
    // Lumps along the top.
    cols.forEach((h, i) => {
      if (i % 4 || h < 8) return;
      c.beginPath();
      c.arc(i * COL, this.tall - h + 6, Math.min(h * 0.6, 13 + ((i * 7) % 6)), 0, 7);
      c.fill();
    });
    c.globalCompositeOperation = "destination-out";
    for (const h of this.holes) {
      const left = 1 - ((S.t - h.t) / REFILL) ** 2;
      if (left <= 0) continue;
      c.beginPath();
      c.arc(h.x + PAD, h.y - (H - this.tall), h.r * left, 0, 7);
      c.fill();
    }
    c.globalCompositeOperation = "source-over";
  }

  sprite(): Sprite {
    return {
      cv: this.art, v: this.drawn, x: W / 2, y: H - this.tall / 2 + this.sunk, w: W + PAD * 2, h: Math.max(1, this.tall),
      rot: 0, curl: CURL, fur: 0.5, dim: true,
    };
  }
}
