import { ensureAudioContext } from './audioContext.js';
import { playTone } from './synthVoice.js';

export function playFireworkPop(delay = 0) {
  const audio = ensureAudioContext();
  if (!audio) return;

  const { ctx, masterGain } = audio;
  const now = ctx.currentTime + delay;

  const thumpOsc = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thumpOsc.type = 'sine';
  thumpOsc.frequency.setValueAtTime(135, now);
  thumpOsc.frequency.exponentialRampToValueAtTime(38, now + 0.25);

  thumpGain.gain.setValueAtTime(0.001, now);
  thumpGain.gain.linearRampToValueAtTime(0.16, now + 0.015);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

  thumpOsc.connect(thumpGain);
  thumpGain.connect(masterGain);
  thumpOsc.start(now);
  thumpOsc.stop(now + 0.3);

  const bufferSize = Math.floor(ctx.sampleRate * 0.45);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.14));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.setValueAtTime(2200 + Math.random() * 1400, now);
  bandpass.Q.setValueAtTime(1.4, now);

  const crackleGain = ctx.createGain();
  crackleGain.gain.setValueAtTime(0.08, now);
  crackleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);

  noise.connect(bandpass);
  bandpass.connect(crackleGain);
  crackleGain.connect(masterGain);
  noise.start(now);
}

export function playLanternRelease() {
  playTone(392.0, 1.8, 0.08, 'sine', 0);
  playTone(523.25, 2.0, 0.08, 'sine', 0.12);
  playTone(659.25, 2.2, 0.08, 'sine', 0.25);
  playFireworkPop(0.55);
  playFireworkPop(1.05);
  playFireworkPop(1.55);
}

export function playFinaleCelebration() {
  [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51].forEach((freq, idx) => {
    playTone(freq, 2.4, 0.09, 'sine', idx * 0.08);
  });
  playFireworkPop(0.1);
  playFireworkPop(0.45);
  playFireworkPop(0.85);
  playFireworkPop(1.3);
}
