/**
 * A sheep-shearing factory that grows out of one sheep in a field.
 *
 * At first there is only shearing, one sheep at a time. The tenth is an
 * achievement, and opens the shop; each one after that adds one more thing.
 *
 * Sheep ride past on belts. What is shorn is money, by hand or by machine;
 * what is not rides off the other end. More sheep need more blades, more
 * blades need more sheep, and which of the two is short can be seen on the
 * belt. It ends when 全部 is bought.
 *
 * Nobody mentions it, but the price tags are made of the same stuff as the
 * sheep: shear the 1 off 1200 and it costs 200.
 */
import { Heap } from "./heap";
import { board, button, line, note, scenery } from "./parts";
import { Piece } from "./piece";
import { Sheep, clipper, fleece } from "./sheep";
import * as sound from "./sound";
import { finished, patch, save, type Farm } from "./state";
import { stagehand } from "./stages";
import { CREAM, FONT, H, INK, R, S, W, after, blade, clamp, debris, float, rnd, shaggy, tuft, type Ctx, type Sprite } from "./world";

/** Drawn once and shared: a flock redrawn by hand every frame would cost too much. */
interface Stills { legs: Sprite[]; air: Sprite; face: Sprite; shy: Sprite; key: number }
let stills: Stills | undefined;
function pose(): Stills {
  if (stills?.key === R) return stills;
  const still = (air: boolean, step: number) => new Sheep(0, 0, 1, [], { ghost: true, air, step, walk: true });
  return (stills = {
    key: R,
    legs: [-7, 7].map((step) => still(false, step).sprite()),
    air: still(true, 7).sprite(),
    face: still(false, 0).faceSprite(),
    shy: still(true, 0).faceSprite(),
  });
}

const molds = new Map<string, Piece>();
function wool(s: number, layer: number, at: { x: number; y: number }, onpop: () => void) {
  const o = { ...fleece(layer, s), group: at, pop: 0.5, onpop };
  const key = `${layer} ${s} ${R} ${shaggy}`;
  let mold = molds.get(key);
  if (!mold) {
    if (molds.size > 12) molds.clear();
    molds.set(key, (mold = new Piece(o)));
  }
  return new Piece(o, mold);
}

export class Lamb {
  dead = false;
  bald = false;
  readonly at: { x: number; y: number };
  readonly wool: Piece;
  readonly face = new Face(this);
  /** Rides the belt until it is thrown. */
  flying = false;
  lane = 0;
  vx = 0;
  vy = 0;
  rot = 0;
  spin = 0;
  phase = rnd(9);
  constructor(x: number, public ty: number, readonly s: number, layer: number, onbald: (l: Lamb) => void) {
    this.at = { x, y: ty };
    this.wool = wool(s, layer, this.at, () => {
      this.bald = true;
      onbald(this);
    });
  }
  hit() { return false; }
  /** Off it goes, the way the blade was going. */
  launch(power: number) {
    const v = Math.hypot(blade.vx, blade.vy) + 1;
    this.vx = (blade.vx / v) * 420 * power + rnd(-160, 160);
    this.vy = -rnd(620, 900) * power;
    this.spin = rnd(6, 13) * (this.vx < 0 ? -1 : 1);
    this.flying = true;
  }
  /** `belt` is how fast the ground moves under it. */
  tick(dt: number, belt = 0) {
    const { at } = this;
    if (this.flying) {
      this.vy += 1500 * dt;
      at.x += this.vx * dt;
      at.y += this.vy * dt;
      this.rot += this.spin * dt;
      if (at.y > H + 300) this.dead = true;
      return;
    }
    at.x -= belt * dt;
    // A little hop when shorn, and a jog while riding.
    at.y += this.vy * dt;
    this.vy += 1500 * dt;
    if (at.y >= this.ty) {
      at.y = this.ty;
      this.vy = 0;
    }
  }
  private put(of: Sprite, dx: number, dy: number): Sprite {
    const { at, s, rot } = this;
    const c = Math.cos(rot) * s;
    const n = Math.sin(rot) * s;
    return { ...of, x: at.x + dx * c - dy * n, y: at.y + dx * n + dy * c, w: of.w * s, h: of.h * s, rot };
  }
  sprite() {
    const p = pose();
    return this.put(this.flying ? p.air : p.legs[Math.floor(S.t * 9 + this.phase) % 2]!, 0, 0);
  }
  faceSprite() {
    return this.put(this.bald ? pose().shy : pose().face, -122, -34);
  }
}
class Face {
  constructor(readonly lamb: Lamb) {}
  get dead() { return this.lamb.dead; }
  hit() { return false; }
  sprite() { return this.lamb.faceSprite(); }
}


// ---- what is for sale ----

interface Ware {
  name: string;
  /** First price, and how much dearer each one is than the last. */
  price: number;
  grow: number;
  max: number;
  icon: (c: Ctx) => void;
}
const stroke = (c: Ctx, col: string, w: number, ...p: [number, number][]) => {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.lineCap = c.lineJoin = "round";
  c.beginPath();
  for (const [x, y] of p) c.lineTo(x, y);
  c.stroke();
};
const ball = (c: Ctx, col: string, x: number, y: number, r: number) => {
  c.fillStyle = col;
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
};
const small = (c: Ctx, k: number, x: number, y: number, col?: string, dark?: string) => {
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  clipper(c, col, dark);
  c.restore();
};
const BLADE = 0;
const SHEEP = 1;
const ARM = 2;
const NAP = 3;
const LINE = 4;
const ALL = 5;
/** Belt taken up by one sheep, at full size. */
const GAP = 236;
export const WARES: Ware[] = [
  { name: "刃", price: 5, grow: 1.75, max: 12, icon: (c) => small(c, 0.42, -6, -12) },
  {
    name: "ヒツジ", price: 3, grow: 1.5, max: 11,
    icon(c) {
      for (const [x, y] of [[-6, -3], [4, -5], [9, 2], [-1, 4]] as const) ball(c, "#fff5e2", x, y, 8);
      ball(c, "#4a2c3a", -13, 0, 6);
    },
  },
  {
    name: "機械", price: 8, grow: 1.5, max: 20,
    icon(c) {
      stroke(c, "#5c6675", 5, [12, -16], [-8, -16], [-8, -4]);
      small(c, 0.3, -12, -2, "#2f63a8", "#1f4478");
    },
  },
  {
    name: "毛なみ", price: 18, grow: 3.05, max: 9,
    icon(c) {
      for (const x of [-10, -2, 6, 14]) stroke(c, x > 0 ? "#e2a72e" : "#c0925d", 4, [x, 13], [x + 3, 0], [x - 3, -13]);
    },
  },
  {
    name: "ライン", price: 45, grow: 4.6, max: 4,
    icon(c) {
      stroke(c, "#5c6675", 16, [-12, 4], [12, 4]);
      stroke(c, "#2b1730", 10, [-12, 4], [12, 4]);
      ball(c, CREAM, -11, 4, 3);
      ball(c, CREAM, 11, 4, 3);
    },
  },
  { name: "全部", price: 1080000, grow: 1, max: 1, icon: (c) => { ball(c, "#d3312b", 0, 0, 15); } },
];
const cost = (i: number, level: number) => Math.round(WARES[i]!.price * WARES[i]!.grow ** level);

export const newFarm = (): Farm => ({ wool: 0, levels: WARES.map(() => 0), steel: WARES.map(() => 0), shorn: 0, feats: [], ms: 0, rate: 0, at: Date.now() });

interface Feat {
  id: string;
  name: string;
  /** Earned by this many sheep. The rest are earned by doing something. */
  at?: number;
  /** The ware it puts in the shop. */
  opens?: number;
}
const FEATS: Feat[] = [
  { id: "first", name: "見習い", at: 10, opens: BLADE },
  { id: "belt", name: "流れ作業", at: 25, opens: SHEEP },
  { id: "arm", name: "機械化", at: 40, opens: ARM },
  { id: "nap", name: "いい毛", at: 80, opens: NAP },
  { id: "108", name: "煩悩", at: 108 },
  { id: "line", name: "増築", at: 150, opens: LINE },
  { id: "1000", name: "千匹", at: 1000, opens: ALL },
  { id: "combo", name: "ノリノリ" },
  { id: "haggle", name: "値切り上手" },
  { id: "sky", name: "空も毛" },
  { id: "self", name: "自腹" },
  { id: "feat", name: "実績も毛" },
];

/** A shearing arm over a belt. */
interface Arm { line: number; x: number; y: number; phase: number }

let armArt: { key: number; post: HTMLCanvasElement; head: HTMLCanvasElement } | undefined;
function armStills() {
  if (armArt?.key === R) return armArt;
  const make = (w: number, h: number, paint: (c: Ctx) => void) => {
    const cv = document.createElement("canvas");
    cv.width = w * R;
    cv.height = h * R;
    const c = cv.getContext("2d")!;
    c.scale(R, R);
    c.translate(w / 2, h / 2);
    paint(c);
    return cv;
  };
  return (armArt = {
    key: R,
    post: make(60, 300, (c) => {
      stroke(c, "#454d5a", 20, [8, -140], [8, 140]);
      stroke(c, "#8d97a6", 11, [5, -140], [5, 140]);
    }),
    head: make(120, 160, (c) => {
      c.translate(-18, -40);
      c.scale(1.3, 1.3);
      clipper(c, "#2f63a8", "#1f4478", 24);
    }),
  });
}

/** Offline, wool still grows: half the going rate, for up to eight hours. */
export function wake(f: Farm): number {
  const away = clamp((Date.now() - f.at) / 1000, 0, 8 * 3600);
  return away > 20 ? Math.floor(f.rate * away * 0.5) : 0;
}

export function farm() {
  // A factory saved before there were achievements starts over: its beginning was a different one.
  const kept = save.peek().farm;
  const f: Farm = kept?.feats ? structuredClone(kept) : newFarm();
  const lv = f.levels;
  const open = (i: number) => lv[i]! > 0 || f.shorn >= FEATS.find((a) => a.opens === i)!.at!;
  /** One sheep at a time, until the belt is built. */
  let byOne = !open(SHEEP);
  const wide = W > 760;
  const cols = wide ? 6 : 3;
  const cardH = wide ? 106 : 92;
  const shop = H - (cardH + 7) * (6 / cols) - 5;
  const top = 98;

  scenery({ fence: true, fresh: true, clouds: [[0.18, 0.4, 0.7]] });
  S.night = 0;
  S.hover = true;
  S.swift = 9000;
  // Everything shorn ends up in a heap that only ever grows. Loose bits sink into it.
  const heap = new Heap(f.shorn);
  S.floor = (x) => Math.min(heap.at(x) + rnd(0, 34), H - 4);
  S.melt = 5;
  /** Keep the heap in front of all but the news and the last sheep. */
  const bury = () => {
    const over = S.list.filter((i) => (i instanceof Piece && i.o.top) || (giant && (i === giant || i === giant.wool || i === giant.face)));
    const last = S.list.length - over.length - 1;
    if (S.list[last] === heap) return;
    S.list = [...S.list.filter((i) => i !== heap && !over.includes(i)), heap, ...over];
  };

  let over = false;
  let lambs: Lamb[] = [];
  let arms: Arm[] = [];
  let belts: Piece[] = [];
  let due: number[] = [];
  let giant: Lamb | undefined;
  let combo = 0;
  let comboAt = -9;
  let byHand = false;
  /** Fleeces since the last look, for the rate. */
  let earned = 0;

  // ---- the numbers ----
  const value = () => 2 ** lv[NAP]!;
  const lines = () => 1 + lv[LINE]!;
  const rowH = () => (shop - top) / lines();
  const scale = () => byOne ? 1 : Math.round(Math.min(0.85, rowH() / 262, W / 520) * 50) / 50;
  const flow = () => 1.0 * 1.18 ** lv[SHEEP]!;
  const speed = () => Math.max(62, flow() * GAP * scale());
  const rowY = (i: number) => byOne ? Math.min(shop - 125, H * 0.6) : top + rowH() * (i + 0.5) - 6 * scale();
  S.blade = 25 + lv[BLADE]! * 7;

  const save_ = () => {
    f.at = Date.now();
    patch({ farm: structuredClone(f) });
  };

  // ---- the counter ----
  let shown = "";
  let counter: Piece[] = [];
  let rateAt: Piece | undefined;
  const count = () => {
    const now = String(Math.floor(f.wool));
    if (now === shown || over || !f.shorn) return;
    shown = now;
    for (const p of counter) p.dead = true;
    counter = line(now, W / 2, 40, Math.min(56, (W - 120) / now.length / 0.86), {
      col: CREAM,
      onpop() {
        // Your own savings can be shorn too. Nobody said it was wise.
        feat("self");
        f.wool = parseInt(counter.filter((p) => !p.dead).map((p) => p.o.ch).join("") || "0", 10);
      },
    });
  };
  const rate = () => {
    if (rateAt) rateAt.dead = true;
    rateAt = byOne ? (f.shorn ? note(`${f.shorn}匹`, W / 2, 82, 22) : undefined) : f.rate >= 0.1 ? note(`毎秒 ${f.rate < 10 ? f.rate.toFixed(1) : Math.round(f.rate)}`, W / 2, 82, 22) : undefined;
  };

  // ---- the shop ----
  const tags: Piece[][] = WARES.map(() => []);
  const cards: (Piece | undefined)[] = [];
  const price: number[] = WARES.map((_, i) => cost(i, lv[i]!));
  const full = (i: number) => lv[i]! >= WARES[i]!.max;
  const can = (i: number) => !full(i) && f.wool >= price[i]!;
  let lit = WARES.map((_, i) => can(i));
  const spot = (i: number): [number, number, number] => {
    const w = (W - 10) / cols;
    return [5 + w * ((i % cols) + 0.5), shop + (cardH + 7) * (Math.floor(i / cols) + 0.5), w - 7];
  };
  const tag = (i: number) => {
    for (const p of tags[i]!) p.dead = true;
    const [x, y, w] = spot(i);
    const text = full(i) ? "済" : String(price[i]);
    const steel = f.steel[i]! > 0;
    tags[i] = line(text, x, y + cardH * 0.25, Math.min(25, (w - 16) / text.length / 0.86), {
      col: full(i) ? "#8a6a4a" : steel ? "#5c6675" : "#c0271f",
      onpop() {
        price[i] = parseInt(tags[i]!.filter((p) => !p.dead).map((p) => p.o.ch).join("") || "0", 10);
        sound.sharpen(3);
        feat("haggle");
      },
    });
  };
  const card = (i: number) => {
    const ware = WARES[i]!;
    const [x, y, w] = spot(i);
    cards[i] = board(x, y, w, cardH, undefined, {
      id: "card", live: true, nap: 0.04,
      draw(c) {
        const on = lit[i] || full(i);
        c.fillStyle = on ? "#8f4f2b" : "#5e4540";
        c.beginPath();
        c.roundRect(0, 3, w, cardH - 3, 12);
        c.fill();
        c.fillStyle = full(i) ? "#d8bf95" : on ? "#ffd84f" : "#c4a984";
        c.beginPath();
        c.roundRect(5, 6, w - 10, cardH - 14, 8);
        c.fill();
        c.save();
        c.translate(27, cardH * 0.35);
        c.scale(0.95, 0.95);
        ware.icon(c);
        c.restore();
        c.fillStyle = INK;
        c.textBaseline = "middle";
        const size = Math.min(23, (w - 84) / ware.name.length);
        c.font = `${size}px ${FONT}`;
        c.fillText(ware.name, 47, cardH * 0.35);
        if (lv[i]! > 0 && ware.max > 1) {
          c.font = `15px ${FONT}`;
          c.textAlign = "right";
          c.fillText(String(lv[i]), w - 12, cardH * 0.35);
        }
      },
      onpop() {
        for (const p of tags[i]!) p.drop();
        after(1.2, () => {
          if (over) return;
          card(i);
          tag(i);
        });
      },
    });
  };
  const buy = (i: number) => {
    if (over || full(i)) return;
    if (f.wool < price[i]!) return sound.clink();
    f.wool -= price[i]!;
    // Haggle, and the next few tags are made of steel.
    if (price[i]! < cost(i, lv[i]!)) f.steel[i] = 4;
    else f.steel[i] = Math.max(0, f.steel[i]! - 1);
    lv[i]!++;
    price[i] = cost(i, lv[i]!);
    sound.sharpen(lv[i]!);
    S.kick = 0.7;
    S.blade = 25 + lv[BLADE]! * 7;
    if (i === BLADE) blade.pulse = 1;
    if (i === ARM || i === LINE) layout();
    if (i === LINE) for (const l of lambs.splice(0)) l.launch(1);
    if (i === ALL) last();
    cards[i]?.paint();
    tag(i);
    shown = "";
    save_();
  };
  const stock = (i: number) => {
    const ware = WARES[i]!;
    lit[i] = can(i);
    card(i);
    tag(i);
    const [x, y, w] = spot(i);
    S.buttons.push({ x: x - w / 2, y: y - cardH / 2, w, h: cardH, label: ware.name, ok: () => !over && !cards[i]?.dead, act: () => buy(i) });
  };
  WARES.forEach((_, i) => open(i) && stock(i));

  // ---- the factory floor ----
  const floor = () => {
    const c = cards.find((c) => c && !c.dead);
    return c ? S.list.indexOf(c) : S.list.length;
  };
  function layout() {
    for (const b of belts) b.dead = true;
    const s = scale();
    const h = 30 * s;
    const at = S.list.indexOf(S.fence.at(-1)!) + 1;
    belts = Array.from({ length: byOne ? 0 : lines() }, (_, i) => new Piece({
      id: "belt", x: -14, y: rowY(i) + 116 * s, w: W + 28, h, cell: 5, nap: 0.05, len: 3, pop: 0.5,
      draw(c) {
        c.fillStyle = "#454d5a";
        c.beginPath();
        c.roundRect(0, 0, W + 28, h, h / 2);
        c.fill();
        c.fillStyle = "#8d97a6";
        c.fillRect(0, 0, W + 28, h * 0.3);
        for (let x = 12; x < W + 28; x += 46 * s) ball(c, "#a8b2c0", x, h * 0.66, h * 0.2);
      },
      onpop() { after(3, () => over || layout()); },
    }));
    S.list.splice(at, 0, ...belts);
    due = belts.map((_, i) => S.t + i * 0.23);
    // Spread the arms over the belts, then along them.
    const n = Math.min(lv[ARM]!, lines() * 3);
    arms = Array.from({ length: n }, (_, i) => {
      const row = i % lines();
      const inRow = Math.floor((n - 1 - row) / lines()) + 1;
      return { line: row, x: W * (0.12 + (0.76 * (Math.floor(i / lines()) + 0.5)) / inRow), y: rowY(row), phase: i * 1.7 };
    });
  }
  layout();

  const machine = {
    dead: false,
    hit: () => false,
    draw(): Sprite[] {
      const art = armStills();
      const s = scale();
      return arms.flatMap((a): Sprite[] => {
        const hang = rowY(a.line) - rowH() / 2;
        const len = a.y + 24 * s - hang;
        return [
          { cv: art.post, v: 1, x: a.x + 14 * s, y: hang + len / 2, w: 60 * s, h: len, rot: 0, fur: 0.03, dim: true },
          { cv: art.head, v: 1, x: a.x + 18 * s, y: a.y + 40 * s, w: 120 * s, h: 160 * s, rot: 0, fur: 0.05, dim: true },
        ];
      });
    },
    sprite: () => machine.draw()[0] ?? pose().face,
  };

  const work = (dt: number) => {
    const s = scale();
    const extra = Math.max(0, lv[ARM]! - arms.length);
    const hz = (2.6 + lv[ARM]! * 0.1 + extra * 0.5) * 6.28;
    const r = (30 + lv[BLADE]! * 1.6) * s;
    byHand = false;
    for (const a of arms) {
      const y0 = a.y || rowY(a.line);
      const y1 = rowY(a.line) + Math.sin(S.t * hz + a.phase) * 78 * s;
      const busy = lambs.filter((l) => l.lane === a.line && !l.bald && !l.flying && Math.abs(l.at.x - a.x) < 150 * s);
      const n = clamp(Math.ceil(Math.abs(y1 - y0) / (r * 0.9)), 1, 5);
      for (let i = 1; i <= n; i++) for (const l of busy) l.wool.cut(a.x, y0 + ((y1 - y0) * i) / n, r, 0.3);
      a.y = y1;
    }
    void dt;
  };

  // ---- a sheep shorn ----
  const collect = (l: Lamb) => {
    const d = debris.at(-1);
    if (d) d.home = { x: W / 2, y: 40, t: 0, x0: d.sprite.x, y0: d.sprite.y, w: d.sprite.w, h: d.sprite.h, bend: rnd(-70, 70) };
    f.shorn++;
    heap.add(l.at.x);
    if (l === giant) return finish(l);
    if (f.shorn === 1) shown = "";
    // A hand is worth more than a machine, and a run of cuts more still.
    let v = value();
    if (byHand) {
      combo = S.t - comboAt < 1.3 ? combo + 1 : 0;
      if (combo >= 10) feat("combo");
      comboAt = S.t;
      v *= 1 + Math.min(combo, 8) * 0.5;
      sound.snip(combo);
      navigator.vibrate?.(14);
      S.stop = Math.max(0, 0.05 - combo * 0.006);
      S.kick = Math.max(S.kick, 0.8);
      l.vy = -420;
      if (combo % 4 === 0) sound.baa(rnd(1.1, 1.6));
      v = Math.ceil(v);
      float(l.at.x, l.at.y - 90 * l.s, `+${v}`, 1 + Math.min(combo, 9) * 0.07);
    } else {
      sound.chip();
      l.vy = -160;
    }
    f.wool += v;
    earned += v;
    if (byOne) {
      l.launch(0.9);
      lambs = lambs.filter((o) => o !== l);
      after(0.1, () => byOne && spawn(0, W + 150));
      count();
      rate();
    }
    for (const a of FEATS) if (a.at !== undefined && f.shorn >= a.at) feat(a.id);
  };

  // ---- achievements ----
  const waiting: Feat[] = [];
  let banner: Piece | undefined;
  function feat(id: string) {
    if (over || f.feats.includes(id)) return;
    f.feats.push(id);
    const a = FEATS.find((a) => a.id === id)!;
    waiting.push(a);
    if (a.opens !== undefined) unlock(a.opens);
    if (!banner) announce();
  }
  function announce() {
    const a = waiting.shift();
    if (!a || over) return;
    const w = Math.min(W - 40, 380);
    const b = (banner = board(W / 2, 152, w, 96, "#c0271f", {
      id: "feat", top: true, nap: 0, pop: 0.45,
      draw(c) {
        c.fillStyle = "#e2a72e";
        c.beginPath();
        c.roundRect(0, 0, w, 96, 16);
        c.fill();
        c.fillStyle = "#c0271f";
        c.beginPath();
        c.roundRect(6, 6, w - 12, 84, 11);
        c.fill();
        // A rosette of wool.
        for (let i = 0; i < 9; i++) ball(c, "#e2c9a4", 50 + Math.cos(i * 0.7) * 19, 48 + Math.sin(i * 0.7) * 19, 11);
        ball(c, "#fff5e2", 50, 48, 20);
        c.textBaseline = "middle";
        c.fillStyle = "#ffd84f";
        c.font = `22px ${FONT}`;
        c.fillText("実績解除", 88, 28);
        c.fillStyle = CREAM;
        c.font = `38px ${FONT}`;
        c.fillText(a.name, 88, 64);
        if (a.at === undefined) return;
        c.textAlign = "right";
        c.font = `22px ${FONT}`;
        c.fillText(`${a.at}匹`, w - 20, 28);
      },
      onpop: () => feat("feat"),
    }));
    sound.fanfare();
    S.kick = Math.max(S.kick, 1);
    navigator.vibrate?.([20, 40, 20]);
    for (let i = 0; i < 16; i++) tuft(W / 2 + rnd(-w / 2, w / 2), 150 + rnd(-40, 40), i % 2 ? [255, 216, 79] : [255, 245, 226], 1.2);
    after(waiting.length ? 1.6 : 2.6, () => {
      b.drop();
      banner = undefined;
      announce();
    });
  }
  function unlock(i: number) {
    if (i === SHEEP) {
      // The field becomes a factory.
      for (const l of lambs.splice(0)) l.launch(1);
      byOne = false;
      layout();
      S.kick = 2;
      sound.baa(0.6);
    }
    if (!cards[i]) stock(i);
    save_();
  }

  const spawn = (row: number, x = W + 170 * scale()) => {
    const s = scale();
    const l = new Lamb(x, rowY(row), s, 1, collect);
    l.lane = row;
    lambs.push(l);
    S.list.splice(S.list.indexOf(machine), 0, l, l.wool, l.face);
  };
  S.list.splice(floor(), 0, machine);
  // Someone to begin with.
  if (byOne) spawn(0, W + 150);
  else for (let i = 0; i < lines(); i++) spawn(i, W * 0.56);

  // ---- the end ----
  const last = () => {
    for (const l of lambs.splice(0)) l.launch(1);
    arms = [];
    S.blade = Math.max(S.blade ?? 0, 60);
    after(0.8, () => {
      const s = Math.round(Math.min(W / 300, (shop - 20) / 225) * 50) / 50;
      giant = new Lamb(W / 2 + 12 * s, shop / 2 + 14, s, 2, collect);
      giant.at.y = -H * 0.7;
      giant.wool.o.pop = 0.72;
      lambs.push(giant);
      S.list.splice(floor(), 0, giant, giant.wool, giant.face);
      sound.baa(0.45);
    });
  };
  const finish = (l: Lamb) => {
    over = true;
    S.hover = false;
    S.floor = () => H * 1.1;
    S.mode = "clear";
    S.stop = 0.32;
    S.kick = 3;
    navigator.vibrate?.(200);
    sound.snip(12);
    // The last stroke takes everything with it.
    after(0.05, () => {
      l.launch(1.4);
      heap.drop();
      for (const p of S.list) if (p instanceof Piece && p.o.id !== "wool" && p.o.id !== "speaker") p.drop();
      for (let i = 0; i < 90; i++) tuft(rnd(W), rnd(H * 0.8), [255, 240, 214], 1.5);
      S.fence = [];
      S.kick = 2.5;
      sound.fanfare();
    });
    after(1.2, result);
  };
  const result = () => {
    S.mode = "play";
    S.blade = S.swift = S.bite = undefined;
    const sec = f.ms / 1000;
    const { best } = save.peek();
    const first = best === null || sec < best;
    const { top } = save.peek();
    const last = { ms: Math.round(f.ms), sheep: f.shorn, feats: f.feats.length };
    patch({ farm: null, best: first ? sec : best, last, top: top && top.ms <= last.ms ? top : last });
    finished.set(true);
    const clockwise = (t: number) => `${Math.floor(t / 60)}分${Math.floor(t % 60)}秒`;
    const n = String(f.shorn);
    const big = Math.min((W * 0.86) / n.length / 0.86, 150);
    line("刈ったヒツジ", W / 2, H * 0.1, 34, { col: CREAM });
    line(n, W / 2, H * 0.25, big, { col: "#ff6a55" });
    line(clockwise(sec), W / 2, H * 0.415, 44, { col: CREAM });
    line(first ? "いちばん速い" : `いちばんは${clockwise(best!)}`, W / 2, H * 0.495, 24, { col: "#ffd84f" });
    line(`実績 ${f.feats.length}/${FEATS.length}`, W / 2, H * 0.555, 24, { col: CREAM });
    // Board.tsx puts its button at 0.765.
    button("もう一回", W / 2, H * 0.89, 32, () => stagehand.go("farm"));
    const many = W > 700 ? 7 : 4;
    for (let i = 0; i < many; i++) {
      const b = new Lamb((W * (i + 0.5)) / many + 8, H * 0.64, 0.27, 1, () => {});
      b.bald = true;
      S.list.unshift(b, b.face);
    }
  };

  // ---- every frame ----
  let slow = 0;
  let quick = 0;
  let beat = 0;
  const gift = wake(f);
  if (gift) {
    f.wool += gift;
    after(1, () => float(W / 2, 130, `+${gift}`, 1.6));
  }
  count();
  rate();

  // Reloaded between buying it all and the last sheep: it still has to come.
  if (lv[ALL]) last();

  S.tick = (dt) => {
    heap.tick(dt);
    if (!over) bury();
    const v = over || giant || lv[ALL] ? 0 : speed();
    for (const o of S.list) if (o instanceof Lamb) o.tick(dt, o === giant ? 0 : byOne ? Math.max(0, o.at.x - W / 2 - 14) * 10 : v);
    if (over) return;
    f.ms += S.real * 1000;
    if (v && !byOne) {
      due.forEach((at, i) => {
        if (S.t < at) return;
        spawn(i);
        due[i] = S.t + ((GAP * scale()) / v) * rnd(1, 1.12);
      });
      work(dt);
    }
    const edge = -170 * scale();
    lambs = lambs.filter((l) => {
      if (l.at.x < edge && l !== giant) l.dead = l.wool.dead = true;
      return !l.dead;
    });
    quick += S.real;
    if (quick > 0.1) {
      quick = 0;
      count();
      const now = WARES.map((_, i) => can(i));
      now.forEach((on, i) => {
        if (on === lit[i]) return;
        lit[i] = on;
        if (cards[i] && !cards[i]!.dead) cards[i]!.paint();
      });
    }
    slow += S.real;
    if (slow > 1) {
      f.rate += (earned / slow - f.rate) * (beat < 4 ? 0.5 : 0.2);
      earned = slow = 0;
      rate();
      if (++beat % 4 === 0) save_();
    }
  };

  S.bite = (x, y, r) => {
    let n = 0;
    byHand = true;
    for (const l of [...lambs]) if (!l.flying) n += l.wool.cut(x, y, r);
    if (n || !blade.held) return n;
    // With the button down, everything else is fair game.
    for (let i = S.list.length - 1; i >= 0; i--) {
      const p = S.list[i]!;
      if (!(p instanceof Piece) || p.dead || p.o.wool || p.o.id === "speaker") continue;
      if (p.o.loose) {
        const i = tags.findIndex((t) => t.includes(p));
        if (i >= 0 && (f.steel[i]! > 0 || full(i))) {
          if (p.touches(x, y, 9)) return sound.clink(), 0;
        } else n += p.cut(x, y, i >= 0 ? 9 : 14);
        continue;
      }
      if (n) return n;
      if (!p.touches(x, y, 12)) continue;
      n = p.cut(x, y, p.o.id === "card" ? 14 : r * 0.8);
      // The sky is wool as well, as it turns out.
      const w = Math.ceil(n * 0.02 * value());
      if (p.o.id === "sky" && n) feat("sky");
      if (p.o.id !== "card" && w && f.shorn) {
        f.wool += w;
        earned += w;
      }
      return n;
    }
    return n;
  };
  // What is shorn off the landscape grows back.
  const grow = () => {
    if (over) return;
    for (const p of [S.sky!, S.ground!]) if (p.left < p.total * 0.55) p.paint();
    after(9, grow);
  };
  after(9, grow);
}
