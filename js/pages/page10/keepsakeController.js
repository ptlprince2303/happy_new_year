import { renderKeepsakeView } from './keepsakeView.js';
import { getState, resetProgressState } from '../../core/state.js';
import { triggerGrandFinaleExplosion } from '../../effects/grandFinaleExplosion.js';

export function mountPage10(stageEl, { goToPage }) {
  const { section, encoreBtn, replayBtn } = renderKeepsakeView(getState().savedWish);

  encoreBtn.addEventListener('click', () => {
    triggerGrandFinaleExplosion();
  });

  replayBtn.addEventListener('click', () => {
    resetProgressState();
    goToPage(1);
  });

  stageEl.appendChild(section);
  return null;
}
