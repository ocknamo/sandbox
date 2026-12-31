/**
 * The title, and the seven puzzles of the first version with their ending.
 * The game itself is in farm.ts now; the puzzles are reached only from the
 * console, with `hitsuji.go(1)`, until it is clear whether they are wanted.
 *
 * Nothing is ever explained. The one hint is `S.itch`: what a stuck player
 * ought to shear starts to fidget after a while.
 */
import { board, button, clock, cloud, line, note, pole, restart, scenery } from "./parts";
import { Piece } from "./piece";
import { Sheep } from "./sheep";
import { farm } from "./farm";
import { baa, dirge, fanfare, pop } from "./sound";
import { patch, regrow, save } from "./state";
import { H, S, W, after, blade, calm, hz, rnd, say, tuft, type SceneId } from "./world";

const THIS_YEAR = 2027;
export const TITLE = "ひつじの毛刈り";
const fails: Record<string, number> = {};

/** Set by the engine: covers the change of scene, and turns the whole page round once. */
export const stagehand = { go: (_: SceneId) => {}, spin: () => {} };
const go = (id: SceneId) => stagehand.go(id);

const centre = (): [number, number] => [W / 2 + 18, H * 0.665];
const live = (list: Piece[]) => list.filter((p) => !p.dead);
const read = (list: Piece[]) => parseInt(live(list).map((p) => p.o.ch).join("") || "0", 10);

function clear() {
  if (S.mode === "clear") return;
  if (S.mode !== "play") dropOverlay();
  S.mode = "clear";
  S.itch = undefined;
  fanfare();
  const next = (S.id as number) + 1;
  after(1.9, () => go(next));
}

function dropOverlay() {
  for (const p of S.list) {
    if (!(p instanceof Piece) || !p.o.ov) continue;
    if (p.o.id === "dark") p.dead = true;
    else p.drop();
  }
  S.buttons = S.buttons.filter((b) => !b.ov);
  S.itch = undefined;
}

export function gameOver() {
  S.mode = "over";
  const n = (fails[S.id] = (fails[S.id] ?? 0) + 1);
  dirge();
  // Even the darkness has hair. Shear it, and the scene behind is within reach again.
  S.list.push(new Piece({
    id: "dark", ov: true, x: -2, y: -2, w: W + 4, h: H + 4, cell: 9, nap: 0.35, fur: 0.5, len: 12, pop: 9, drag: 1.4,
    draw(c) {
      c.fillStyle = "rgba(43,23,48,.86)";
      c.fillRect(0, 0, W + 4, H + 4);
    },
  }));
  const size = Math.min(W * 0.235, H * 0.2);
  const y = H * 0.27;
  const judge = () => {
    if (S.mode !== "over") return;
    if (!live(over).length) {
      // Only GAME is left, so there is a game.
      S.mode = "wait";
      after(0.7, () => {
        if (S.mode !== "wait") return;
        dropOverlay();
        S.mode = "play";
        if (!S.clock || S.clock.dead) return;
        if (S.limit > 0) {
          S.time = S.limit;
          S.clock.paint();
        } else {
          S.time = null;
          S.clock.drop();
        }
      });
    } else if (!live(game).length) {
      // Only OVER is left, so it is.
      S.mode = "wait";
      after(1, () => S.mode === "wait" && go("title"));
    }
  };
  const game: Piece[] = line("GAME", W / 2, y, size, { col: "#fff3dc", ov: true, onpop: judge });
  const over: Piece[] = line("OVER", W / 2, y + size * 1.08, size, { col: "#ff6a55", ov: true, onpop: judge });
  const id = S.id;
  button("もう一回", W / 2, Math.min(y + size * 2.35, H - 70), 30, () => go(id), {
    ov: true,
    after: (left) => void (left.length === 1 && left[0]!.o.ch === "回" && !calm && stagehand.spin()),
  });
  if (id === 4 && n >= 3) S.itch = () => live(over)[0];
}

const stages: (() => void)[] = [
  () => {},

  // 1. Too little time. The clock is within reach.
  () => {
    scenery({ fence: true, clouds: [[0.18, 0.3, 0.8]] });
    const [x, y] = centre();
    new Sheep(x, y, 1, [0, 1, 2], { onbald: clear });
    clock(x + 104, y - 108, 7);
    if ((fails[1] ?? 0) >= 2) S.itch = () => S.clock;
  },

  // 2. A hundred sheep, or however many the sign says.
  () => {
    scenery({ fence: true, clouds: [[0.14, 0.62, 0.6]] });
    const [x, y] = centre();
    const top = Math.min(H * 0.15, 120);
    let digits: Piece[] = [];
    let sheep: Sheep;
    board(W / 2, top, 366, 100);
    line("あと", W / 2 - 126, top - 2, 38);
    line("匹", W / 2 + 142, top - 2, 38);
    const show = (n: number) => {
      for (const p of digits) p.dead = true;
      digits = line(String(n), W / 2 + 18, top - 2, 72, {
        col: "#c0271f",
        onpop() {
          if (S.mode !== "play" || read(digits) > 0) return;
          leave();
          clear();
        },
      });
    };
    const leave = () => Object.assign(sheep.o, { tx: -260, walk: true });
    const next = () => {
      sheep = new Sheep(W + 220, y, 1, [1], {
        tx: x, walk: true,
        onbald() {
          const n = read(digits) - 1;
          if (n <= 0) {
            for (const p of digits) p.drop();
            clear();
            return;
          }
          show(n);
          after(0.7, leave);
          after(1.5, next);
        },
      });
    };
    show(100);
    next();
    S.itch = () => (S.t > 35 ? live(digits).pop() : null);
  },

  // 3. 「刈れません」 without its ん is an order: 刈れませ.
  () => {
    scenery({ fence: true });
    const [x, y] = centre();
    let sign: Piece[];
    if (W > 640) {
      board(W / 2, H * 0.17, 600, 86);
      sign = line("このヒツジは刈れません", W / 2, H * 0.17 - 2, 46);
    } else {
      const top = H * 0.15 + 8;
      board(W / 2, top, 340, 142);
      line("このヒツジは", W / 2, top - 34, 46);
      sign = line("刈れません", W / 2, top + 28, 54, { col: "#c0271f" });
    }
    const no = sign.find((p) => p.o.ch === "ん")!;
    const sheep = new Sheep(x, y, 1, [1, 2], { onbald: clear, sleepy: true });
    S.hard = () => !no.dead;
    no.o.onpop = () => {
      sheep.o.sleepy = false;
      sheep.jump(260);
      sheep.cry(1, 1.3);
    };
    S.itch = () => (S.t > 25 && !no.dead ? no : null);
  },

  // 4. Over before it starts. The way on is through the words GAME OVER.
  () => {
    scenery({ fence: true, clouds: [[0.2, 0.3, 0.7], [0.52, 0.62, 0.5]] });
    const [x, y] = centre();
    new Sheep(x, y, 1, [1, 2], { onbald: clear });
    clock(x + 104, y - 108, 0);
  },

  // 5. No sheep in the field. One of the clouds says メェ.
  () => {
    scenery({ fence: true, clouds: [[0.8, 0.82, 0.55]] });
    const x = W * 0.3;
    const y = hz * 0.36;
    cloud(W * 0.58, hz * 0.13, 0.6);
    const it = cloud(x, y, 1.05, () => {
      S.itch = undefined;
      const { sheep, other } = save.peek();
      patch({ sheep: sheep + 1, other: other - 1 });
      new Sheep(x, y, 0.62, [], { air: true, landY: H * 0.7, onland: clear }).cry(1, 1.4);
    });
    const cry = () => {
      if (it.dead || S.mode !== "play") return;
      say(x + 20, y - 48, 0.8);
      baa(0.95);
      after(4.5, cry);
    };
    after(1.6, cry);
    S.itch = () => (S.t > 16 ? it : null);
  },

  // 6. Not in the sky either: behind it.
  () => {
    const x = W * 0.33;
    const y = hz * 0.5;
    let sheep: Sheep;
    scenery({ fence: true, behind: () => void (sheep = new Sheep(x, y, 0.62, [1], { onbald: clear, air: true, stay: true })) });
    const cry = () => {
      if (S.mode !== "play" || sheep.bald) return;
      sheep.cry(0.8, 0.8);
      after(4, cry);
    };
    after(1.2, cry);
    S.tick = () => void (S.itchAt = S.t > 14 && S.sky!.left > S.sky!.total * 0.9 ? [x, y] : null);
  },

  // 7. The sheep is already bald. The only wool left is growing on the clipper in your hand.
  () => {
    scenery({ fence: true, clouds: [[0.2, 0.3, 0.7]] });
    const [x, y] = centre();
    blade.fluff = 0;
    blade.life = 1;
    pole(x - 158, y + 34);
    const sheep = new Sheep(x - 32, y, 1, [], { barber: true, stay: true });
    const cry = () => {
      if (S.mode !== "play") return;
      sheep.cry(1, 1.05);
      after(5, cry);
    };
    after(1, cry);
    S.tick = (dt) => {
      const moved = blade.moved;
      blade.moved = 0;
      if (S.mode !== "play") return;
      const [hx, hy] = sheep.handAt();
      if (!blade.seen || Math.hypot(blade.x - hx, blade.y - hy) > 52) {
        blade.fluff = Math.min(1, blade.fluff + dt / 5);
        return;
      }
      const shorn = moved / 900 + dt * 0.16;
      if (blade.fluff > 0) blade.fluff = Math.max(0, blade.fluff - shorn);
      else blade.life -= shorn * 1.3;
      const wool = blade.fluff > 0;
      if (Math.random() < 0.5) tuft(blade.x + rnd(-20, 20), blade.y + rnd(-20, 20), wool ? [255, 240, 214] : [211, 49, 43], 1.1);
      if (blade.life > 0) return;
      S.mode = "clear";
      for (let i = 0; i < 26; i++) tuft(blade.x + rnd(-24, 24), blade.y + rnd(10, 60), i % 3 ? [211, 49, 43] : [223, 230, 238], 1.2);
      pop();
      sheep.jump(330);
      baa(1.2);
      after(1, fanfare);
      after(2.4, () => {
        patch({ done: true });
        go("end");
      });
    };
  },
];

function title() {
  const wide = W > 780;
  scenery({ sun: [0.86, 0.78], clouds: [[0.16, 0.66, 0.62]] });
  line("2027", W / 2, H * 0.065 + 6, 34, { key: "y" });
  if (wide) line(TITLE, W / 2, H * 0.22, 104, { key: "t" });
  else {
    line(TITLE.slice(0, 4), W / 2, H * 0.17, 96, { key: "t" });
    line(TITLE.slice(4), W / 2, H * 0.17 + 98, 96, { key: "t", from: 4 });
  }
  new Sheep(W / 2 + 14, wide ? H * 0.58 : H * 0.625, wide ? 0.95 : 0.74, [0, 1, 2]);
  button("はじめる", W / 2, H * 0.9, 32, () => go("farm"), { key: "s" });
  // Shear the start button and it is gone for good. Then the only way in is through the sky.
  let since: number | undefined;
  S.tick = () => {
    if (S.buttons.some((b) => b.main && b.ok())) return;
    since ??= S.t;
    if (S.sky!.left < S.sky!.total * 0.8) go("farm");
    if (S.t - since > 7) S.itchAt = [W * 0.2, hz * 0.3];
  };
}

/** The clipper is gone from sight, but nobody said it stopped cutting. */
function end() {
  const { sheep, other, ms } = save.peek();
  const wide = W > 700;
  blade.life = blade.fluff = 0;
  scenery({ fence: true, sun: [0.86, 0.78], clouds: [[0.18, 0.7, 0.6]] });
  const n = Math.min(sheep, wide ? 6 : 3);
  for (let i = 0; i < n; i++) new Sheep(0, H * 0.66, 0.34, [], { roam: i / n, walk: true });
  new Sheep(W / 2, H * 0.745, wide ? 0.62 : 0.56, [], { barber: true, stay: true });

  let digits: Piece[] = [];
  let again = false;
  const onpop = () => {
    // Whatever digits are left make a year that has come already.
    if (again || read(digits) > THIS_YEAR) return;
    again = true;
    fanfare();
    after(1.5, () => {
      regrow();
      for (const k in fails) delete fails[k];
      go("title");
    });
  };
  const y = H * 0.17;
  if (wide) {
    line("次回は", W / 2 - 256, y, 62);
    digits = line("2039", W / 2 - 24, y, 92, { col: "#fff7e6", onpop });
    line("年です", W / 2 + 212, y, 62);
  } else {
    line("次回は", W / 2, y - 62, 44);
    digits = line("2039", W / 2, y + 12, 104, { col: "#fff7e6", onpop });
    line("年です", W / 2, y + 92, 44);
  }
  const s = Math.floor(ms / 1000);
  board(W / 2, H - 44, 330, 78);
  note(`ヒツジ ${sheep}匹　それ以外 ${other}個`, W / 2, H - 60, 21);
  note(`${Math.floor(s / 60)}分${s % 60}秒`, W / 2, H - 33, 21);
  S.itch = () => (S.t > 14 && !again ? live(digits)[0] : null);
}

/** Everything back to how it was, letters shorn off the title included. */
function startOver() {
  // Nothing may save itself again on the way out.
  S.tick = S.bite = undefined;
  S.hover = false;
  S.queue = [];
  S.buttons = [];
  regrow();
  go("title");
}

export function build(id: SceneId) {
  if (id === "title") {
    blade.life = 1;
    blade.fluff = 0;
    title();
  } else if (id === "farm") {
    blade.life = 1;
    blade.fluff = 0;
    farm();
  } else if (id === "end") end();
  else stages[id]!();
  const { farm: kept, gone } = save.peek();
  if (id === "farm" || (id === "title" && (kept || Object.keys(gone).length))) restart(startOver);
}
