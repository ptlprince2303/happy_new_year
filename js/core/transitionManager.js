import { triggerSparkleSweep } from '../effects/sparkleSweep.js';
import { playPageTurn } from '../audio/soundEffects.js';

let isTransitioning = false;

export function runPageTransition({ stageEl, direction, onSwap }) {
  if (!stageEl) {
    onSwap();
    return;
  }

  if (isTransitioning) {
    onSwap();
    return;
  }

  isTransitioning = true;
  const exitClass = direction >= 0 ? 'page-exit-next' : 'page-exit-prev';
  const enterClass = direction >= 0 ? 'page-enter-next' : 'page-enter-prev';

  triggerSparkleSweep(direction);
  playPageTurn(direction >= 0);

  stageEl.classList.remove('page-enter-next', 'page-enter-prev', 'page-exit-next', 'page-exit-prev');
  stageEl.classList.add(exitClass);

  window.setTimeout(() => {
    onSwap();
    stageEl.classList.remove(exitClass);
    // Trigger reflow so the enter animation replays cleanly
    void stageEl.offsetWidth;
    stageEl.classList.add(enterClass);

    window.setTimeout(() => {
      stageEl.classList.remove(enterClass);
      isTransitioning = false;
    }, 620);
  }, 300);
}
