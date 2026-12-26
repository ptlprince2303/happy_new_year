import { renderJarView } from './jarView.js';
import { getState, setState } from '../../core/state.js';
import { playSparkleBurst } from '../../audio/soundEffects.js';
import { launchConfettiBurst } from '../../effects/confettiBursts.js';

export function mountPage06(stageEl, { goToPage }) {
  const { section, vessel, drawBtn, nextBtn, syncJar } = renderJarView();

  const handleDraw = () => {
    const nextCount = getState().jarDrawCount + 1;
    setState({ jarDrawCount: nextCount });
    syncJar(nextCount);
    playSparkleBurst();
    launchConfettiBurst({
      count: 24,
      originY: 0.55,
      spread: 75,
      colors: ['#F4C2C2', '#FFD700', '#FFF3E0'],
    });
  };

  syncJar(getState().jarDrawCount);
  drawBtn.addEventListener('click', handleDraw);
  vessel.addEventListener('click', handleDraw);
  vessel.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleDraw();
    }
  });

  nextBtn.addEventListener('click', () => goToPage(7));
  stageEl.appendChild(section);
  return null;
}
