import { launchConfettiBurst } from './confettiBursts.js';

export function triggerCardHeartBurst(targetEl) {
  if (!targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  const originX = (rect.left + rect.width / 2) / window.innerWidth;
  const originY = (rect.top + rect.height / 2) / window.innerHeight;

  launchConfettiBurst({
    count: 22,
    originX,
    originY,
    spread: 120,
    velocity: 7.5,
    hearts: true,
    colors: ['#F4C2C2', '#FFD700', '#FF6B8B', '#FFF3E0'],
  });
}
