import { renderPromisesView } from './promisesView.js';
import { getState, setState } from '../../core/state.js';
import { playToastChime } from '../../audio/soundEffects.js';
import { launchConfettiBurst } from '../../effects/confettiBursts.js';

export function mountPage08(stageEl, { goToPage }) {
  const { section, toastBtn, nextBtn, syncToastButton } = renderPromisesView(getState().toasted);

  toastBtn.addEventListener('click', () => {
    setState({ toasted: true });
    syncToastButton(true);
    playToastChime();
    launchConfettiBurst({
      count: 68,
      originY: 0.6,
      spread: 85,
      colors: ['#FFD700', '#FFF3E0', '#F4C2C2'],
    });
  });

  nextBtn.addEventListener('click', () => goToPage(9));
  stageEl.appendChild(section);
  return null;
}
