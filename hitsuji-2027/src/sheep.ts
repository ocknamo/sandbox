/** ヒツジ. The body cannot be shorn, only tickled; the wool on it is made of pieces. */
import { Piece } from "./piece";
import { baa } from "./sound";
import { patch, save } from "./state";
import { CREAM, R, S, TAU, rnd, say, type Ctx, type Sprite } from "./world";

export const oval = (c: Ctx, x: number, y: number, a: number, b: number, rot = 0) => {
  c.beginPath();
  c.ellipse(x, y, a, b, rot, 0, TAU);
  c.fill();
};
export const slab = (c: Ctx, x: number, y: number, w: number, h: number, r: number) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
};
export type Disc = [x: number, y: number, r: number];
export const trace = (c: Ctx, list: Disc[]) => {
  for (const [x, y, r] of list) {
    c.moveTo(x + r, y);
    c.arc(x, y, r, 0, TAU);
  }
};
export const discs = (c: Ctx, col: string, list: Disc[]) => {
  c.fillStyle = col;
  c.beginPath();
  trace(c, list);
  c.fill();
};

/** The clipper, its cutting edge at the origin. */
export function clipper(c: Ctx, col = "#d3312b", dark = "#98201f") {
  c.save();
  c.rotate(-0.5);
  c.fillStyle = dark;
  slab(c, -14, 13, 30, 66, 12);
  c.fillStyle = col;
  slab(c, -15, 11, 25, 64, 11);
  c.fillStyle = CREAM;
  slab(c, -7, 34, 8, 17, 4);
  c.fillStyle = "#8d97a6";
  slab(c, -17, 1, 34, 14, 3);
  c.fillStyle = "#dfe6ee";
  slab(c, -17, 0, 34, 8, 2);
  for (let i = 0; i < 7; i++) c.fillRect(-16 + i * 4.8, -6, 2.8, 8);
  c.restore();
}

/** Half width, half height, colour, shade, nap. Outermost last. */
const LAYERS: [number, number, string, string, number][] = [
  [108, 74, "#e6c793", "#c0925d", 0.5],
  [127, 90, "#f3ddb4", "#d2ae7a", 0.72],
  [148, 108, "#fff5e2", "#e2c9a4", 1],
];

/** Redrawn every frame onto a canvas of its own. */
class Puppet {
  private cv = document.createElement("canvas");
  private c = this.cv.getContext("2d")!;
  private v = 0;
  constructor(w: number, h: number, private s: number, private fur: number) {
    this.cv.width = Math.ceil(w * s * R);
    this.cv.height = Math.ceil(h * s * R);
  }
  draw(x: number, y: number, paint: (c: Ctx) => void): Sprite {
    const { c, cv, s } = this;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cv.width, cv.height);
    c.setTransform(R * s, 0, 0, R * s, cv.width / 2, cv.height / 2);
    paint(c);
    return { cv, v: ++this.v, x, y, w: cv.width / R, h: cv.height / R, rot: 0, fur: this.fur, dim: true };
  }
}

export interface SheepOpts {
  onbald?: () => void;
  onland?: () => void;
  landY?: number;
  /** Walk to this x. */
  tx?: number;
  walk?: boolean;
  /** Never wanders, even with the fence down. */
  stay?: boolean;
  /** Paces across the ending; the value is the phase. */
  roam?: number;
  air?: boolean;
  sleepy?: boolean;
  /** Holds a clipper of its own. */
  barber?: boolean;
}

export class Sheep {
  readonly at: { x: number; y: number };
  dead = false;
  hop = 0;
  hopV = 0;
  fall = 0;
  landed = false;
  o: SheepOpts;
  private wools: Piece[] = [];
  private done = false;
  private blink = rnd(3);
  private body: Puppet;
  private face: Puppet;

  constructor(x: number, y: number, readonly s: number, layers: number[], o: SheepOpts = {}) {
    this.at = { x, y };
    this.o = o;
    this.body = new Puppet(360, 420, s, 0.09);
    this.face = new Puppet(130, 110, s, 0.07);
    S.list.push(this);
    for (const n of layers) this.grow(n);
    S.list.push(new Head(this));
  }

  get bald() { return this.wools.every((w) => w.dead); }
  headAt(): [number, number] { return [this.at.x - 122 * this.s, this.at.y - this.hop - 34 * this.s]; }
  handAt(): [number, number] { return [this.at.x + 118 * this.s, this.at.y - this.hop - 122 * this.s + Math.sin(S.t * 5) * 8]; }
  hit(x: number, y: number) { return Math.hypot((x - this.at.x) / 98, (y - this.at.y) / 64) < this.s; }
  jump(v: number) { this.hopV = v; }
  cry(big = 1, pitch = 1) {
    const [x, y] = this.headAt();
    say(x, y - 60 * this.s, big);
    baa(pitch);
  }

  private grow(n: number) {
    const [a, b, col, shade, nap] = LAYERS[n]!;
    const s = this.s;
    const w = (a * 2 + 20) * s;
    const h = (b * 2 + 20) * s;
    const p = new Piece({
      id: "wool", x: -w / 2, y: -h / 2 - 6 * s, w, h, group: this.at, cell: 6, nap, fur: 2, len: 9 * s + 2, pop: 0.8, wool: true, drag: 4,
      draw(c) {
        c.translate(w / 2, h / 2);
        c.scale(s, s);
        const rim: Disc[] = Array.from({ length: 15 }, (_, i) => {
          const t = (i / 15) * TAU;
          return [Math.cos(t) * (a - 20), Math.sin(t) * (b - 20), 26 + ((i * 7) % 5)];
        });
        discs(c, shade, rim);
        oval(c, 0, 0, a - 10, b - 10);
        c.beginPath();
        trace(c, rim);
        c.ellipse(0, 0, a - 10, b - 10, 0, 0, TAU);
        c.clip();
        discs(c, col, rim.map(([x, y, r]) => [x - 5, y - 13, r]));
        oval(c, -5, -12, a - 12, b - 12);
        c.strokeStyle = shade;
        c.lineWidth = 3.5;
        c.lineCap = "round";
        for (let y = -b + 28, row = 0; y < b - 20; y += 30, row++) {
          for (let x = -a + 26 + (row % 2) * 18; x < a - 14; x += 38) {
            if (Math.hypot(x / a, y / b) > 0.85) continue;
            c.beginPath();
            c.arc(x, y, 9, 2.6, 6.6);
            c.stroke();
          }
        }
      },
      onpop: () => {
        if (!this.bald || this.done) return;
        this.done = true;
        patch({ sheep: save.peek().sheep + 1 });
        this.jump(330);
        this.cry(1.2, 1.15);
        this.o.onbald?.();
      },
    });
    this.wools.push(p);
    S.list.push(p);
  }

  sprite() { return this.body.draw(this.at.x, this.at.y, (c) => this.paint(c)); }

  private paint(c: Ctx) {
    const swing = this.o.walk ? Math.sin(S.t * 9) * 7 : 0;
    const up = this.hop / this.s;
    if (!this.o.air) {
      c.fillStyle = "rgba(16,45,44,.4)";
      oval(c, 0, 134, 122, 17);
    }
    c.translate(0, -up);
    c.strokeStyle = "#3b2330";
    c.lineWidth = 17;
    c.lineCap = "round";
    for (const [x, d] of [[-62, swing], [-28, -swing], [38, swing], [70, -swing]] as const) {
      c.beginPath();
      c.moveTo(x, 40);
      c.lineTo(x + d, 122);
      c.stroke();
    }
    c.fillStyle = "#d98f7e";
    oval(c, 0, 2, 100, 67);
    c.save();
    c.clip();
    c.fillStyle = "#f3b8a2";
    oval(c, -6, -10, 98, 62);
    c.strokeStyle = "#c97a6c";
    c.lineWidth = 2.5;
    // A careless job: nicks and missed bits.
    for (const [x, y] of [[-50, -20], [-12, 18], [30, -28], [60, 10], [8, -44], [-34, 36]] as const) {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 6, y - 9);
      c.moveTo(x + 7, y + 2);
      c.lineTo(x + 13, y - 6);
      c.stroke();
    }
    c.restore();
    c.fillStyle = "#f3b8a2";
    oval(c, 101, -14 + Math.sin(S.t * 12) * 3, 14, 9, -0.6);
    if (this.o.barber) {
      const [hx, hy] = this.handAt();
      const x = (hx - this.at.x) / this.s;
      const y = (hy - this.at.y) / this.s + up;
      c.strokeStyle = "#3b2330";
      c.lineWidth = 17;
      c.beginPath();
      c.moveTo(66, -20);
      c.quadraticCurveTo(118, -34, x + 14, y + 42);
      c.stroke();
      c.translate(x, y);
      c.scale(1.25, 1.25);
      clipper(c, "#2f63a8", "#1f4478");
    }
  }

  faceSprite() {
    const [x, y] = this.headAt();
    return this.face.draw(x, y, (c) => this.paintFace(c));
  }

  private paintFace(c: Ctx) {
    const shut = this.o.sleepy || (S.t + this.blink) % 3.4 < 0.13;
    c.rotate(Math.sin(S.t * 1.7 + this.blink) * 0.05);
    c.fillStyle = "#2f1a28";
    oval(c, 32, -14, 25, 10, 0.4);
    oval(c, -30, -12, 23, 9, -0.4);
    c.fillStyle = "#4a2c3a";
    oval(c, 0, 4, 29, 40);
    c.fillStyle = "#5d3a49";
    oval(c, -5, -3, 21, 30);
    c.lineCap = "round";
    for (const m of [-1, 1]) {
      c.save();
      c.scale(m, 1);
      c.lineWidth = 11;
      c.strokeStyle = "#d8b48c";
      c.beginPath();
      c.arc(27, -25, 14, 3.4, 7.4);
      c.stroke();
      c.restore();
    }
    for (const m of [-12, 12]) {
      if (shut) {
        c.strokeStyle = CREAM;
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(m - 7, -2);
        c.lineTo(m + 7, -2);
        c.stroke();
      } else {
        c.fillStyle = CREAM;
        oval(c, m, -3, 9, 10);
        c.fillStyle = "#1b0d18";
        slab(c, m - 6, -5, 12, 5, 2);
      }
    }
    c.strokeStyle = "#f0b6a4";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-6, 24);
    c.lineTo(0, 29);
    c.lineTo(6, 24);
    c.moveTo(0, 29);
    c.lineTo(0, 34);
    c.stroke();
    if (this.bald) {
      c.fillStyle = "rgba(240,110,100,.55)";
      oval(c, -18, 12, 7, 4);
      oval(c, 18, 12, 7, 4);
    }
  }

  tick(dt: number) {
    if (!this.hopV && this.hop <= 0) return;
    this.hop += this.hopV * dt;
    this.hopV -= 1300 * dt;
    if (this.hop <= 0) this.hop = this.hopV = 0;
  }
}

/** In front of the wool, so a separate thing in the drawing order. */
export class Head {
  constructor(readonly sheep: Sheep) {}
  get dead() { return this.sheep.dead; }
  sprite() { return this.sheep.faceSprite(); }
  hit(x: number, y: number) {
    const [hx, hy] = this.sheep.headAt();
    return Math.hypot(x - hx, (y - hy) * 0.8) < 36 * this.sheep.s;
  }
}
