import { renderLetterView } from './letterView.js';
import { bindQuestionControls } from './questionControls.js';
import { PAGE09_DATA } from '../../data/config.js';
import { createTypewriter } from '../../core/typewriter.js';
import { setState } from '../../core/state.js';
import { triggerGrandFinaleExplosion } from '../../effects/grandFinaleExplosion.js';

export function mountPage09(stageEl, { goToPage }) {
  const {
    section,
    letterText,
    cursor,
    skipWrap,
    skipBtn,
    footerSection,
    yesBtn,
    dodgeBtn,
    tooltip,
  } = renderLetterView();

  let hasAccepted = false;
  const fullText = PAGE09_DATA.letterParagraphs.join('\n\n');

  const typewriter = createTypewriter(fullText, {
    onUpdate(visible, done) {
      letterText.textContent = visible;
      if (done) {
        cursor.style.display = 'none';
      }
    },
    onComplete() {
      skipWrap.style.display = 'none';
      footerSection.style.display = 'block';
    },
  });

  skipBtn.addEventListener('click', () => typewriter.skip());

  const handleAccept = () => {
    if (hasAccepted) return;
    hasAccepted = true;
    setState({ accepted: true });
    triggerGrandFinaleExplosion(() => {
      goToPage(10);
    });
  };

  bindQuestionControls({ yesBtn, dodgeBtn, tooltip, onAccept: handleAccept });

  stageEl.appendChild(section);
  return () => {
    typewriter.destroy();
  };
}
