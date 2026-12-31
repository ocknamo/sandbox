/** Every sound is synthesised, so there is nothing to load. */
import { isMuted } from "./state";

let ac: AudioContext | null = null;
let buzz: OscillatorNode;
let buzzGain: GainNode;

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
  } catch {
    ac = null;
  }
}

export function sleep() {
  void ac?.close();
  ac = null;
}

export function hum(on: boolean, biting: boolean) {
  if (!ac) return;
  buzzGain.gain.setTargetAtTime(on && !isMuted() ? (biting ? 0.075 : 0.035) : 0, ac.currentTime, 0.03);
  buzz.frequency.setTargetAtTime(biting ? 78 : 104, ac.currentTime, 0.04);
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
export const clink = () => tone("square", 2300, 1700, 0.07, 0.05);
export const tick = () => tone("square", 900, 880, 0.04, 0.03);
export const fanfare = () => [523, 587, 784, 880, 1047].forEach((f, i) => tone("triangle", f, f * 0.995, 0.5, 0.16, i * 0.1));
export const dirge = () => [392, 330, 262, 196].forEach((f, i) => tone("triangle", f, f * 0.97, 0.45, 0.18, i * 0.17));
