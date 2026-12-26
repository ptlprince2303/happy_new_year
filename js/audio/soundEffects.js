import { playTone } from './synthVoice.js';

export function playSparkleBurst() {
  const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
  notes.forEach((freq, i) => {
    playTone(freq, 1.3, 0.085, 'sine', i * 0.065);
  });
}

export function playFlipChime() {
  playTone(659.25, 0.9, 0.09, 'sine', 0);
  playTone(987.77, 1.2, 0.08, 'sine', 0.07);
}

export function playPageTurn(forward = true) {
  const notes = forward ? [523.25, 659.25, 783.99] : [659.25, 523.25, 392.0];
  notes.forEach((freq, i) => {
    playTone(freq, 0.75, 0.055, 'sine', i * 0.045);
  });
}

export function playToastChime() {
  [1046.5, 1318.51, 1567.98].forEach((freq, i) => {
    playTone(freq, 1.5, 0.095, 'sine', i * 0.08);
  });
}
