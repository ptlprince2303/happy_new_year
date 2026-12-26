import { ensureAudioContext } from './audioContext.js';

export function playTone(
  freq,
  duration = 1.6,
  volume = 0.14,
  type = 'sine',
  delay = 0,
  useMusicBus = false
) {
  const audio = ensureAudioContext();
  if (!audio) return;

  const { ctx, masterGain, musicGain } = audio;
  const now = ctx.currentTime + delay;

  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const overtoneGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, now);
  overtoneGain.gain.setValueAtTime(0.16, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1900, now);
  filter.frequency.exponentialRampToValueAtTime(650, now + duration);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(volume, now + 0.045);
  env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  overtone.connect(overtoneGain);
  overtoneGain.connect(filter);
  filter.connect(env);
  env.connect(useMusicBus ? musicGain : masterGain);

  osc.start(now);
  overtone.start(now);
  osc.stop(now + duration + 0.05);
  overtone.stop(now + duration + 0.05);
}
