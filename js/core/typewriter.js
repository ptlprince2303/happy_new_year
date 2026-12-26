export function createTypewriter(text, { onUpdate, onComplete }) {
  let index = 0;
  let timerId = null;
  let finished = false;

  const step = () => {
    if (finished) return;
    if (index >= text.length) {
      finished = true;
      onUpdate(text, true);
      onComplete();
      return;
    }

    const ch = text[index];
    index += 1;
    onUpdate(text.slice(0, index), false);

    const delay = ch === '\n' ? 220 : ch === '.' || ch === '—' ? 115 : 22;
    timerId = window.setTimeout(step, delay);
  };

  step();

  return {
    skip() {
      if (finished) return;
      finished = true;
      if (timerId) clearTimeout(timerId);
      onUpdate(text, true);
      onComplete();
    },
    destroy() {
      finished = true;
      if (timerId) clearTimeout(timerId);
    },
  };
}
