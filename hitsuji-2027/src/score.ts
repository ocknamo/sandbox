/** A finished run: how it reads, what it ranks as, and how it is told to others. */
export interface Run {
  /** Play time. The only thing the ranking goes by. */
  ms: number;
  sheep: number;
  feats: number;
}

export const FEAT_COUNT = 12;
export const URL_ = "https://ocknamo.github.io/sandbox/hitsuji/";
export const TAG = "ひつじの毛刈り";

const RANKS: [letter: string, minutes: number][] = [["S", 6], ["A", 8], ["B", 12], ["C", 20]];
export const rankOf = (ms: number) => RANKS.find(([, m]) => ms < m * 60_000)?.[0] ?? "D";

export function clock(ms: number) {
  const s = Math.floor(ms / 1000);
  const [h, m] = [Math.floor(s / 3600), Math.floor(s / 60) % 60];
  return `${h ? `${h}時間` : ""}${m}分${String(s % 60).padStart(2, "0")}秒`;
}

/** Says how it went, but not what the game is: finding out is the game. */
export const boast = (r: Run) =>
  `「${TAG}」ランク${rankOf(r.ms)}\n${clock(r.ms)} / ${r.sheep}匹 / 実績${r.feats}/${FEAT_COUNT}\n#${TAG}\n${URL_}`;

/** A run somebody else says they had. Anyone can write to a relay, so it may be anything. */
export function parseRun(content: string): Run | null {
  let r: Partial<Record<keyof Run, unknown>> | null;
  try {
    r = JSON.parse(content);
  } catch {
    return null;
  }
  const whole = (v: unknown, from: number, to: number): v is number => Number.isSafeInteger(v) && (v as number) >= from && (v as number) <= to;
  // The last sheep costs 1000 others, which no hand does in a minute.
  if (!r || !whole(r.ms, 60_000, 3.2e10) || !whole(r.sheep, 1000, 1e9) || !whole(r.feats, 0, FEAT_COUNT)) return null;
  return { ms: r.ms, sheep: r.sheep, feats: r.feats };
}
