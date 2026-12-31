/** Every sound is synthesised, so there is nothing to load. */
import { isMuted } from "./state";

let ac: AudioContext | null = null;
let buzz: OscillatorNode;
let buzzGain: GainNode;
let rasp: BiquadFilterNode;
let raspGain: GainNode;

/** Browsers allow sound only from a gesture, so this runs on pointerdown. */
export function wake() {
  if (ac) {
    if (ac.state === "suspended") void ac.resume();
    return;
  }
  try {
    ac = new AudioContext();
    buzz = new OscillatorNode(ac, { type: "sawtooth", frequency: 92 });
    buzzGain = new GainNode(ac, { gain: 0 });
    buzz.connect(new BiquadFilterNode(ac, { type: "lowpass", frequency: 620 })).connect(buzzGain).connect(ac.destination);
    buzz.start();
    // ジョリジョリ: noise, let through while hair is coming off.
    const noise = new AudioBuffer({ length: ac.sampleRate, sampleRate: ac.sampleRate });
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (i % 520 < 330 ? 1 : 0.25);
    const src = new AudioBufferSourceNode(ac, { buffer: noise, loop: true });
    rasp = new BiquadFilterNode(ac, { type: "bandpass", frequency: 2600, Q: 0.8 });
    raspGain = new GainNode(ac, { gain: 0 });
    src.connect(rasp).connect(raspGain).connect(ac.destination);
    src.start();
  } catch {
    ac = null;
  }
}

export function sleep() {
  void ac?.close();
  ac = null;
}

/** The motor and the hair. `cut` is how much is coming off, `power` how big the blade has grown, both 0 to 1. */
export function whirr(on: boolean, cut: number, power: number) {
  if (!ac) return;
  const t = ac.currentTime;
  const v = on && !isMuted() ? 1 : 0;
  buzzGain.gain.setTargetAtTime(v * (0.03 + 0.03 * cut), t, 0.03);
  buzz.frequency.setTargetAtTime(100 + 120 * power - 22 * cut, t, 0.03);
  raspGain.gain.setTargetAtTime(v * 0.32 * Math.sqrt(cut), t, cut > 0 ? 0.012 : 0.04);
  rasp.frequency.setTargetAtTime(3000 - 1500 * power + 900 * cut, t, 0.03);
}

function tone(type: OscillatorType, from: number, to: number, len: number, vol: number, at = 0) {
  if (!ac || isMuted()) return;
  const t = ac.currentTime + at;
  const o = new OscillatorNode(ac, { type });
  const v = new GainNode(ac);
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + len);
  v.gain.setValueAtTime(vol, t);
  v.gain.exponentialRampToValueAtTime(0.0008, t + len);
  o.connect(v).connect(ac.destination);
  o.start(t);
  o.stop(t + len);
}

/** メェ */
export function baa(pitch = 1) {
  if (!ac || isMuted()) return;
  const t = ac.currentTime;
  const len = 0.62;
  const o = new OscillatorNode(ac, { type: "sawtooth" });
  const lfo = new OscillatorNode(ac, { frequency: 11 });
  const depth = new GainNode(ac, { gain: 0.42 });
  const tremolo = new GainNode(ac, { gain: 0.6 });
  const v = new GainNode(ac);
  o.frequency.setValueAtTime(300 * pitch, t);
  o.frequency.linearRampToValueAtTime(365 * pitch, t + 0.1);
  o.frequency.linearRampToValueAtTime(255 * pitch, t + len);
  v.gain.setValueAtTime(0.001, t);
  v.gain.linearRampToValueAtTime(0.2, t + 0.05);
  v.gain.linearRampToValueAtTime(0.001, t + len);
  lfo.connect(depth).connect(tremolo.gain);
  o.connect(new BiquadFilterNode(ac, { type: "bandpass", frequency: 1050, Q: 1.1 })).connect(tremolo).connect(v).connect(ac.destination);
  for (const n of [o, lfo]) {
    n.start(t);
    n.stop(t + len);
  }
}

export const pop = () => tone("triangle", 520, 130, 0.16, 0.2);
/** A fleece coming away. In a run each is a step higher. */
export function snip(combo: number) {
  const scale = [0, 2, 4, 7, 9];
  const up = Math.min(combo, 17);
  const f = 392 * 2 ** ((scale[up % 5]! + 12 * Math.floor(up / 5)) / 12);
  tone("triangle", f, f * 1.01, 0.22, 0.2);
  tone("sine", 190, 48, 0.16, 0.34);
}
let chipped = 0;
/** The same by machine: quieter, and not more than a dozen a second. */
export function chip() {
  if (!ac || ac.currentTime - chipped < 0.08) return;
  chipped = ac.currentTime;
  tone("triangle", 330 + Math.random() * 60, 180, 0.07, 0.06);
}
/** The blade getting bigger. */
export const sharpen = (n: number) => [0, 0.05].forEach((at, i) => tone("square", 1200 + n * 90 + i * 700, 2600 + n * 90, 0.18, 0.035, at));
export const clink = () => tone("square", 2300, 1700, 0.07, 0.05);
export const tick = () => tone("square", 900, 880, 0.04, 0.03);
export const fanfare = () => [523, 587, 784, 880, 1047].forEach((f, i) => tone("triangle", f, f * 0.995, 0.5, 0.16, i * 0.1));
export const dirge = () => [392, 330, 262, 196].forEach((f, i) => tone("triangle", f, f * 0.97, 0.45, 0.18, i * 0.17));
