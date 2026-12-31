// SPDX-License-Identifier: Apache-2.0

// Sound effects are synthesized with the Web Audio API so the game needs no
// audio assets. Every entry point is called from a user gesture (click), which
// lets the browser start/resume the AudioContext without an autoplay warning.

let audioContext = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!audioContext) {
    try {
      audioContext = new AudioContextClass();
    } catch {
      return null;
    }
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {});
  }
  return audioContext;
}

function createNoiseBuffer(context, durationSeconds) {
  const length = Math.max(1, Math.floor(context.sampleRate * durationSeconds));
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Create/resume the AudioContext while a user gesture is in progress, so a
 * sound can still play later (e.g. when a slow-motion dart lands).
 */
export function primeAudio() {
  getAudioContext();
}

/** Balloon pop: a sharp filtered noise crack over a quick downward thump. */
export function playPop() {
  const context = getAudioContext();
  if (!context) return;
  const now = context.currentTime;

  const thump = context.createOscillator();
  const thumpGain = context.createGain();
  thump.type = 'triangle';
  thump.frequency.setValueAtTime(230, now);
  thump.frequency.exponentialRampToValueAtTime(52, now + 0.14);
  thumpGain.gain.setValueAtTime(0.0001, now);
  thumpGain.gain.exponentialRampToValueAtTime(0.5, now + 0.008);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
  thump.connect(thumpGain).connect(context.destination);
  thump.start(now);
  thump.stop(now + 0.21);

  const crack = context.createBufferSource();
  crack.buffer = createNoiseBuffer(context, 0.14);
  const crackFilter = context.createBiquadFilter();
  crackFilter.type = 'bandpass';
  crackFilter.Q.value = 0.9;
  crackFilter.frequency.setValueAtTime(2100, now);
  crackFilter.frequency.exponentialRampToValueAtTime(520, now + 0.1);
  const crackGain = context.createGain();
  crackGain.gain.setValueAtTime(0.0001, now);
  crackGain.gain.exponentialRampToValueAtTime(0.85, now + 0.004);
  crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
  crack.connect(crackFilter).connect(crackGain).connect(context.destination);
  crack.start(now);
  crack.stop(now + 0.15);
}

/** Miss / whiff: a soft airy whoosh that drops in pitch, plus a faint falling tone. */
export function playWhiff() {
  const context = getAudioContext();
  if (!context) return;
  const now = context.currentTime;

  const whoosh = context.createBufferSource();
  whoosh.buffer = createNoiseBuffer(context, 0.32);
  const whooshFilter = context.createBiquadFilter();
  whooshFilter.type = 'bandpass';
  whooshFilter.Q.value = 1.1;
  whooshFilter.frequency.setValueAtTime(2500, now);
  whooshFilter.frequency.exponentialRampToValueAtTime(300, now + 0.26);
  const whooshGain = context.createGain();
  whooshGain.gain.setValueAtTime(0.0001, now);
  whooshGain.gain.linearRampToValueAtTime(0.34, now + 0.045);
  whooshGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
  whoosh.connect(whooshFilter).connect(whooshGain).connect(context.destination);
  whoosh.start(now);
  whoosh.stop(now + 0.32);

  const drop = context.createOscillator();
  const dropGain = context.createGain();
  drop.type = 'sine';
  drop.frequency.setValueAtTime(430, now);
  drop.frequency.exponentialRampToValueAtTime(130, now + 0.23);
  dropGain.gain.setValueAtTime(0.0001, now);
  dropGain.gain.linearRampToValueAtTime(0.11, now + 0.03);
  dropGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
  drop.connect(dropGain).connect(context.destination);
  drop.start(now);
  drop.stop(now + 0.27);
}
