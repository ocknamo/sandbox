/**
 * What outlives a scene, as signals. The engine writes them; an effect keeps
 * localStorage in step, and the page reads `action` to mirror the painted
 * button.
 */
import { effect, signal } from "@kanabun/core";
import type { Run } from "./score";
import type { SceneId } from "./world";

export interface Farm {
  wool: number;
  levels: number[];
  /** Purchases left until a haggled-over price tag is soft again. */
  steel: number[];
  shorn: number;
  /** Achievements, by id. */
  feats: string[];
  ms: number;
  /** Wool a second, lately. */
  rate: number;
  /** When it was last saved, for what grew in between. */
  at: number;
}

export interface Save {
  stage: number;
  /** Pieces that never grow back, not even after a reload: the sun, the title, the start button. */
  gone: Record<string, 1>;
  sheep: number;
  other: number;
  ms: number;
  done: boolean;
  quiet: boolean;
  /** The factory as it stands, or null before the first and after each finish. */
  farm: Farm | null;
  /** Fastest finish, in seconds. */
  best: number | null;
  /** The latest finish, and the fastest one with the account it is in the ranking for. */
  last: Run | null;
  top: (Run & { by?: string }) | null;
}

const KEY = "hitsuji-kegari-2027";
const fresh = (): Save => ({ stage: 1, gone: {}, sheep: 0, other: 0, ms: 0, done: false, quiet: false, farm: null, best: null, last: null, top: null });

function load(): Save {
  try {
    return { ...fresh(), ...(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Save>) };
  } catch {
    return fresh();
  }
}

export const save = signal<Save>(load());

/** Play time ticks every frame, so it is kept out of the signal and joins it at the next write. */
let ms = save.peek().ms;
export const tickClock = (dt: number) => void (ms += dt * 1000);

export const patch = (p: Partial<Save>) => save.update((s) => ({ ...s, ms, ...p }));
export const lose = (id: string) => patch({ gone: { ...save.peek().gone, [id]: 1 } });
export const isGone = (id: string) => save.peek().gone[id] === 1;
export const isMuted = () => save.peek().quiet || isGone("speaker");

/** Everything grows back. Only the choice of silence and the record are kept. */
export function regrow() {
  ms = 0;
  const { quiet, best, last, top } = save.peek();
  save.set({ ...fresh(), quiet, best, last, top });
}

export function persist() {
  return effect(() => {
    const s = JSON.stringify(save());
    try {
      localStorage.setItem(KEY, s);
    } catch {
      // Private windows may refuse; the game still plays, it just forgets.
    }
  });
}

/** Where the player is, and whether a run has just ended there. */
export const scene = signal<SceneId | null>(null);
export const finished = signal(false);

/** The painted buttons that can be pressed now. One that has been shorn away is not among them. */
export interface Action { label: string; run: () => void }
export const actions = signal<Action[]>([]);
export const focused = signal<Action | null>(null);
