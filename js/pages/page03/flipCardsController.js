import { renderFlipCardsView } from './flipCardsView.js';
import { PAGE03_DATA } from '../../data/config.js';
import { getState, setState } from '../../core/state.js';
import { playFlipChime } from '../../audio/soundEffects.js';
import { triggerCardHeartBurst } from '../../effects/heartBurst.js';

export function mountPage03(stageEl, { goToPage }) {
  const { section, cardEls, nextBtn, progress } = renderFlipCardsView(getState().flippedCards);

  const updateCounter = () => {
    const flipped = Object.values(getState().flippedCards).filter(Boolean).length;
    progress.textContent = `${flipped}/${PAGE03_DATA.cards.length} cards revealed`;
  };

  cardEls.forEach(({ card, cardRoot }) => {
    const handleToggle = () => {
      const current = { ...getState().flippedCards };
      const willFlipToBack = !current[card.id];
      current[card.id] = willFlipToBack;
      setState({ flippedCards: current });

      cardRoot.classList.toggle('is-flipped', willFlipToBack);
      cardRoot.setAttribute('aria-pressed', String(willFlipToBack));
      playFlipChime();
      if (willFlipToBack) {
        triggerCardHeartBurst(cardRoot);
      }
      updateCounter();
    };

    cardRoot.addEventListener('click', handleToggle);
    cardRoot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleToggle();
      }
    });
  });

  updateCounter();
  nextBtn.addEventListener('click', () => goToPage(4));
  stageEl.appendChild(section);
  return null;
}
