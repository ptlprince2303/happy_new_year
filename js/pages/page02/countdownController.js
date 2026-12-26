import { renderCountdownView } from './countdownView.js';
import { startCountdownTicker } from '../../core/countdownClock.js';
import { getState, setState, subscribeState } from '../../core/state.js';

export function mountPage02(stageEl, { goToPage }) {
  const { section, nextBtn, updateDisplay } = renderCountdownView();
  let latestTime = null;

  const stopTicker = startCountdownTicker((time) => {
    latestTime = time;
    if (time.isMidnightReached && !getState().realMidnightReached) {
      setState({ realMidnightReached: true });
    }
    updateDisplay(time, getState().previewMidnight);
  });

  const unsubscribe = subscribeState((state) => {
    if (latestTime) {
      updateDisplay(latestTime, state.previewMidnight);
    }
  });

  nextBtn.addEventListener('click', () => goToPage(3));
  stageEl.appendChild(section);

  return () => {
    stopTicker();
    unsubscribe();
  };
}
