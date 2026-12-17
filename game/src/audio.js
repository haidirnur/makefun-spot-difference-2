// Tiny WebAudio synth: every sound is oscillators, no audio files.
// The context is created lazily on the first user gesture, as browsers ask.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = Boolean(value);
  return muted;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

// A bright two-note chime; longer streaks ring a little higher.
export function playFound(streak = 1) {
  const lift = Math.min(streak, 8) * 30;
  tone(880 + lift, 0, 0.22, 'sine', 0.18);
  tone(1318 + lift, 0.07, 0.3, 'sine', 0.14);
}

export function playMiss() {
  tone(196, 0, 0.22, 'triangle', 0.16);
  tone(147, 0.09, 0.3, 'triangle', 0.14);
}

export function playHint() {
  tone(1046, 0, 0.16, 'sine', 0.12);
  tone(1046, 0.18, 0.16, 'sine', 0.12);
  tone(1568, 0.36, 0.28, 'sine', 0.12);
}

export function playWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.42, 'sine', 0.16));
  tone(1568, 0.58, 0.6, 'sine', 0.14);
}

export function playLose() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.15));
}

export function playClick() {
  tone(660, 0, 0.07, 'sine', 0.07);
}
