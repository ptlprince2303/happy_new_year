import { renderPolaroidView } from './polaroidView.js';
import { PAGE05_DATA } from '../../data/config.js';
import { getState, setState } from '../../core/state.js';
import { playFlipChime } from '../../audio/soundEffects.js';

export function mountPage05(stageEl, { goToPage }) {
  const { section, card, nextBtn, updateCard } = renderPolaroidView();

  const cycleCard = () => {
    card.classList.add('is-flipping');
    playFlipChime();
    window.setTimeout(() => {
      const nextIdx = (getState().polaroidIndex + 1) % PAGE05_DATA.items.length;
      setState({ polaroidIndex: nextIdx });
      updateCard(nextIdx);
      card.classList.remove('is-flipping');
    }, 180);
  };

  updateCard(getState().polaroidIndex);
  card.addEventListener('click', cycleCard);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      cycleCard();
    }
  });

  nextBtn.addEventListener('click', () => goToPage(6));
  stageEl.appendChild(section);
  return null;
}
