/** Input, the frame loop, and the clipper itself. */
import { flat } from "./flat";
import { gl } from "./gl";
import { backstage, curtainSprites, speaker } from "./parts";
import { Piece } from "./piece";
import { Head, Sheep, clipper, discs, oval, type Disc } from "./sheep";
import * as sound from "./sound";
import { actions, finished, focused, isGone, patch, persist, save, scene, tickClock, type Action } from "./state";
import { build, gameOver, stagehand } from "./stages";
import {
  CREAM, FONT, H, INK, S, W, attach, blade, bubbles, calm, canvas, debris, dpr, fitView, floats, fitWorld, g, newScene,
  rnd, sparks, tuft, tuning, view, type Button, type SceneId, type Sprite,
} from "./world";

export interface Renderer {
  resize(): void;
  /** A new scene: sweep the clippings away. */
  reset(): void;
  draw(sprites: Sprite[], front: Sprite[], dt: number): void;
  stop(): void;
}

/** Seconds for wool to cover the screen, and as long again to clear it. */
const COVER = 0.4;

let renderer: Renderer;
let behind: Sprite;
let curtain: { t: number; id: SceneId; built: boolean } | null = null;

function raise(id: SceneId) {
  fitWorld();
  renderer.resize();
  renderer.reset();
  newScene(id, isGone("sun"));
  behind = backstage();
  build(id);
  speaker();
  finished.set(false);
  scene.set(id);
}

function go(id: SceneId) {
  if (curtain) return;
  if (typeof id === "number") patch({ stage: id });
  curtain = { t: 0, id, built: false };
}

// ---- shearing ----

let tickled = 0;
let clinked = 0;

/** One bite. Returns how hard it was going, which is what slows the clipper. */
function bite(x: number, y: number, r: number) {
  if (S.id === 7 && blade.fluff > 0.45) return 1; // clogged with its own wool
  let small = false;
  let drag = 0;
  for (const it of [...S.list].reverse()) {
    if (it.dead) continue;
    if (!(it instanceof Piece)) {
      if (!it.hit(x, y)) continue;
      const sheep = it instanceof Sheep ? it : it instanceof Head ? it.sheep : null;
      if (!sheep) continue;
      if (!small && Math.abs(S.t - tickled) > 1.1) {
        tickled = S.t;
        if (!sheep.hop) sheep.jump(120);
        sound.baa(rnd(1.2, 1.5));
      }
      break;
    }
    const { o } = it;
    if (o.loose) {
      if (it.cut(x, y, r)) {
        small = true;
        drag = Math.max(drag, o.drag ?? 3);
      }
      continue;
    }
    if (!it.touches(x, y, r * 0.6)) continue;
    // Letters come off their board, but a clock and the wool under it go together.
    if (small && !o.wool) break;
    if (o.wool && S.hard?.()) {
      if (Math.abs(S.t - clinked) > 0.09) {
        clinked = S.t;
        sound.clink();
        for (let j = 0; j < 3; j++) sparks.push({ x, y, vx: rnd(-260, 260), vy: rnd(-300, 60), t: 0 });
      }
      break;
    }
    if (it.cut(x, y, r)) drag = Math.max(drag, o.drag ?? 2);
    break;
  }
  return drag;
}

// ---- input ----

const ptr = { x: 0, y: 0, down: false, id: 0, sx: 0, sy: 0, far: false, at: 0, touch: false, force: 0.5 };
/** Where the pointer has been since the last frame. */
let trail: [number, number][] = [];
/** On touch the blade works a little above the finger, so it can be seen. */
const lift = () => (ptr.touch ? 30 : 0);

const place = (e: PointerEvent): [number, number] => {
  const b = canvas.getBoundingClientRect();
  return [(e.clientX - b.left - view.x) / view.k, (e.clientY - b.top - view.y) / view.k];
};
const buttonAt = (x: number, y: number) => S.buttons.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h && b.ok());

let lock: WakeLockSentinel | null = null;
/** Keep the screen on while someone is at it. */
async function stayAwake() {
  if (lock && !lock.released) return;
  try {
    lock = (await navigator.wakeLock?.request("screen")) ?? null;
  } catch {
    // Not allowed in some frames. The screen may dim; nothing else changes.
  }
}

function down(e: PointerEvent) {
  if (ptr.down) return;
  e.preventDefault();
  sound.wake();
  void stayAwake();
  try {
    canvas.setPointerCapture(e.pointerId);
  } catch {
    // Synthetic pointers cannot be captured.
  }
  const [x, y] = place(e);
  Object.assign(ptr, { x, y, sx: x, sy: y, down: true, id: e.pointerId, far: false, at: performance.now(), touch: e.pointerType === "touch" });
  blade.x = x;
  blade.y = y - lift();
  blade.seen = true;
  trail = [];
}

function move(e: PointerEvent) {
  if (ptr.down && e.pointerId !== ptr.id) return;
  ptr.touch = e.pointerType === "touch";
  // The browser may fold several positions into one event; a fast stroke needs them all.
  const all = e.getCoalescedEvents?.() ?? [];
  for (const p of all.length ? all : [e]) {
    const [x, y] = place(p);
    blade.moved += Math.hypot(x - ptr.x, y - ptr.y);
    ptr.x = x;
    ptr.y = y;
    if (ptr.down || S.hover) trail.push([x, y - lift()]);
  }
  ptr.force = e.pointerType === "pen" ? e.pressure : 0.5;
  blade.seen = true;
  if (ptr.down && Math.hypot(ptr.x - ptr.sx, ptr.y - ptr.sy) > 8) ptr.far = true;
}

function up(e: PointerEvent) {
  if (!ptr.down || e.pointerId !== ptr.id) return;
  ptr.down = false;
  if (e.type === "pointerup" && !ptr.far && !curtain) buttonAt(ptr.x, ptr.y)?.act();
}

function shear() {
  const ty = ptr.y - lift();
  const glide = S.hover && blade.seen && (!ptr.touch || ptr.down);
  const on = !curtain && S.mode !== "clear" && (glide || ptr.down && (ptr.far || (performance.now() - ptr.at > 160 && !buttonAt(ptr.x, ptr.y))));
  blade.held = ptr.down && ptr.far;
  const [ox, oy] = [blade.x, blade.y];
  let drag = 0;
  let off = 0;
  if (!on) {
    trail = [];
    blade.x = ptr.x;
    blade.y = ty;
  } else {
    // The blade follows the hand, and falls behind it where the going is thick.
    const r = S.blade ?? 13 + 12 * ptr.force;
    const stride = S.blade ? Math.max(7, r * 0.3) : 7;
    let budget = (S.swift ?? 2000) * S.real;
    // Never far behind, though: a hand that scribbles pulls the blade across its own corners.
    let behindBy = 0;
    for (let i = trail.length - 1; i > 0; i--) {
      behindBy += Math.hypot(trail[i]![0] - trail[i - 1]![0], trail[i]![1] - trail[i - 1]![1]);
      if (behindBy > (S.swift ? 900 : 90)) {
        trail.splice(0, i);
        break;
      }
    }
    do {
      const [tx, y] = trail[0] ?? [ptr.x, ty];
      const d = Math.hypot(tx - blade.x, y - blade.y);
      const step = Math.min(stride, d);
      if (d > 0.01) {
        blade.x += ((tx - blade.x) / d) * step;
        blade.y += ((y - blade.y) / d) * step;
      }
      if (S.bite) off += S.bite(blade.x, blade.y, r);
      const hard = S.bite ? 0 : bite(blade.x, blade.y, r);
      drag = Math.max(drag, hard);
      budget -= Math.max(step, 3) * (1 + hard);
      if (d <= stride && !trail.shift()) break;
    } while (budget > 0);
    if (drag && !calm) navigator.vibrate?.(8);
  }
  blade.on = on;
  if (S.real > 0) {
    blade.vx += ((blade.x - ox) / S.real - blade.vx) * 0.5;
    blade.vy += ((blade.y - oy) / S.real - blade.vy) * 0.5;
  }
  if (S.bite) {
    const going = Math.hypot(blade.vx, blade.vy) > 30;
    sound.whirr(on && (going || off > 0), Math.min(1, off / 60), Math.min(1, ((S.blade ?? 27) - 27) / 113));
  } else sound.whirr(on, drag > 0 ? 0.35 : 0, 0);
}

// ---- frames ----

function herd(dt: number) {
  const adrift = S.fence.filter((p) => p.dead).length >= 2; // with the fence down, sheep wander
  for (const s of S.list) {
    if (!(s instanceof Sheep)) continue;
    s.tick(dt);
    const { o, at } = s;
    if (o.tx !== undefined) {
      const d = o.tx - at.x;
      if (Math.abs(d) > 780 * dt) at.x += Math.sign(d) * 780 * dt;
      else if (o.tx < 0) s.dead = true;
      else {
        at.x = o.tx;
        o.tx = undefined;
        o.walk = false;
      }
    } else if (o.landY && !s.landed) {
      s.fall += 700 * dt;
      at.y += s.fall * dt;
      if (at.y >= o.landY) {
        at.y = o.landY;
        s.landed = true;
        o.air = false;
        s.jump(240);
        o.onland?.();
      }
    } else if (o.roam !== undefined) {
      at.x = W + 80 - ((S.t * 26 + (1 - o.roam) * (W + 160)) % (W + 160));
    } else if (adrift && !o.stay && S.mode === "play" && S.id !== "title") {
      o.walk = true;
      at.x -= 95 * dt;
      if (at.x < -190) at.x = W + 190;
    } else if (S.mode === "clear") o.walk = false;
  }
}

function update(dt: number) {
  S.t += dt;
  if (typeof S.id === "number" && S.mode !== "clear") tickClock(dt);
  if (S.night < 1 && isGone("sun") && S.id !== "farm") S.night = Math.min(1, S.night + dt);
  const due = S.queue.filter((q) => q.at <= S.t);
  S.queue = S.queue.filter((q) => q.at > S.t);
  for (const q of due) q.fn();
  shear();
  S.tick?.(dt);

  if (S.time !== null && S.mode === "play" && !curtain && S.clock && !S.clock.dead) {
    const sec = Math.ceil(S.time);
    S.time -= dt;
    if (S.time <= (S.limit > 0 ? 0 : -0.9)) {
      S.time = 0;
      S.clock.paint();
      gameOver();
    } else if (S.time > 0 && Math.ceil(S.time) !== sec) {
      S.clock.paint();
      sound.tick();
    }
  }
  herd(dt);
  if (S.list.some((p) => p.dead)) S.list = S.list.filter((p) => !p.dead);

  const it = S.itch?.();
  const spot = S.itchAt ?? it?.mid;
  if (spot && S.t - S.itched > 2.2) {
    S.itched = S.t;
    for (let i = 0; i < 4; i++) tuft(spot[0] + rnd(-16, 16), spot[1] + rnd(-16, 16), it ? it.hue : [255, 178, 124], 0.8);
  }

  for (const d of debris) {
    const { home, sprite } = d;
    if (home) {
      home.t += S.real * 2.1;
      const q = Math.min(1, home.t);
      const e = q * q * (3 - 2 * q);
      sprite.x = home.x0 + (home.x - home.x0) * e + Math.sin(e * 3.14) * home.bend;
      sprite.y = home.y0 + (home.y - home.y0) * e - Math.sin(e * 3.14) * 40;
      sprite.w = home.w * (1 - 0.85 * e);
      sprite.h = home.h * (1 - 0.85 * e);
      sprite.rot = e * d.va * 1.5;
      continue;
    }
    d.vy += 900 * dt;
    d.sprite.x += d.vx * dt;
    d.sprite.y += d.vy * dt;
    d.sprite.rot += d.va * dt;
  }
  sweep(debris, (d) => (d.home ? d.home.t >= 1 : d.sprite.y - d.sprite.h / 2 > H + 40));
  for (const n of floats) n.t += S.real;
  sweep(floats, (n) => n.t > 0.9);
  for (const b of bubbles) b.t += dt;
  sweep(bubbles, (b) => b.t > 1.5);
  for (const s of sparks) {
    s.t += dt;
    s.vy += 900 * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
  }
  sweep(sparks, (s) => s.t > 0.35);

  S.kick *= Math.exp(-S.real * 13);
  blade.pulse *= Math.exp(-S.real * 7);
  const now = curtain ? [] : S.buttons.filter((b) => b.ok());
  if (now.length !== shown.length || now.some((b, i) => b !== shown[i])) {
    shown = now;
    actions.set(now.map(stand));
  }
}
let shown: Button[] = [];
/** The real buttons in the page that stand in for the painted ones. */
const stands = new WeakMap<Button, Action>();
function stand(b: Button) {
  let a = stands.get(b);
  if (!a) stands.set(b, (a = { label: b.label, run: () => press(b) }));
  return a;
}
function press(b: Button) {
  if (curtain || !b.ok()) return;
  sound.wake();
  b.act();
}

function sweep<T>(list: T[], gone: (t: T) => boolean) {
  for (let i = list.length - 1; i >= 0; i--) if (gone(list[i]!)) list.splice(i, 1);
}

const TUFTS: Disc[] = [[2, 2, 1], [-14, 14, 1], [16, 12, 1], [4, 26, 1], [26, 30, 1], [12, 46, 1], [34, 50, 1], [24, 64, 1], [40, 68, 1]];

/** What stays in front of the fur. */
function overlay() {
  const d = dpr();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, canvas.width, canvas.height);
  g.setTransform(d * view.k, 0, 0, d * view.k, view.x * d, view.y * d);

  for (const b of bubbles) {
    const q = Math.min(1, b.t * 9) * b.big;
    g.save();
    g.globalAlpha = b.t > 1.2 ? Math.max(0, (1.5 - b.t) / 0.3) : 1;
    g.translate(b.x, b.y - 8);
    g.scale(q, q);
    g.fillStyle = CREAM;
    oval(g, 0, 0, 50, 30);
    g.beginPath();
    g.moveTo(-4, 24);
    g.lineTo(18, 22);
    g.lineTo(14, 46);
    g.fill();
    g.fillStyle = INK;
    g.font = `27px ${FONT}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("メェ", 0, 1);
    g.restore();
  }

  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineJoin = "round";
  for (const n of floats) {
    const q = Math.min(1, n.t * 12);
    g.globalAlpha = Math.min(1, (0.9 - n.t) / 0.25);
    g.font = `${24 * n.big * (1.35 - 0.35 * q)}px ${FONT}`;
    g.lineWidth = 7;
    g.strokeStyle = INK;
    g.strokeText(n.text, n.x, n.y - n.t * 60);
    g.fillStyle = "#ffd84f";
    g.fillText(n.text, n.x, n.y - n.t * 60);
  }
  g.globalAlpha = 1;

  g.strokeStyle = "#fff3a8";
  g.lineWidth = 3;
  for (const s of sparks) {
    g.beginPath();
    g.moveTo(s.x, s.y);
    g.lineTo(s.x - s.vx * 0.04, s.y - s.vy * 0.04);
    g.stroke();
  }

  if (focused.peek()) {
    const b = S.buttons.find((b) => stands.get(b) === focused.peek() && b.ok());
    if (b) {
      g.strokeStyle = CREAM;
      g.lineWidth = 5;
      g.beginPath();
      g.roundRect(b.x - 7, b.y - 7, b.w + 14, b.h + 14, 18);
      g.stroke();
    }
  }

  if (blade.seen && blade.life > 0) {
    const j = blade.on && !calm ? 1.3 : 0;
    const wide = S.blade ?? 17;
    const s = (0.4 + 0.6 * blade.life) * Math.min(wide / 17, 2.1) * (1 + 0.35 * blade.pulse);
    const f = blade.fluff;
    g.save();
    g.translate(blade.x + rnd(-j, j), blade.y + rnd(-j, j));
    g.scale(s, s);
    clipper(g, undefined, undefined, Math.max(17, wide / s));
    if (f > 0) {
      discs(g, "#e2c9a4", TUFTS.map(([x, y]) => [x + 2, y + 3, 19 * f]));
      discs(g, "#fff5e2", TUFTS.map(([x, y]) => [x, y - 1, 18 * f]));
    }
    g.restore();
  }
}

function draw(dt: number) {
  const sprites: Sprite[] = [behind];
  for (const it of S.list) {
    if (it.dead) continue;
    if ("draw" in it && it.draw) sprites.push(...it.draw());
    else sprites.push(it.sprite());
  }
  for (const d of debris) sprites.push(d.sprite);
  const front = curtain ? curtainSprites(1 - Math.abs(curtain.t - COVER) / COVER) : [];
  renderer.draw(sprites, front, dt);
  overlay();
  // Shake the page itself. A little larger than life, so no edge shows.
  const box = canvas.parentElement!;
  const k = calm || S.kick < 0.02 ? 0 : S.kick;
  box.style.transform = k ? `translate(${rnd(-0.6, 0.6) * k}%, ${rnd(-0.6, 0.6) * k}%) scale(${1 + 0.022 * k})` : "";
}

const WORDS = "さいしょから？はいやめる実績解除見習流作業化煩悩増築千ノリ値切上手空も自腹/刃機械毛なみライン全部済毎秒刈ったいちばん速+.ひつじの毛刈りはじめる年です次回はGAMEOVERもう一回あと匹このヒツジは刈れませんメェうらそれ以外個分秒0123456789";

/** Run the game on two stacked canvases: `fur` below, `el` above it taking the input. Returns a function that stops it. */
export function start(el: HTMLCanvasElement, fur: HTMLCanvasElement, ready: () => void) {
  let gpu: Renderer | null = null;
  try {
    gpu = gl(fur);
  } catch (e) {
    // A canvas that has had one kind of context cannot take another.
    console.warn(e);
    const spare = fur.cloneNode() as HTMLCanvasElement;
    fur.replaceWith(spare);
    fur = spare;
  }
  attach(el, gpu !== null);
  renderer = gpu ?? flat(fur);
  const forget = persist();

  stagehand.go = go;
  stagehand.spin = () => {
    for (const c of [el, fur]) c.animate([{ rotate: "0turn" }, { rotate: "1turn" }], { duration: 1400, easing: "ease-in-out" });
  };

  const quit = new AbortController();
  const { signal } = quit;
  el.addEventListener("pointerdown", down, { signal });
  el.addEventListener("pointermove", move, { signal });
  el.addEventListener("pointerup", up, { signal });
  el.addEventListener("pointercancel", up, { signal });
  el.addEventListener("contextmenu", (e) => e.preventDefault(), { signal });

  let raf = 0;
  let prev = 0;
  const frame = (now: number) => {
    const dt = Math.min(Math.max(now - prev, 0) / 1000, 0.05);
    prev = now;
    if (curtain) {
      curtain.t += dt;
      if (!curtain.built && curtain.t >= COVER) {
        curtain.built = true;
        raise(curtain.id);
      }
      if (curtain.t >= COVER * 2) curtain = null;
    }
    S.real = dt;
    // Hit-stop: the world all but freezes for a moment, the hand does not.
    const slow = S.stop > 0 ? 0.03 : 1;
    S.stop = Math.max(0, S.stop - dt);
    for (let i = 0; i < tuning.turbo; i++) update(dt * slow);
    draw(dt * slow);
    raf = requestAnimationFrame(frame);
  };

  // An untouched scene is laid out again for the new shape; a shorn one only rescales.
  const watch = new ResizeObserver(() => {
    if (S.dirty || S.mode !== "play" || curtain) {
      fitView();
      renderer.resize();
    } else raise(S.id);
  });

  const font = document.fonts.load('40px "Dela Gothic One"', WORDS).catch(() => []);
  void Promise.race([font, new Promise((r) => setTimeout(r, 3000))]).then(() => {
    if (signal.aborted) return;
    raise("title");
    watch.observe(el);
    raf = requestAnimationFrame(frame);
    ready();
  });

  return () => {
    quit.abort();
    cancelAnimationFrame(raf);
    watch.disconnect();
    forget();
    renderer.stop();
    sound.sleep();
    void lock?.release();
  };
}

/** For checking the game from the console or a test. */
export const probe = {
  get scene() { return S; },
  get save() { return save.peek(); },
  blade,
  tuning,
  go,
  toScreen: (x: number, y: number) => [x * view.k + view.x, y * view.k + view.y],
};
