import { renderEntranceView } from './entranceView.js';
import { getState, setState } from '../../core/state.js';
import { startAmbientMusic } from '../../audio/ambientLoop.js';
import { playSparkleBurst } from '../../audio/soundEffects.js';
import { launchConfettiBurst } from '../../effects/confettiBursts.js';

export function mountPage01(stageEl, { goToPage }) {
  const { section, envelopeWrap, openBtn } = renderEntranceView();
  let isOpening = false;

  const handleOpen = () => {
    if (isOpening) return;
    isOpening = true;
    envelopeWrap.classList.add('is-opening');

    playSparkleBurst();
    if (!getState().isMusicPlaying) {
      startAmbientMusic();
      setState({ isMusicPlaying: true });
    }

    launchConfettiBurst({
      count: 95,
      originY: 0.56,
      spread: 110,
      velocity: 10,
      colors: ['#F4C2C2', '#FFD700', '#F8BBD0', '#FFF3E0', '#E8A2B8'],
    });

    window.setTimeout(() => {
      goToPage(2);
    }, 820);
  };

  openBtn.addEventListener('click', handleOpen);
  envelopeWrap.addEventListener('click', handleOpen);
  envelopeWrap.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  });

  stageEl.appendChild(section);
  return null;
}
