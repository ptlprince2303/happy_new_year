let overlayEl = null;

export function mountSparkleSweep(rootEl) {
  overlayEl = document.createElement('div');
  overlayEl.className = 'sweep-overlay';

  const beamRose = document.createElement('div');
  beamRose.className = 'sweep-beam sweep-beam-rose';

  const beamGold = document.createElement('div');
  beamGold.className = 'sweep-beam sweep-beam-gold';

  overlayEl.append(beamRose, beamGold);
  rootEl.appendChild(overlayEl);
}

export function triggerSparkleSweep(direction = 1) {
  if (!overlayEl) return;
  overlayEl.classList.remove('is-active', 'dir-next', 'dir-prev');
  void overlayEl.offsetWidth;
  overlayEl.classList.add('is-active', direction >= 0 ? 'dir-next' : 'dir-prev');
}
