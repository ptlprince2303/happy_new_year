import { renderConstellationView } from './constellationView.js';
import { getState, setState } from '../../core/state.js';
import { playFlipChime } from '../../audio/soundEffects.js';
import { playTone } from '../../audio/synthVoice.js';

export function mountPage04(stageEl, { goToPage }) {
  const { section, starButtons, nextBtn, syncUI } = renderConstellationView();

  starButtons.forEach(({ star, btn }) => {
    btn.addEventListener('click', () => {
      const state = getState();
      const lit = state.litStarIds.includes(star.id)
        ? state.litStarIds
        : [...state.litStarIds, star.id];

      if (lit.length > state.litStarIds.length) {
        playFlipChime();
      } else {
        playTone(783.99, 0.7, 0.06);
      }

      setState({ litStarIds: lit, activeStarId: star.id });
      syncUI({ litStarIds: lit, activeStarId: star.id });
    });
  });

  syncUI(getState());
  nextBtn.addEventListener('click', () => goToPage(5));
  stageEl.appendChild(section);
  return null;
}
