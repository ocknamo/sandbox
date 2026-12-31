/**
 * What outlives a scene, as signals. The engine writes them; an effect keeps
 * localStorage in step, and the page reads `action` to mirror the painted
 * button.
 */
import { effect, signal } from "@kanabun/core";

export interface Save {
  stage: number;
  /** Pieces that never grow back, not even after a reload: the sun, the title, the start button. */
  gone: Record<string, 1>;
  sheep: number;
  other: number;
  ms: number;
  done: boolean;
  quiet: boolean;
}

const KEY = "hitsuji-kegari-2027";
const fresh = (): Save => ({ stage: 1, gone: {}, sheep: 0, other: 0, ms: 0, done: false, quiet: false });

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

/** Everything grows back. Only the choice of silence is kept. */
export function regrow() {
  ms = 0;
  save.set({ ...fresh(), quiet: save.peek().quiet });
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

/** The painted button that can be pressed now, or null once it has been shorn away. */
export const action = signal<{ label: string; run: () => void } | null>(null);
export const focused = signal(false);
