/**
 * The WebGL2 renderer. It is what makes everything look woolly.
 *
 *  1. Every sprite is drawn into an off-screen pair of textures at once
 *     (multiple render targets): its colour, and how long its hair stands and
 *     what it is in front of. Hair hangs over things behind it, never through
 *     things in front.
 *  2. One pass over the screen grows the hair. For each pixel it steps down
 *     through layers of a pile of fur, from the tips to the roots, and stops
 *     at the first strand it meets. Hair leans with the wind, bends away from
 *     the clipper, and throws a shadow into the places already shorn.
 *  3. The clippings live on the GPU: transform feedback moves them, instancing
 *     draws them. The blade stirs up the ones that have settled.
 */
import type { Renderer } from "./engine";
import { H, S, W, blade, born, calm, dpr, rnd, tuning, view, type Sprite } from "./world";

const HEAD = "#version 300 es\nprecision highp float;\n";

const SPRITE_VS = `${HEAD}
layout(location=0) in vec2 corner;
uniform vec4 uBox;   // centre, size (device px)
uniform float uRot;
uniform vec2 uRes;
out vec2 uv;
void main() {
  uv = corner + .5;
  vec2 p = corner * uBox.zw;
  float s = sin(uRot), c = cos(uRot);
  p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) + uBox.xy;
  gl_Position = vec4(p / uRes * vec2(2, -2) + vec2(-1, 1), 0, 1);
}`;

const SPRITE_FS = `${HEAD}
in vec2 uv;
uniform sampler2D uTex;
uniform float uFur, uRank; // hair length, place in the drawing order
uniform vec3 uTint;
layout(location=0) out vec4 colour;
layout(location=1) out vec4 pile;
void main() {
  colour = texture(uTex, uv);
  colour.rgb *= uTint;
  pile = vec4(vec2(uFur, uRank) * colour.a, 0, colour.a);
}`;

const FUR_VS = `${HEAD}
layout(location=0) in vec2 corner;
out vec2 uv;
void main() { uv = corner + .5; gl_Position = vec4(corner * 2., 0, 1); }`;

const FUR_FS = `${HEAD}
in vec2 uv;
uniform sampler2D uCol, uPile;
uniform vec2 uRes;    // device px
uniform float uUnit;  // device px per world unit
uniform vec2 uOrigin; // where the world starts, device px
uniform vec2 uSun;
uniform vec4 uBlade;  // position, strength, half width
uniform float uTime, uWind;
out vec4 o;
const int LAYERS = 18;
const float LONG = 24.; // the longest hair, in world units

float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
vec2 toUv(vec2 w) { vec2 p = w * uUnit + uOrigin; return vec2(p.x, uRes.y - p.y) / uRes; }
float pile(vec2 w) { return texture(uPile, toUv(w)).r; }

void main() {
  vec2 px = vec2(uv.x, 1. - uv.y) * uRes;
  vec2 w = (px - uOrigin) / uUnit;

  // Which way the hair lies here: down, tousled in clumps, blown, and pushed aside by the blade.
  vec2 clump = vec2(noise(w / 13.), noise(w / 13. + 37.)) - .5;
  float gust = noise(w / 170. - vec2(uTime * .9, uTime * .2)) - .35;
  vec2 lean = vec2(0, .38) + clump * .85 + vec2(gust * uWind, 0);
  vec2 d = w - uBlade.xy;
  lean += normalize(d + .001) * uBlade.z * exp(-dot(d, d) / (uBlade.w * uBlade.w * 4.)) * 1.5;

  vec3 c = texture(uCol, uv).rgb;
  float at = 0., rank = texture(uPile, uv).g - .002;
  vec2 root = w;
  for (int i = LAYERS; i > 0; i--) {
    float h = pow(float(i) / float(LAYERS), 1.5);
    vec2 p = w - lean * h * LONG;
    vec2 there = texture(uPile, toUv(p)).rg;
    float tall = there.r;
    if (tall < h || there.g < rank) continue;
    // Fine across the lie of the hair, long along it.
    vec2 cell = p / vec2(1.5, 2.6);
    float strand = hash(floor(cell));
    float thick = length(fract(cell) - .5);
    // Strands differ in length, and taper towards the tip.
    if (tall * (.45 + .55 * strand) > h && thick < .62 - .3 * h / tall) {
      root = p; at = h;
      c = texture(uCol, toUv(p)).rgb * (.9 + .2 * strand);
      c *= mix(.72, 1.1, h / tall);
      break;
    }
  }

  // Light from the sun: slopes facing it brighten, and longer hair shades its shorter neighbours.
  vec2 L = normalize(uSun - w);
  float here = pile(root);
  float slope = pile(root - L * 4.) - pile(root + L * 4.);
  c *= 1. + clamp(slope, -.5, .5) * .5;
  float shade = 0.;
  for (int i = 1; i <= 4; i++) shade = max(shade, pile(root + L * float(i) * 5.) - at - float(i) * .06);
  c *= 1. - clamp(shade, 0., 1.) * .42;
  c += vec3(.10, .07, .03) * at * here;
  o = vec4(c, 1);
}`;

const MOVE_VS = `${HEAD}
layout(location=0) in vec4 a; // position, velocity
layout(location=1) in vec4 b; // angle, spin, size, floor
layout(location=2) in vec4 d; // colour, curl
uniform float uDt, uTime, uMelt;
uniform vec4 uBlade; // position, movement since the last frame
out vec4 vA, vB, vD;
void main() {
  vA = a; vB = b; vD = d;
  if (b.z <= 0.) return;
  vec2 away = a.xy - uBlade.xy;
  float near = exp(-dot(away, away) / 700.);
  float push = near * min(length(uBlade.zw), 30.);
  vA.zw += (normalize(away + .001) * 16. + vec2(0, -22)) * push * uDt * 14.;
  bool resting = a.y >= b.w && vA.w >= 0.;
  if (resting) { vA.zw = vec2(0); vB.z = max(0., b.z - uMelt * uDt); return; }
  vA.w = min(vA.w + 420. * uDt, 200.);
  vA.z *= 1. - 1.3 * uDt;
  vA.x += (vA.z + sin(uTime * 4. + b.x * 3.) * 26.) * uDt;
  vA.y = min(vA.y + vA.w * uDt, max(b.w, a.y));
  vB.x += b.y * uDt;
}`;
const MOVE_FS = `${HEAD} void main() {}`;

const TUFT_VS = `${HEAD}
layout(location=0) in vec4 a;
layout(location=1) in vec4 b;
layout(location=2) in vec4 d;
uniform vec2 uRes, uOrigin;
uniform float uUnit;
uniform vec3 uTint;
out vec3 col;
const int N = 11;
void main() {
  // A curl: a strip bent round an arc, thin at both ends.
  float t = float(gl_VertexID / 2) / float(N - 1), side = float(gl_VertexID % 2) * 2. - 1.;
  float ang = b.x + t * d.w, r = b.z * (1. + side * .3 * sin(t * 3.1416));
  vec2 p = (a.xy + vec2(cos(ang), sin(ang)) * r) * uUnit + uOrigin;
  col = d.rgb * uTint * (.88 + .14 * side * -sin(ang));
  gl_Position = vec4(p / uRes * vec2(2, -2) + vec2(-1, 1), 0, 1);
}`;
const TUFT_FS = `${HEAD} in vec3 col; out vec4 o; void main() { o = vec4(col, 1); }`;

const MAX = 6000;
const FLOATS = 12;
/** Clippings per clipping: the GPU does not mind. */
const FLUFF = 5;

export function gl(canvas: HTMLCanvasElement): Renderer | null {
  const x = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "high-performance" });
  if (!x) return null;

  const program = (vs: string, fs: string, feedback?: string[]) => {
    const p = x.createProgram()!;
    for (const [type, src] of [[x.VERTEX_SHADER, vs], [x.FRAGMENT_SHADER, fs]] as const) {
      const s = x.createShader(type)!;
      x.shaderSource(s, src);
      x.compileShader(s);
      x.attachShader(p, s);
    }
    if (feedback) x.transformFeedbackVaryings(p, feedback, x.INTERLEAVED_ATTRIBS);
    x.linkProgram(p);
    if (!x.getProgramParameter(p, x.LINK_STATUS)) {
      const why = x.getAttachedShaders(p)?.map((s) => x.getShaderInfoLog(s)).join("\n");
      throw new Error(`shader: ${x.getProgramInfoLog(p)}\n${why}`);
    }
    const at = new Map<string, WebGLUniformLocation | null>();
    const u = (name: string) => {
      if (!at.has(name)) at.set(name, x.getUniformLocation(p, name));
      return at.get(name)!;
    };
    return { p, u };
  };

  let parts: ReturnType<typeof build>;
  function build(x: WebGL2RenderingContext) {
    const quadBuf = x.createBuffer();
    const quad = x.createVertexArray();
    x.bindVertexArray(quad);
    x.bindBuffer(x.ARRAY_BUFFER, quadBuf);
    x.bufferData(x.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), x.STATIC_DRAW);
    x.enableVertexAttribArray(0);
    x.vertexAttribPointer(0, 2, x.FLOAT, false, 0, 0);

    // Two copies of the clippings: read one, write the other, swap.
    const herd = [0, 1].map(() => {
      const buf = x.createBuffer();
      const vao = (divisor: number) => {
        const v = x.createVertexArray();
        x.bindVertexArray(v);
        x.bindBuffer(x.ARRAY_BUFFER, buf);
        for (let i = 0; i < 3; i++) {
          x.enableVertexAttribArray(i);
          x.vertexAttribPointer(i, 4, x.FLOAT, false, FLOATS * 4, i * 16);
          x.vertexAttribDivisor(i, divisor);
        }
        return v;
      };
      x.bindBuffer(x.ARRAY_BUFFER, buf);
      x.bufferData(x.ARRAY_BUFFER, MAX * FLOATS * 4, x.DYNAMIC_COPY);
      return { buf, move: vao(0), draw: vao(1) };
    }) as [Half, Half];
    x.bindVertexArray(null);
    x.bindBuffer(x.ARRAY_BUFFER, null);
    return {
      sprite: program(SPRITE_VS, SPRITE_FS),
      fur: program(FUR_VS, FUR_FS),
      move: program(MOVE_VS, MOVE_FS, ["vA", "vB", "vD"]),
      tuft: program(TUFT_VS, TUFT_FS),
      feedback: x.createTransformFeedback(),
      quad, herd,
      fbo: x.createFramebuffer(),
      col: x.createTexture(),
      pile: x.createTexture(),
    };
  }
  interface Half { buf: WebGLBuffer; move: WebGLVertexArrayObject; draw: WebGLVertexArrayObject }

  const smooth = (tex: WebGLTexture) => {
    x.bindTexture(x.TEXTURE_2D, tex);
    for (const [k, v] of [[x.TEXTURE_MIN_FILTER, x.LINEAR], [x.TEXTURE_MAG_FILTER, x.LINEAR], [x.TEXTURE_WRAP_S, x.CLAMP_TO_EDGE], [x.TEXTURE_WRAP_T, x.CLAMP_TO_EDGE]] as const) x.texParameteri(x.TEXTURE_2D, k, v);
  };

  let textures = new Map<HTMLCanvasElement, { tex: WebGLTexture; v: number; used: number }>();
  let frame = 0;
  let next = 0; // where the next clipping goes; the oldest is overwritten
  let count = 0;
  let quality = 1;
  let slow = 0;
  let last = { x: 0, y: 0 };

  function targets() {
    for (const [i, tex] of [parts.col, parts.pile].entries()) {
      smooth(tex);
      x!.texImage2D(x!.TEXTURE_2D, 0, x!.RGBA8, canvas.width, canvas.height, 0, x!.RGBA, x!.UNSIGNED_BYTE, null);
      x!.bindFramebuffer(x!.FRAMEBUFFER, parts.fbo);
      x!.framebufferTexture2D(x!.FRAMEBUFFER, x!.COLOR_ATTACHMENT0 + i, x!.TEXTURE_2D, tex, 0);
    }
    x!.drawBuffers([x!.COLOR_ATTACHMENT0, x!.COLOR_ATTACHMENT1]);
  }

  function setup() {
    parts = build(x!);
    textures = new Map();
    next = count = 0;
    x!.pixelStorei(x!.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    x!.blendFunc(x!.ONE, x!.ONE_MINUS_SRC_ALPHA);
  }
  setup();

  const lost = (e: Event) => e.preventDefault();
  const restored = () => {
    setup();
    api.resize();
  };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);

  const texture = (s: Sprite) => {
    let t = textures.get(s.cv);
    if (!t) {
      t = { tex: x.createTexture(), v: -1, used: 0 };
      smooth(t.tex);
      textures.set(s.cv, t);
    }
    x.bindTexture(x.TEXTURE_2D, t.tex);
    if (t.v !== s.v) {
      x.texImage2D(x.TEXTURE_2D, 0, x.RGBA, x.RGBA, x.UNSIGNED_BYTE, s.cv);
      t.v = s.v;
    }
    t.used = frame;
  };

  const scale = () => Math.min(dpr(), 1.5) * quality;

  const api: Renderer = {
    resize() {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale()));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale()));
      targets();
    },
    reset() {
      next = count = 0;
    },
    stop() {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      x.getExtension("WEBGL_lose_context")?.loseContext();
    },
    draw(sprites, front, dt) {
      if (x.isContextLost()) return;
      // A slow GPU gets fewer pixels rather than fewer frames.
      slow = slow * 0.95 + (dt > 0.026 ? 0.05 : 0);
      if (slow > 0.8 && quality > 0.5 && !tuning.pin) {
        quality -= 0.2;
        slow = 0;
        api.resize();
      }
      frame++;
      const d = scale();
      const unit = view.k * d;
      const ox = view.x * d;
      const oy = view.y * d;
      const { width: cw, height: ch } = canvas;
      const dark = [1 - 0.74 * S.night, 1 - 0.7 * S.night, 1 - 0.48 * S.night] as const;
      x.viewport(0, 0, cw, ch);

      // 1. sprites
      x.bindFramebuffer(x.FRAMEBUFFER, parts.fbo);
      x.clearColor(0.12, 0.37, 0.29, 1);
      x.clear(x.COLOR_BUFFER_BIT);
      x.clearBufferfv(x.COLOR, 1, [0, 0, 0, 1]);
      x.enable(x.BLEND);
      x.activeTexture(x.TEXTURE0);
      x.bindVertexArray(parts.quad);
      const sp = parts.sprite;
      x.useProgram(sp.p);
      x.uniform2f(sp.u("uRes"), cw, ch);
      x.uniform1i(sp.u("uTex"), 0);
      let rank = 0;
      for (const list of [sprites, front]) {
        for (const s of list) {
          texture(s);
          x.uniform4f(sp.u("uBox"), s.x * unit + ox, s.y * unit + oy, s.w * unit, s.h * unit);
          x.uniform1f(sp.u("uRot"), s.rot);
          x.uniform1f(sp.u("uFur"), s.fur);
          x.uniform1f(sp.u("uRank"), Math.min(++rank, 255) / 255);
          if (s.dim) x.uniform3f(sp.u("uTint"), ...dark);
          else x.uniform3f(sp.u("uTint"), 1, 1, 1);
          x.drawArrays(x.TRIANGLE_STRIP, 0, 4);
        }
      }
      if (frame % 60 === 0) {
        for (const [cv, t] of textures) {
          if (t.used < frame - 60) {
            x.deleteTexture(t.tex);
            textures.delete(cv);
          }
        }
      }

      // 2. fur
      x.bindFramebuffer(x.FRAMEBUFFER, null);
      x.disable(x.BLEND);
      const f = parts.fur;
      x.useProgram(f.p);
      x.bindTexture(x.TEXTURE_2D, parts.col);
      x.activeTexture(x.TEXTURE1);
      x.bindTexture(x.TEXTURE_2D, parts.pile);
      x.activeTexture(x.TEXTURE0);
      x.uniform1i(f.u("uCol"), 0);
      x.uniform1i(f.u("uPile"), 1);
      x.uniform2f(f.u("uRes"), cw, ch);
      x.uniform1f(f.u("uUnit"), unit);
      x.uniform2f(f.u("uOrigin"), ox, oy);
      x.uniform2f(f.u("uSun"), W * 0.78, H * 0.05);
      x.uniform4f(f.u("uBlade"), blade.x, blade.y, blade.seen && blade.life > 0 ? (blade.on ? 1 : 0.4) : 0, S.blade ?? 19);
      x.uniform1f(f.u("uTime"), calm ? 0 : S.t);
      x.uniform1f(f.u("uWind"), calm ? 0 : 1.5);
      x.drawArrays(x.TRIANGLE_STRIP, 0, 4);

      // 3. clippings
      const [from, to] = parts.herd;
      if (born.length) {
        x.bindBuffer(x.ARRAY_BUFFER, from.buf);
        const floor = () => (S.floor ? rnd(...S.floor) : H * rnd(0.84, 0.99));
        for (const b of born.splice(0)) {
          for (let i = 0; i < FLUFF; i++) {
            x.bufferSubData(x.ARRAY_BUFFER, next * FLOATS * 4, new Float32Array([
              b.x + rnd(-9, 9), b.y + rnd(-9, 9), rnd(-90, 90), rnd(-190, -20),
              rnd(6.28), rnd(-6, 6), b.s * rnd(1.6, 5), floor(),
              ...b.col.map((v) => v / 255), rnd(2.6, 5.6),
            ]));
            next = (next + 1) % MAX;
            count = Math.min(count + 1, MAX);
          }
        }
        x.bindBuffer(x.ARRAY_BUFFER, null);
      }
      if (!count) return;
      const m = parts.move;
      x.useProgram(m.p);
      x.uniform1f(m.u("uDt"), dt);
      x.uniform1f(m.u("uTime"), S.t);
      x.uniform1f(m.u("uMelt"), S.melt ?? 0);
      x.uniform4f(m.u("uBlade"), blade.x, blade.y, blade.x - last.x, blade.y - last.y);
      last = { x: blade.x, y: blade.y };
      x.bindVertexArray(from.move);
      x.bindTransformFeedback(x.TRANSFORM_FEEDBACK, parts.feedback);
      x.bindBufferBase(x.TRANSFORM_FEEDBACK_BUFFER, 0, to.buf);
      x.enable(x.RASTERIZER_DISCARD);
      x.beginTransformFeedback(x.POINTS);
      x.drawArrays(x.POINTS, 0, count);
      x.endTransformFeedback();
      x.disable(x.RASTERIZER_DISCARD);
      x.bindBufferBase(x.TRANSFORM_FEEDBACK_BUFFER, 0, null);
      x.bindTransformFeedback(x.TRANSFORM_FEEDBACK, null);

      const t = parts.tuft;
      x.useProgram(t.p);
      x.uniform2f(t.u("uRes"), cw, ch);
      x.uniform2f(t.u("uOrigin"), ox, oy);
      x.uniform1f(t.u("uUnit"), unit);
      x.uniform3f(t.u("uTint"), ...dark);
      x.bindVertexArray(to.draw);
      x.drawArraysInstanced(x.TRIANGLE_STRIP, 0, 22, count);
      x.bindVertexArray(null);
      parts.herd.reverse();
    },
  };
  return api;
}
