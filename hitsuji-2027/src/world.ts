/** The size of the world, the current scene, and the loose bits flying about in it. */
import type { Piece } from "./piece";
import type { Head, Sheep } from "./sheep";

export const TAU = Math.PI * 2;
export const INK = "#2b1730";
export const CREAM = "#fff3dc";
export const FONT = '"Dela Gothic One","Hiragino Kaku Gothic StdN","Yu Gothic",sans-serif';
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

export const rnd = (a = 1, b?: number) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export type Ctx = CanvasRenderingContext2D;
/** The overlay in front of the fur: the clipper, the speech bubbles, the sparks. Also measures text. */
export let canvas: HTMLCanvasElement;
export let g: Ctx;
/** True when the GPU grows the fur. Without it the hairs are painted into each piece. */
export let shaggy = true;

/** World size, horizon, and the resolution pieces are painted at. The world is at least 430 x 600. */
export let W = 430;
export let H = 600;
export let hz = 300;
export let R = 1;
export const view = { k: 1, x: 0, y: 0 };

export function attach(el: HTMLCanvasElement, gpu: boolean) {
  canvas = el;
  shaggy = gpu;
  g = el.getContext("2d")!;
}

/** For tests: hold the resolution even when frames are slow; run several steps a frame. */
export const tuning = { pin: false, turbo: 1 };

export const dpr = () => Math.min(devicePixelRatio || 1, 2);

/** Fit the world as it stands into the window. Resizing must not undo what has been shorn. */
export function fitView() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = w * dpr();
  canvas.height = h * dpr();
  view.k = Math.min(w / W, h / H);
  view.x = (w - W * view.k) / 2;
  view.y = (h - H * view.k) / 2;
}

/** Make a world in the shape of the window. Only between scenes. */
export function fitWorld() {
  const w = Math.max(canvas.clientWidth, 1);
  const h = Math.max(canvas.clientHeight, 1);
  const s = Math.min(w / 430, h / 600);
  W = Math.min(w / s, 1500);
  H = Math.min(h / s, 1100);
  hz = H * 0.56;
  R = clamp(s * dpr(), 1, 2);
  fitView();
}

/** One picture, ready for either renderer. `x`, `y` is its centre. */
export interface Sprite {
  cv: HTMLCanvasElement;
  /** Bumped whenever the picture changes, so the GPU copy can be refreshed. */
  v: number;
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  /** How long its hair stands, 0 to 1. */
  fur: number;
  /** Wool: it grows real locks, of this size. 1 is right for a full-size sheep. */
  curl?: number;
  /** Goes dark when the sun has been shorn. */
  dim: boolean;
}

/** Anything that moves about and cannot be shorn itself. */
export interface Actor {
  readonly dead: boolean;
  sprite(): Sprite;
  /** Instead of `sprite`, for something made of several. */
  draw?(): Sprite[];
  hit(x: number, y: number): boolean;
}
export type Item = Piece | Sheep | Head | Actor;
export type SceneId = "title" | "farm" | "end" | number;
export interface Button {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  ok: () => boolean;
  act: () => void;
  /** The one Enter presses. */
  main?: boolean;
  ov?: boolean;
}

export interface Scene {
  id: SceneId;
  t: number;
  list: Item[];
  buttons: Button[];
  queue: { at: number; fn: () => void }[];
  mode: "play" | "over" | "wait" | "clear";
  /** Seconds left, or null when nothing is counting. */
  time: number | null;
  limit: number;
  clock?: Piece;
  sky?: Piece;
  ground?: Piece;
  fence: Piece[];
  night: number;
  dirty: boolean;
  /** Is the wool too hard to cut? */
  hard?: () => boolean;
  tick?: (dt: number) => void;
  /** A piece that fidgets, for a player who has been stuck a while. The only hint there is. */
  itch?: () => Piece | null | undefined;
  itchAt?: [number, number] | null;
  itched: number;
  /** The blade cuts without the button held. */
  hover?: boolean;
  /** Its half width and top speed, where the scene decides them. */
  blade?: number;
  swift?: number;
  /** The scene's own way of cutting. Returns how much came off. */
  bite?: (x: number, y: number, r: number) => number;
  /** Seconds the world holds still, and how hard it is being shaken. */
  stop: number;
  kick: number;
  /** Where a clipping at x lands, and how fast it sinks in once there. */
  floor?: (x: number) => number;
  melt?: number;
  /** Real seconds in this frame, whatever `stop` does to the rest. */
  real: number;
}

export let S: Scene;
export function newScene(id: SceneId, night: boolean) {
  S = { id, t: 0, list: [], buttons: [], queue: [], mode: "play", time: null, limit: 0, fence: [], night: night ? 1 : 0, dirty: false, itched: 0, stop: 0, kick: 0, real: 0 };
  born.length = floats.length = debris.length = bubbles.length = sparks.length = 0;
}

/** Run later, unless the scene has changed by then. */
export const after = (sec: number, fn: () => void) => void S.queue.push({ at: S.t + sec, fn });

/** The clipper. `fluff` and `life` matter only when it is the clipper's own turn. */
export const blade = { x: 0, y: 0, vx: 0, vy: 0, pulse: 0, held: false, moved: 0, fluff: 0, life: 1, seen: false, on: false };

/** A clipping that has just come off. Where it goes next is up to the renderer. */
export interface Tuft { x: number; y: number; col: [number, number, number]; s: number }
/** `home`: a fleece on its way to the counter, along a curve. */
interface Debris { sprite: Sprite; home?: { x: number; y: number; t: number; x0: number; y0: number; w: number; h: number; bend: number }; vx: number; vy: number; va: number }
export const born: Tuft[] = [];
export const debris: Debris[] = [];
export const bubbles: { x: number; y: number; big: number; t: number }[] = [];
export const sparks: { x: number; y: number; vx: number; vy: number; t: number }[] = [];

export const tuft = (x: number, y: number, col: [number, number, number], s = 1) => void born.push({ x, y, col, s });

/** A number rising off something. */
export const floats: { x: number; y: number; text: string; big: number; t: number }[] = [];
export function float(x: number, y: number, text: string, big = 1) {
  if (floats.length > 24) floats.shift();
  floats.push({ x: clamp(x, 40, W - 40), y: Math.max(y, 90), text, big, t: 0 });
}

/** 「メェ」 is the only thing anyone here ever says. */
export const say = (x: number, y: number, big = 1) => void bubbles.push({ x: clamp(x, 60, W - 60), y: Math.max(y, 50), big, t: 0 });
