export function mountCursorGlow(rootEl) {
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  glow.style.opacity = '0';
  rootEl.appendChild(glow);

  const onMove = (e) => {
    const pt = e.touches ? e.touches[0] : e;
    if (!pt) return;
    glow.style.opacity = '1';
    glow.style.left = `${pt.clientX}px`;
    glow.style.top = `${pt.clientY}px`;
  };

  const onLeave = () => {
    glow.style.opacity = '0';
  };

  window.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('mouseleave', onLeave);
}
