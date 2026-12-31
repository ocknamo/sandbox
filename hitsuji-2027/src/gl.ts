/**
 * The WebGL2 renderer. It is what makes everything look woolly.
 *
 *  1. Every sprite is drawn into two off-screen textures at once (multiple
 *     render targets): its colour, and how long its hair stands. A fleece also
 *     grows real hair: thousands of ribbons, placed and curled in the vertex
 *     shader, gathered into locks. Where the sprite has been shorn, none grow.
 *  2. One pass over the screen makes felt and grass of the rest. Each pixel
 *     looks down through a pile from the tips to the roots, gathering what
 *     every layer covers. Mipmaps of the pile are its blurred shape: they
 *     bend the hair at an edge, and cast soft shadows.
 *  3. The clippings live on the GPU: transform feedback moves them, instancing
 *     draws them. The blade stirs up the ones that have settled.
 */
import type { Renderer } from "./engine";
import { clamp, H, S, W, blade, born, calm, dpr, rnd, tuning, view, type Sprite } from "./world";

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
uniform float uHigh;       // how far it stands out, for its shadow
uniform vec3 uTint;
layout(location=0) out vec4 colour;
layout(location=1) out vec4 pile;
void main() {
  colour = texture(uTex, uv);
  colour.rgb *= uTint;
  pile = vec4(vec3(uFur, uRank, uHigh) * colour.a, colour.a);
}`;

/** Sections of one strand. */
const BENDS = 6;
/** Strands to draw in one frame, at most. */
const PLENTY = 80_000;
/** Distance between locks, in world units on a full-size sheep. */
const LOCK = 11;
const STRAND_VS = `${HEAD}
uniform sampler2D uTex;
uniform vec4 uBox;    // centre, size (device px)
uniform float uRot, uUnit, uCurl, uTime, uWind;
uniform vec2 uRes;
uniform ivec3 uCount; // columns, rows, strands in a lock
uniform vec4 uBlade;  // position (device px), strength, half width (device px)
uniform vec2 uSun;    // which way the light is
uniform vec3 uTint;
out vec3 col;
out float across;
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  int lock = gl_InstanceID / uCount.z;
  // From the bottom up, so that every lock lies over the roots of the one below.
  ivec2 cell = ivec2(lock % uCount.x, uCount.y - 1 - lock / uCount.x);
  float id = float(lock) + 1., one = float(gl_InstanceID) + 1.;
  float l1 = hash(id), l2 = hash(id + .37), l3 = hash(id + .71), l4 = hash(id + .13);
  float s1 = hash(one * .731), s2 = hash(one * .517 + 3.), s3 = hash(one * .293 + 7.);
  vec2 size = uBox.zw;
  float u = uUnit * uCurl; // device px per unit of a full-size sheep
  vec2 middle = (vec2(cell) + vec2((lock / uCount.x) % 2) * vec2(.5, 0) + .1 + .8 * vec2(l1, l2)) / vec2(uCount.xy);
  vec2 off = sqrt(s1) * vec2(cos(s2 * 6.283), sin(s2 * 6.283)) * ${(LOCK * 0.85).toFixed(2)} * u;
  vec2 uv = middle + off / size;
  vec4 under = textureLod(uTex, uv, 0.);
  gl_Position = vec4(2, 2, 2, 1);
  col = vec3(0); across = 0.;
  if (under.a < .6 || uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return;

  // Outwards at an edge; elsewhere it hangs, a little away from the middle.
  vec2 e = 13. * u / size;
  vec2 edge = vec2(
    textureLod(uTex, uv - vec2(e.x, 0), 0.).a - textureLod(uTex, uv + vec2(e.x, 0), 0.).a,
    textureLod(uTex, uv - vec2(0, e.y), 0.).a - textureLod(uTex, uv + vec2(0, e.y), 0.).a);
  vec2 round_ = (uv - .5) * 2.;
  float rim = min(1., length(edge));
  vec2 way = edge * 1.5 + round_ * .45 + vec2(0, .4) + (vec2(l3, l4) - .5) * 1.5;
  float gust = sin(uTime * 1.7 + middle.x * 5. + l1 * 1.5) * .5 + sin(uTime * 2.9 + middle.y * 7.) * .25;
  way.x += gust * uWind * .16;
  float a0 = atan(way.y, way.x) + (s3 - .5) * 1.1;

  // The lock coils, and its strands draw together towards the tip.
  float t = float(gl_VertexID / 2) / ${BENDS}.;
  float len = (12. + 7. * l2 + 6. * s1) * u * mix(1., .72, rim);
  float coil = (l1 < .5 ? -1. : 1.) * mix(2.2 + 2.6 * l4, 1.2 + 1.8 * l4, rim) + (s2 - .5) * 1.5;
  float a = a0 + coil * t;
  vec2 along = vec2(cos(a), sin(a)), side = vec2(-along.y, along.x);
  vec2 p = (uv - .5) * size - off * .5 * t * t
    + len / coil * vec2(sin(a) - sin(a0), cos(a0) - cos(a))
    + side * sin(t * 15. + l3 * 6. + s3 * 1.2) * .55 * u * t;

  float c = cos(uRot), s = sin(uRot);
  p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) + uBox.xy;
  along = vec2(along.x * c - along.y * s, along.x * s + along.y * c);
  vec2 d = p - uBlade.xy;
  p += normalize(d + .01) * uBlade.z * exp(-dot(d, d) / (uBlade.w * uBlade.w * 3.)) * t * 7. * u;
  across = float(gl_VertexID % 2) * 2. - 1.;
  // Never thinner than a pixel can show; fewer strands are thicker ones.
  float wide = max(.62, .66 * u * sqrt(38. / float(uCount.z)) * mix(1.1, .4, t * t));
  p += vec2(-along.y, along.x) * across * wide;

  // Dark and warm at the root, pale at the tip; the body is round, and so is each lock.
  float lit = dot(round_, uSun) * .55 + .12;
  float gleam = sqrt(1. - pow(dot(along, uSun), 2.));
  float curve = dot(normalize(p - uBox.xy - (middle - .5) * size + .01), uSun);
  float light = .9 + .12 * t + .13 * lit + .08 * gleam + .05 * curve + (s3 - .5) * .12 + (l3 - .5) * .05;
  vec3 tone = mix(vec3(.74, .6, .46), vec3(1), smoothstep(-.1, .6, t + lit * .3));
  tone *= mix(vec3(1), vec3(.84, .76, .76), clamp(-lit * 1.1, 0., 1.));
  tone += vec3(.12, .06, 0) * rim * t * max(0., lit + .2);
  col = under.rgb / under.a * tone * light * uTint;
  gl_Position = vec4(p / uRes * vec2(2, -2) + vec2(-1, 1), 0, 1);
}`;
const STRAND_FS = `${HEAD}
in vec3 col;
in float across;
uniform float uRank;
layout(location=0) out vec4 colour;
layout(location=1) out vec4 pile;
void main() {
  float a = (1. - smoothstep(.2, 1., abs(across))) * .88;
  colour = vec4(min(col, 1.) * a, a);
  pile = vec4(0, uRank, .85, 1) * a;
}`;

/** World units the hair tile covers, and its texels. */
const TILE = 192;
const TEXELS = 1024;

// r: locks, each a little dome. g: strands. b, a: which way a lock is tousled.
const HAIR_FS = `${HEAD}
in vec2 uv;
out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float value(vec2 p, float n) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  #define V(d) hash(mod(i + d, n))
  return mix(mix(V(vec2(0)), V(vec2(1, 0)), f.x), mix(V(vec2(0, 1)), V(vec2(1)), f.x), f.y);
}
vec3 lock(vec2 p, float n) { // distance to the nearest centre, and that lock's own number
  vec2 i = floor(p), f = fract(p); float best = 9.; vec2 id = vec2(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = mod(i + vec2(x, y), n), d = vec2(x, y) + .15 + .7 * vec2(hash(c), hash(c + 71.)) - f;
    if (dot(d, d) < best) { best = dot(d, d); id = c; }
  }
  return vec3(sqrt(best), id);
}
void main() {
  vec2 bend = vec2(value(uv * 24., 24.), value(uv * 24. + 7., 24.)) - .5;
  vec3 big = lock(uv * 13. + bend * .55, 13.), fine = lock(uv * 31. + bend * .8, 31.);
  float dome = (1. - smoothstep(0., .95, big.x)) * .62 + (1. - smoothstep(0., .9, fine.x)) * .38;
  vec2 cell = uv * 150.;
  vec2 at = fract(cell) - .5;
  float n = hash(floor(cell));
  float strand = (.35 + .65 * n) * (1. - smoothstep(.12, .62, length(at - (vec2(hash(floor(cell) + 9.), n) - .5) * .4)));
  vec2 way = vec2(hash(big.yz + 3.), hash(big.yz + 17.)) * .6 + vec2(hash(fine.yz + 5.), hash(fine.yz + 29.)) * .4;
  o = vec4(dome, strand, way);
}`;

const FUR_VS = `${HEAD}
layout(location=0) in vec2 corner;
out vec2 uv;
void main() { uv = corner + .5; gl_Position = vec4(corner * 2., 0, 1); }`;

const FUR_FS = `${HEAD}
in vec2 uv;
uniform sampler2D uCol, uPile, uHair;
uniform vec2 uRes;    // device px
uniform float uUnit;  // device px per world unit
uniform vec2 uOrigin; // where the world starts, device px
uniform vec2 uSun;
uniform vec4 uBlade;  // position, strength, half width
uniform float uTime, uWind;
out vec4 o;
const float LONG = 27.; // the longest hair, in world units

vec2 toUv(vec2 w) { vec2 p = w * uUnit + uOrigin; return vec2(p.x, uRes.y - p.y) / uRes; }
/** The pile, blurred over about \`r\` world units: hair length, and height. */
vec2 soft(vec2 w, float r) { return textureLod(uPile, toUv(w), log2(max(1., r * uUnit))).rb; }
vec4 hair(vec2 w, float lod) { return textureLod(uHair, w / ${TILE}., lod); }

void main() {
  vec2 px = vec2(uv.x, 1. - uv.y) * uRes;
  vec2 w = (px - uOrigin) / uUnit;
  float lod = max(0., log2(${(TEXELS / TILE).toFixed(3)} / uUnit) - .6);
  vec3 base = texture(uPile, uv).rgb;
  float rank = base.g - .002;

  // Hair falls outwards where the pile ends.
  const float E = 7.;
  float e0 = soft(w + vec2(E, 0), 9.).r, e1 = soft(w - vec2(E, 0), 9.).r, e2 = soft(w + vec2(0, E), 9.).r, e3 = soft(w - vec2(0, E), 9.).r;
  vec2 hill = vec2(e0 - e1, e2 - e3);
  // Nothing much stands higher than this around here, so start looking there.
  float top = min(1., base.r + 5. * max(0., max(max(e0, e1), max(e2, e3)) - base.r) + .01);
  int layers = int(ceil(mix(2., 12., smoothstep(.05, .6, top))));
  vec2 d = w - uBlade.xy;
  vec2 pull = -hill * 2.6 + vec2(sin(uTime * 1.3 + w.x * .03 + w.y * .01) * uWind * .1, 0)
    + normalize(d + .001) * uBlade.z * exp(-dot(d, d) / (uBlade.w * uBlade.w * 4.)) * 1.2;

  vec3 sum = vec3(0);
  float seen = 0., depth = 0.;
  float jitter = fract(52.9829189 * fract(dot(px, vec2(.06711056, .00583715))));
  vec2 way = hair(w, lod + 1.5).ba - .5;
  float grass = smoothstep(.3, .5, top);
  vec2 lean = way * .8 + vec2(0, mix(.2, -.75, grass)) + pull;
  for (int i = layers; i > 0; i--) {
    float h = top * pow((float(i) - jitter * .9) / float(layers), 1.35);
    vec2 p = w - lean * h * LONG;
    vec4 at = textureLod(uPile, toUv(p), 0.);
    if (at.r < h || at.g < rank) continue;
    float g = hair(p, lod).g;
    float up = h / (at.r * (.72 + .28 * g));
    if (up > 1.) continue;
    float cover = smoothstep(up * .62 - .1, up * .62 + .16, g);
    if (cover < .02) continue;
    vec3 c = texture(uCol, toUv(p)).rgb * mix(mix(.86, .66, grass), 1.05, smoothstep(0., .9, up)) * (.95 + .1 * g);
    float take = (1. - seen) * cover;
    sum += c * take;
    depth += h * take;
    seen += take;
    if (seen > .97) break;
  }
  vec3 c = sum + texture(uCol, uv).rgb * mix(1., .6, smoothstep(.12, .5, base.r)) * (1. - seen);

  // Light on the slopes, and the shade of taller neighbours.
  vec2 L = normalize(uSun - w);
  c *= 1. + clamp(-dot(hill, L) * 1.5, -.4, .3);
  float mine = max(depth, base.b), shade = 0.;
  for (int i = 1; i <= 3; i++) shade = max(shade, soft(w + L * float(i) * 6., 3.).g - mine - .08 * float(i));
  c *= 1. - clamp(shade, 0., 1.) * .45;
  c *= 1. - clamp(soft(w, 16.).g - mine, 0., 1.) * .35;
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
  vA.w = min(vA.w + 330. * uDt, 150.);
  vA.z *= 1. - 1.3 * uDt;
  vA.x += (vA.z + sin(uTime * 4. + b.x * 3.) * 34.) * uDt;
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
out vec2 q;
out vec2 seed;
void main() {
  q = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2. - 1.;
  float c = cos(b.x), s = sin(b.x);
  vec2 e = q * vec2(1.25, .85) * b.z * 2.1;
  vec2 p = (a.xy + vec2(e.x * c - e.y * s, e.x * s + e.y * c)) * uUnit + uOrigin;
  col = d.rgb * uTint;
  seed = vec2(d.w * 7.31, d.w * 3.17);
  gl_Position = vec4(p / uRes * vec2(2, -2) + vec2(-1, 1), 0, 1);
}`;
// A wisp of fluff: dense in the middle, stray hairs outside.
const TUFT_FS = `${HEAD}
in vec3 col;
in vec2 q, seed;
uniform sampler2D uHair;
out vec4 o;
void main() {
  float r = length(q);
  float ang = atan(q.y, q.x);
  vec4 t = texture(uHair, seed + q * .05);
  float hairs = texture(uHair, seed + vec2(ang * .055 + r * .03, r * .012)).g;
  float body = 1. - smoothstep(.1, .78, r + (t.r - .5) * .7);
  float a = max(body * (.6 + .4 * t.g), smoothstep(.2, .6, hairs) * (1. - smoothstep(.45, 1., r)) * .7);
  if (a < .03) discard;
  vec3 c = col * (.8 + .22 * t.r + .12 * t.g - q.y * .05);
  o = vec4(c * a, a);
}`;

const MAX = 6000;
const FLOATS = 12;
/** Clippings per clipping: the GPU does not mind. */
const FLUFF = 3;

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
      strand: program(STRAND_VS, STRAND_FS),
      fur: program(FUR_VS, FUR_FS),
      bake: program(FUR_VS, HAIR_FS),
      move: program(MOVE_VS, MOVE_FS, ["vA", "vB", "vD"]),
      tuft: program(TUFT_VS, TUFT_FS),
      feedback: x.createTransformFeedback(),
      quad, herd,
      fbo: x.createFramebuffer(),
      col: x.createTexture(),
      pile: x.createTexture(),
      hair: x.createTexture(),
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
  let thrift = 1; // share of its hair each sheep gets
  let last = { x: 0, y: 0 };

  function targets() {
    const gl = x!;
    const all = [gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1];
    for (const [i, tex] of [parts.col, parts.pile].entries()) {
      smooth(tex);
      if (tex === parts.pile) gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, parts.fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, all[i]!, gl.TEXTURE_2D, tex, 0);
    }
    gl.drawBuffers(all);
  }

  /** Paint the hair tile, once. */
  function bake() {
    const gl = x!;
    smooth(parts.hair);
    gl.texStorage2D(gl.TEXTURE_2D, 11, gl.RGBA8, TEXELS, TEXELS);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, parts.hair, 0);
    gl.viewport(0, 0, TEXELS, TEXELS);
    gl.disable(gl.BLEND);
    gl.useProgram(parts.bake.p);
    gl.bindVertexArray(parts.quad);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.deleteFramebuffer(fbo);
    gl.bindTexture(gl.TEXTURE_2D, parts.hair);
    gl.generateMipmap(gl.TEXTURE_2D);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v);
  }

  function setup() {
    parts = build(x!);
    textures = new Map();
    next = count = 0;
    x!.pixelStorei(x!.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    x!.blendFunc(x!.ONE, x!.ONE_MINUS_SRC_ALPHA);
    bake();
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
      const st = parts.strand;
      const knife = blade.seen && blade.life > 0 ? (blade.on ? 1 : 0.4) : 0;
      const sun = [W * 0.78, H * 0.05] as const;
      for (const { p, u } of [st, sp]) {
        x.useProgram(p);
        x.uniform2f(u("uRes"), cw, ch);
        x.uniform1i(u("uTex"), 0);
      }
      x.useProgram(st.p);
      x.uniform4f(st.u("uBlade"), blade.x * unit + ox, blade.y * unit + oy, knife, (S.blade ?? 19) * unit);
      x.uniform1f(st.u("uTime"), calm ? 0 : S.t);
      x.uniform1f(st.u("uWind"), calm ? 0 : 1);
      x.uniform1f(st.u("uUnit"), unit);
      x.useProgram(sp.p);
      let rank = 0;
      let strands = 0;
      for (const list of [sprites, front]) {
        for (const s of list) {
          const place = [s.x * unit + ox, s.y * unit + oy, s.w * unit, s.h * unit] as const;
          const reach = Math.hypot(place[2], place[3]) / 2 + 30 * unit;
          if (place[0] < -reach || place[0] > cw + reach || place[1] < -reach || place[1] > ch + reach) continue;
          texture(s);
          const tint = s.dim ? dark : ([1, 1, 1] as const);
          const order = Math.min(++rank, 255) / 255;
          x.uniform4f(sp.u("uBox"), ...place);
          x.uniform1f(sp.u("uRot"), s.rot);
          x.uniform1f(sp.u("uFur"), s.curl ? 0 : s.fur);
          x.uniform1f(sp.u("uHigh"), s.fur);
          x.uniform1f(sp.u("uRank"), order);
          if (s.curl) x.uniform3f(sp.u("uTint"), tint[0] * 0.86, tint[1] * 0.75, tint[2] * 0.6);
          else x.uniform3f(sp.u("uTint"), ...tint);
          x.drawArrays(x.TRIANGLE_STRIP, 0, 4);
          if (!s.curl) continue;
          // Its hair. A sheep that is small on the screen can do with less.
          const cols = Math.max(1, Math.round(s.w / (LOCK * s.curl)));
          const rows = Math.max(1, Math.round(s.h / (LOCK * s.curl)));
          const each = Math.round(clamp(34 * Math.min(s.curl, 1 / s.curl) * unit * thrift, 6, 40));
          strands += cols * rows * each;
          x.useProgram(st.p);
          x.uniform4f(st.u("uBox"), ...place);
          x.uniform1f(st.u("uRot"), s.rot);
          x.uniform1f(st.u("uRank"), order);
          x.uniform1f(st.u("uCurl"), s.curl);
          x.uniform3i(st.u("uCount"), cols, rows, each);
          const [lx, ly] = [sun[0] - s.x, sun[1] - s.y - 60];
          const far = Math.hypot(lx, ly) || 1;
          x.uniform2f(st.u("uSun"), lx / far, ly / far);
          x.uniform3f(st.u("uTint"), ...tint);
          x.drawArraysInstanced(x.TRIANGLE_STRIP, 0, (BENDS + 1) * 2, cols * rows * each);
          x.useProgram(sp.p);
        }
      }
      // A crowd shares what one GPU can comb.
      thrift = clamp((thrift * PLENTY) / Math.max(1, strands), thrift * 0.9, Math.min(1, thrift * 1.02));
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
      for (const [i, [name, tex]] of ([["uHair", parts.hair], ["uPile", parts.pile], ["uCol", parts.col]] as const).entries()) {
        x.activeTexture(x.TEXTURE0 + 2 - i);
        x.bindTexture(x.TEXTURE_2D, tex);
        if (tex === parts.pile) x.generateMipmap(x.TEXTURE_2D);
        x.uniform1i(f.u(name), 2 - i);
      }
      x.uniform2f(f.u("uRes"), cw, ch);
      x.uniform1f(f.u("uUnit"), unit);
      x.uniform2f(f.u("uOrigin"), ox, oy);
      x.uniform2f(f.u("uSun"), ...sun);
      x.uniform4f(f.u("uBlade"), blade.x, blade.y, knife, S.blade ?? 19);
      x.uniform1f(f.u("uTime"), calm ? 0 : S.t);
      x.uniform1f(f.u("uWind"), calm ? 0 : 1.5);
      x.drawArrays(x.TRIANGLE_STRIP, 0, 4);

      // 3. clippings
      const [from, to] = parts.herd;
      if (born.length) {
        x.bindBuffer(x.ARRAY_BUFFER, from.buf);
        const floor = (x: number) => (S.floor ? S.floor(x) : H * rnd(0.84, 0.99));
        for (const b of born.splice(0)) {
          for (let i = 0; i < FLUFF; i++) {
            x.bufferSubData(x.ARRAY_BUFFER, next * FLOATS * 4, new Float32Array([
              b.x + rnd(-9, 9), b.y + rnd(-9, 9), rnd(-90, 90), rnd(-190, -20),
              rnd(6.28), rnd(-6, 6), b.s * rnd(1.6, 5), Math.max(floor(b.x), b.y + rnd(10, 60)),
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
      x.activeTexture(x.TEXTURE0);
      x.bindTexture(x.TEXTURE_2D, parts.hair);
      x.uniform1i(t.u("uHair"), 0);
      x.enable(x.BLEND);
      x.drawArraysInstanced(x.TRIANGLE_STRIP, 0, 4, count);
      x.bindVertexArray(null);
      parts.herd.reverse();
    },
  };
  return api;
}
