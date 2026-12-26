import { launchConfettiBurst } from './confettiBursts.js';
import { playFinaleCelebration } from '../audio/fireworkAudio.js';

export function triggerGrandFinaleExplosion(onComplete) {
  playFinaleCelebration();

  const colors = ['#FFD700', '#F4C2C2', '#FFF3E0', '#FF6B8B', '#FFE082'];

  launchConfettiBurst({ count: 90, originX: 0.5, originY: 0.58, spread: 110, velocity: 11, hearts: true, colors });

  window.setTimeout(() => {
    launchConfettiBurst({ count: 55, originX: 0.22, originY: 0.45, spread: 95, velocity: 10, hearts: true, colors });
  }, 260);

  window.setTimeout(() => {
    launchConfettiBurst({ count: 55, originX: 0.78, originY: 0.45, spread: 95, velocity: 10, hearts: true, colors });
  }, 520);

  window.setTimeout(() => {
    launchConfettiBurst({ count: 80, originX: 0.5, originY: 0.35, spread: 110, velocity: 11, hearts: true, colors });
    if (onComplete) onComplete();
  }, 850);
}
