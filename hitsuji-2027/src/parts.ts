/** What the scenes are built from: letters, boards, clouds, the landscape. */
import { Piece, type PieceOpts } from "./piece";
import { discs, oval, slab, trace, type Disc } from "./sheep";
import { isGone, lose, patch, save } from "./state";
import { CREAM, FONT, H, INK, R, S, W, clamp, g, hz, shaggy, type Ctx, type Sprite } from "./world";

type Extra = Partial<PieceOpts>;
const add = (o: PieceOpts) => {
  const p = new Piece(o);
  S.list.push(p);
  return p;
};
const width = (str: string, size: number) => {
  g.font = `${size}px ${FONT}`;
  return g.measureText(str).width;
};

export function glyph(ch: string, x: number, cy: number, size: number, col = INK, extra: Extra = {}) {
  const w = width(ch, size);
  const h = size * 1.12;
  const o: PieceOpts = {
    id: ch, ch, x, y: cy - h / 2, w, h, cell: size > 60 ? 5 : size > 30 ? 3.5 : 3, loose: true, drag: 3,
    nap: size < 24 ? 0 : clamp(size / 420, 0.05, 0.24), fur: size > 30 ? 1 : 0, len: clamp(size / 13, 2.4, 7),
    draw(c) {
      c.font = `${size}px ${FONT}`;
      c.textBaseline = "middle";
      c.textAlign = "center";
      c.fillStyle = col;
      c.fillText(ch, w / 2, h / 2 + size * 0.03);
    },
    ...extra,
  };
  // Counters redraw their digits many times a second.
  const key = `${ch} ${size} ${col} ${R} ${shaggy}`;
  let mold = molds.get(key);
  if (!mold) {
    if (molds.size > 60) molds.clear();
    molds.set(key, (mold = new Piece(o)));
  }
  const p = new Piece(o, mold);
  S.list.push(p);
  return p;
}
const molds = new Map<string, Piece>();

/** Lay a string out as one piece per letter. With `key`, letters shorn before stay missing. */
export function line(str: string, cx: number, cy: number, size: number, o: Extra & { col?: string; key?: string; from?: number } = {}) {
  const { col, key, from = 0, ...extra } = o;
  const ws = [...str].map((ch) => width(ch, size));
  let x = cx - ws.reduce((a, b) => a + b, 0) / 2;
  const out: Piece[] = [];
  [...str].forEach((ch, i) => {
    const id = key ? key + (from + i) : ch;
    if (!key || !isGone(id)) out.push(glyph(ch, x, cy, size, col, { ...extra, id, keep: key !== undefined }));
    x += ws[i]!;
  });
  return out;
}

export const note = (str: string, cx: number, cy: number, size: number) =>
  glyph(str, cx - width(str, size) / 2, cy, size, INK, { id: "note" });

export function board(cx: number, cy: number, w: number, h: number, col = "#f3cf93", extra: Extra = {}) {
  return add({
    id: "board", x: cx - w / 2, y: cy - h / 2, w, h, cell: 6, nap: 0.16, len: 5, flow: 0, pop: 0.6,
    draw(c) {
      c.fillStyle = "#8f4f2b";
      slab(c, 0, 3, w, h - 3, 12);
      c.fillStyle = col;
      slab(c, 5, 6, w - 10, h - 14, 8);
    },
    ...extra,
  });
}

export function button(str: string, cx: number, cy: number, size: number, act: () => void, o: { key?: string; ov?: boolean; after?: (left: Piece[]) => void } = {}) {
  const { key, ov } = o;
  const n = [...str].length;
  if (key && [...str].every((_, i) => isGone(key + i))) return;
  const w = width(str, size) + 54;
  const h = size + 34;
  const base = board(cx, cy, w, h, "#ffd84f", {
    ov,
    onpop() {
      letters.forEach((p) => p.drop());
      if (key) for (let i = 0; i < n; i++) lose(key + i);
    },
  });
  const letters: Piece[] = line(str, cx, cy - 1, size, {
    key, ov,
    onpop() {
      const left = letters.filter((p) => !p.dead);
      if (!left.length) base.drop();
      o.after?.(left);
    },
  });
  S.buttons.push({ x: cx - w / 2, y: cy - h / 2, w, h, label: str, act, ov, main: true, ok: () => !base.dead && letters.some((p) => !p.dead) });
}

export function cloud(x: number, y: number, s: number, onpop?: () => void) {
  const w = 190 * s;
  const h = 92 * s;
  const puffs: Disc[] = [[38, 60, 28], [72, 42, 36], [112, 38, 34], [150, 58, 30], [95, 64, 28]];
  return add({
    id: "cloud", x: x - w / 2, y: y - h / 2, w, h, cell: 6, nap: 0.9, curl: 1, fur: 1.5, len: 7, pop: 0.62, onpop,
    draw(c) {
      c.scale(s, s);
      discs(c, "#f2b9a4", puffs);
      c.beginPath();
      trace(c, puffs);
      c.clip();
      discs(c, "#ffeadb", puffs.map(([a, b, r]) => [a - 3, b - 9, r]));
    },
  });
}

/** A barber's pole. */
export function pole(x: number, y: number) {
  const w = 46;
  const h = 190;
  return add({
    id: "pole", x: x - w / 2, y: y - h / 2, w, h, cell: 5, nap: 0.12, len: 4, pop: 0.55,
    draw(c) {
      c.fillStyle = "#8d97a6";
      for (const at of [0, h - 26]) slab(c, 0, at, w, 26, 8);
      c.beginPath();
      c.rect(5, 24, w - 10, h - 48);
      c.clip();
      c.fillStyle = CREAM;
      c.fillRect(0, 0, w, h);
      c.lineWidth = 13;
      for (let i = -1; i < 8; i++) {
        c.strokeStyle = i % 2 ? "#d3312b" : "#2f63a8";
        c.beginPath();
        c.moveTo(-6, i * 27 + 40);
        c.lineTo(w + 6, i * 27);
        c.stroke();
      }
    },
  });
}

/** An alarm clock. `S.time` is what it shows; without it there is no time limit. */
export function clock(x: number, y: number, sec: number) {
  const r = 41;
  S.time = S.limit = sec;
  S.clock = add({
    id: "clock", live: true, loose: true, drag: 3, x: x - r, y: y - r - 8, w: r * 2, h: r * 2 + 8, cell: 5, nap: 0.14, len: 5,
    onpop: () => void (S.time = null),
    draw(c) {
      c.fillStyle = "#98201f";
      slab(c, r - 8, 0, 16, 12, 4);
      oval(c, r, r + 8, r, r);
      c.fillStyle = "#d3312b";
      oval(c, r - 1, r + 6, r - 2, r - 2);
      c.fillStyle = CREAM;
      oval(c, r, r + 7, r - 9, r - 9);
      c.fillStyle = INK;
      c.font = `44px ${FONT}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(String(Math.max(0, Math.ceil(S.time ?? 0))), r, r + 10);
    },
  });
}

/** Tap to start over, once sure. */
export function restart(sure: () => void) {
  const p = add({
    id: "restart", loose: true, solid: true, top: true, x: 14, y: 14, w: 38, h: 38, nap: 0.08, len: 4,
    draw(c) {
      c.fillStyle = "#ffd84f";
      c.beginPath();
      c.arc(19, 19, 19, 0, 7);
      c.fill();
      c.translate(19, 19);
      c.scale(0.8, 0.8);
      c.translate(-19, -19);
      c.strokeStyle = c.fillStyle = INK;
      c.lineWidth = 5;
      c.lineCap = "round";
      c.beginPath();
      c.arc(19, 20, 12, -0.6, 4.4);
      c.stroke();
      c.beginPath();
      for (const [x, y] of [[13, 1], [27, 8], [14, 16]] as const) c.lineTo(x, y);
      c.fill();
    },
  });
  let asking: Piece[] | undefined;
  let answers: typeof S.buttons = [];
  const close = () => {
    asking?.forEach((p) => p.drop());
    asking = undefined;
    S.buttons = S.buttons.filter((b) => !answers.includes(b));
  };
  S.buttons.push({
    x: 8, y: 8, w: 50, h: 50, label: "さいしょから", ok: () => !p.dead,
    act() {
      if (asking) return close();
      const [items, buttons] = [S.list.length, S.buttons.length];
      const y = H * 0.36;
      board(W / 2, y, 340, 190, undefined, { nap: 0.05 });
      line("さいしょから？", W / 2, y - 45, 36);
      button("はい", W / 2 - 82, y + 38, 27, () => {
        close();
        sure();
      });
      button("やめる", W / 2 + 70, y + 38, 27, close);
      asking = S.list.slice(items).filter((i) => i instanceof Piece);
      for (const p of asking) p.o.top = true;
      answers = S.buttons.slice(buttons);
    },
  });
}

/** Tap to mute. Shear it off and the game stays silent. */
export function speaker() {
  if (isGone("speaker")) return;
  const arc = (c: Ctx, r: number) => {
    c.moveTo(21 + r * Math.cos(-0.9), 19 + r * Math.sin(-0.9));
    c.arc(21, 19, r, -0.9, 0.9);
  };
  const p = add({
    id: "speaker", keep: true, live: true, loose: true, x: W - 52, y: 14, w: 38, h: 38, nap: 0.08, len: 4,
    draw(c) {
      c.fillStyle = c.strokeStyle = INK;
      c.beginPath();
      for (const [x, y] of [[2, 13], [10, 13], [20, 4], [20, 34], [10, 25], [2, 25]] as const) c.lineTo(x, y);
      c.fill();
      c.lineWidth = 4;
      c.lineCap = "round";
      c.beginPath();
      if (save.peek().quiet) {
        c.moveTo(26, 14);
        c.lineTo(35, 24);
        c.moveTo(35, 14);
        c.lineTo(26, 24);
      } else {
        arc(c, 6);
        arc(c, 14);
      }
      c.stroke();
    },
  });
  S.buttons.push({
    x: W - 58, y: 8, w: 50, h: 50, label: "音", ok: () => !p.dead,
    act() {
      patch({ quiet: !save.peek().quiet });
      p.paint();
    },
  });
}

export function scenery(o: { fence?: boolean; sun?: [x: number, y: number]; /** Whole again, whatever was shorn for good. */ fresh?: boolean; clouds?: [x: number, y: number, s: number][]; behind?: () => void } = {}) {
  o.behind?.();
  const lasting = (p: PieceOpts) => void (o.fresh ? add(p) : isGone(p.id) || add({ ...p, keep: true }));

  S.sky = add({
    id: "sky", x: -2, y: -2, w: W + 4, h: hz + 70, cell: 9, nap: 0.3, len: 15, flow: 0, pop: 9, drag: 1.4,
    draw(c) {
      const q = c.createLinearGradient(0, 0, 0, hz);
      q.addColorStop(0, "#ee5b45");
      q.addColorStop(0.55, "#fb9a69");
      q.addColorStop(1, "#ffd59c");
      c.fillStyle = q;
      c.fillRect(0, 0, W + 4, hz + 70);
    },
  });

  const r = 58;
  const [sx, sy] = o.sun ?? [0.78, 0.4];
  lasting({
    id: "sun", x: W * sx - r, y: hz * sy - r, w: r * 2, h: r * 2, cell: 6, nap: 0.7, curl: 1, fur: 2, len: 9, pop: 0.55,
    draw(c) {
      c.fillStyle = "#ffe9b0";
      oval(c, r, r, r, r);
      c.fillStyle = "#fff6d6";
      oval(c, r - 5, r - 7, r - 13, r - 13);
    },
  });

  const fw = 380;
  const fh = 150;
  lasting({
    id: "fuji", x: W * 0.64 - fw / 2, y: hz - fh + 18, w: fw, h: fh, cell: 7, nap: 0.35, fur: 1.5, len: 7, flow: 1.9,
    draw(c) {
      c.beginPath();
      c.moveTo(0, fh);
      c.quadraticCurveTo(120, fh - 34, 160, 6);
      c.quadraticCurveTo(190, -2, 220, 6);
      c.quadraticCurveTo(260, fh - 34, fw, fh);
      c.closePath();
      c.fillStyle = "#6a4a86";
      c.fill();
      c.clip();
      const poly = (col: string, pts: [number, number][]) => {
        c.fillStyle = col;
        c.beginPath();
        for (const [x, y] of pts) c.lineTo(x, y);
        c.fill();
      };
      poly("#563a72", [[196, 0], [fw, 0], [fw, fh], [226, fh]]);
      poly("#fff1e4", [[130, -4], [250, -4], [243, 52], [224, 38], [207, 60], [190, 40], [170, 58], [156, 40], [136, 54]]);
    },
  });

  for (const [x, y, s] of o.clouds ?? []) cloud(x * W, y * hz, s);

  const gh = H - hz + 40;
  S.ground = add({
    id: "ground", x: -2, y: hz - 26, w: W + 4, h: gh, cell: 9, nap: 0.55, fur: 2.4, len: 13, flow: -1.5, pop: 9, drag: 1.6,
    draw(c) {
      const hill = (y: number, a: number, col: string) => {
        c.fillStyle = col;
        c.beginPath();
        c.moveTo(0, y + a);
        c.bezierCurveTo(W * 0.3, y - a, W * 0.6, y + a * 1.6, W + 4, y - a * 0.3);
        c.lineTo(W + 4, gh);
        c.lineTo(0, gh);
        c.fill();
      };
      hill(20, 18, "#3f9468");
      hill(66, 20, "#2f7d5b");
      hill(158, 16, "#256a50");
    },
  });

  if (!o.fence) return;
  const n = Math.ceil(W / 96);
  const pw = W / n;
  for (let i = 0; i < n; i++) {
    S.fence.push(add({
      id: "fence", x: i * pw, y: hz + 14, w: pw, h: 74, cell: 5, nap: 0.14, len: 5,
      draw(c) {
        for (const y of [20, 44]) {
          c.fillStyle = "#c98a55";
          c.fillRect(0, y, pw, 11);
          c.fillStyle = "#8f4f2b";
          c.fillRect(0, y + 11, pw, 3);
        }
        c.fillStyle = "#dba06a";
        slab(c, pw / 2 - 9, 0, 18, 74, 5);
        c.fillStyle = "#a7653a";
        c.fillRect(pw / 2 + 4, 4, 5, 68);
      },
    }));
  }
}

/** Behind the sky: the back of the set. The one thing without hair. */
export function backstage(): Sprite {
  const cv = document.createElement("canvas");
  cv.width = Math.ceil(W * R);
  cv.height = Math.ceil(H * R);
  const c = cv.getContext("2d")!;
  c.scale(R, R);
  c.fillStyle = "#21142b";
  c.fillRect(0, 0, W, H);
  c.strokeStyle = "#3a2743";
  c.lineWidth = 15;
  c.beginPath();
  for (let x = -40; x < W + 200; x += 170) {
    c.moveTo(x, H);
    c.lineTo(x, 0);
    c.lineTo(x + 170, H * 0.5);
    c.lineTo(x, H);
  }
  for (const y of [0.27, 0.7]) {
    c.moveTo(0, H * y);
    c.lineTo(W, H * y);
  }
  c.stroke();
  c.font = `26px ${FONT}`;
  c.fillStyle = "#7b5c86";
  c.textAlign = "center";
  for (let x = 85, i = 0; x < W + 80; x += 170, i++) for (let y = 70; y < H; y += 128) c.fillText("うら", x + (i % 2) * 24, y);
  return { cv, v: 1, x: W / 2, y: H / 2, w: W, h: H, rot: 0, fur: 0, dim: true };
}

/** One tuft of the curtain that covers a change of scene. */
let puff: HTMLCanvasElement | undefined;
export function curtainSprites(q: number): Sprite[] {
  if (!puff) {
    puff = document.createElement("canvas");
    puff.width = puff.height = 160;
    const c = puff.getContext("2d")!;
    discs(c, "#e2c9a4", [[80, 84, 74]]);
    discs(c, "#fff5e2", [[78, 76, 70]]);
  }
  const out: Sprite[] = [];
  const st = 92;
  for (let y = -10, row = 0; y < H + st; y += st * 0.8, row++) {
    for (let x = (row % 2) * (st / 2) - 10; x < W + st; x += st) {
      const z = clamp(q * 1.7 - (Math.hypot(x - W / 2, y - H / 2) / Math.hypot(W, H)) * 0.9, 0, 1);
      if (z > 0) out.push({ cv: puff, v: 1, x, y, w: z * st * 1.6, h: z * st * 1.6, rot: 0, curl: 1.7, fur: 0.9 * z, dim: true });
    }
  }
  return out;
}
