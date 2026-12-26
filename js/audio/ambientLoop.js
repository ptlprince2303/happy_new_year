import { ensureAudioContext } from './audioContext.js';
import { playTone } from './synthVoice.js';

const CHORDS = [
  [261.63, 329.63, 392.0, 493.88, 587.33], // Cmaj9
  [220.0, 261.63, 329.63, 392.0, 493.88],  // Am9
  [174.61, 220.0, 261.63, 329.63, 392.0],  // Fmaj9
  [196.0, 246.94, 293.66, 329.63, 440.0],  // G6
];

const PATTERN = [0, 2, 3, 4, 2, 3, 1, 4];

let isPlaying = false;
let timerId = null;
let stepIndex = 0;

function scheduleStep() {
  if (!isPlaying) return;

  const chordIdx = Math.floor(stepIndex / 8) % CHORDS.length;
  const notePos = PATTERN[stepIndex % PATTERN.length];
  const chord = CHORDS[chordIdx];

  if (stepIndex % 8 === 0) {
    playTone(chord[0] / 2, 3.6, 0.14, 'sine', 0, true);
  }

  playTone(chord[notePos], 2.2, 0.11, 'sine', 0, true);
  stepIndex += 1;
  timerId = window.setTimeout(scheduleStep, 520);
}

export function startAmbientMusic() {
  const audio = ensureAudioContext();
  if (!audio || isPlaying) return isPlaying;
  isPlaying = true;
  scheduleStep();
  return true;
}

export function stopAmbientMusic() {
  isPlaying = false;
  if (timerId) {
    clearTimeout(timerId);
    timerId = null;
  }
  return false;
}

export function toggleAmbientMusic() {
  return isPlaying ? stopAmbientMusic() : startAmbientMusic();
}

export function isAmbientPlaying() {
  return isPlaying;
}
