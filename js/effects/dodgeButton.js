const DODGE_PRESETS = [
  { x: 64, y: -38 },
  { x: -68, y: -24 },
  { x: 38, y: 26 },
];

export function attachDodgeBehavior({
  buttonEl,
  tooltipEl,
  tooltips,
  transformedLabel,
  onFinalYes,
}) {
  let dodgeCount = 0;

  const triggerDodge = (e) => {
    if (dodgeCount >= 3) {
      onFinalYes();
      return;
    }
    if (e) e.preventDefault();

    dodgeCount += 1;
    const offset = DODGE_PRESETS[(dodgeCount - 1) % DODGE_PRESETS.length];
    const message = tooltips[(dodgeCount - 1) % tooltips.length];

    buttonEl.style.transform = `translate(${offset.x}px, ${offset.y}px)`;
    tooltipEl.textContent = message;
    tooltipEl.style.display = 'block';
    tooltipEl.style.transform = `translate(calc(-50% + ${offset.x}px), ${offset.y}px)`;

    if (dodgeCount >= 3) {
      buttonEl.textContent = transformedLabel;
      buttonEl.classList.add('is-converted');
    }
  };

  buttonEl.addEventListener('mouseenter', () => {
    if (dodgeCount < 3) triggerDodge();
  });

  buttonEl.addEventListener(
    'touchstart',
    (e) => {
      if (dodgeCount < 3) triggerDodge(e);
    },
    { passive: false }
  );

  buttonEl.addEventListener('click', (e) => {
    if (dodgeCount < 3) {
      triggerDodge(e);
    } else {
      onFinalYes();
    }
  });
}
