let ctx = null;
let masterGain = null;
let musicGain = null;

export function ensureAudioContext() {
  if (typeof window === 'undefined') return null;

  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.85;
    masterGain.connect(ctx.destination);

    musicGain = ctx.createGain();
    musicGain.gain.value = 0.22;
    musicGain.connect(masterGain);
  }

  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  return { ctx, masterGain, musicGain };
}
