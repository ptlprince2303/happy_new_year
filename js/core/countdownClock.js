import { PROFILE } from '../data/profile.js';

export function getTimeRemaining() {
  const now = Date.now();
  const diff = Math.max(0, PROFILE.targetMidnightMs - now);

  return {
    diff,
    isMidnightReached: diff === 0,
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
    hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
    minutes: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'),
    seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
  };
}

export function startCountdownTicker(onTick) {
  onTick(getTimeRemaining());
  const id = window.setInterval(() => {
    onTick(getTimeRemaining());
  }, 1000);
  return () => window.clearInterval(id);
}
