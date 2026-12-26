import { attachDodgeBehavior } from '../../effects/dodgeButton.js';
import { PAGE09_DATA } from '../../data/config.js';

export function bindQuestionControls({ yesBtn, dodgeBtn, tooltip, onAccept }) {
  yesBtn.addEventListener('click', onAccept);

  attachDodgeBehavior({
    buttonEl: dodgeBtn,
    tooltipEl: tooltip,
    tooltips: PAGE09_DATA.noTooltips,
    transformedLabel: PAGE09_DATA.noButtonTransformed,
    onFinalYes: onAccept,
  });
}
