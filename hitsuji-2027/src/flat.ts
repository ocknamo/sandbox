/** The renderer for browsers without WebGL2: plain drawImage, with the clippings moved on the CPU. */
import type { Renderer } from "./engine";
import { H, S, TAU, born, dpr, rnd, view, type Sprite } from "./world";

interface Bit { x: number; y: number; vx: number; vy: number; a: number; va: number; s: number; arc: number; floor: number; col: string }

export function flat(canvas: HTMLCanvasElement): Renderer {
  const c = canvas.getContext("2d")!;
  let bits: Bit[] = [];
  return {
    resize() {
      canvas.width = canvas.clientWidth * dpr();
      canvas.height = canvas.clientHeight * dpr();
    },
    reset: () => void (bits = []),
    stop() {},
    draw(sprites: Sprite[], front: Sprite[], dt: number) {
      const d = dpr();
      const night = 1 - 0.62 * S.night;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.fillStyle = "#1f5f4a";
      c.fillRect(0, 0, canvas.width, canvas.height);
      const put = (list: Sprite[]) => {
        for (const s of list) {
          c.setTransform(view.k * d, 0, 0, view.k * d, (view.x + s.x * view.k) * d, (view.y + s.y * view.k) * d);
          c.rotate(s.rot);
          c.filter = s.dim && S.night > 0 ? `brightness(${night})` : "none";
          c.drawImage(s.cv, -s.w / 2, -s.h / 2, s.w, s.h);
        }
        c.filter = "none";
      };
      put(sprites);
      c.setTransform(view.k * d, 0, 0, view.k * d, view.x * d, view.y * d);
      for (const b of born.splice(0)) {
        bits.push({ x: b.x, y: b.y, vx: rnd(-70, 70), vy: rnd(-150, -20), a: rnd(TAU), va: rnd(-5, 5), s: b.s * rnd(3.4, 6.4), arc: rnd(3.4, 5.4), floor: S.floor ? Math.max(S.floor(b.x), b.y + rnd(10, 60)) : H * rnd(0.86, 0.985), col: `rgb(${b.col.join()})` });
      }
      bits = bits.slice(-300);
      c.lineCap = "round";
      for (const b of bits) {
        if (b.y < b.floor) {
          b.vy = Math.min(b.vy + 420 * dt, 210);
          b.x += b.vx * dt;
          b.y = Math.min(b.y + b.vy * dt, b.floor);
          b.a += b.va * dt;
        } else b.s = Math.max(0, b.s - (S.melt ?? 0) * dt);
        if (!b.s) continue;
        c.strokeStyle = b.col;
        c.lineWidth = b.s * 0.62;
        c.beginPath();
        c.arc(b.x, b.y, b.s, b.a, b.a + b.arc);
        c.stroke();
      }
      put(front);
    },
  };
}
