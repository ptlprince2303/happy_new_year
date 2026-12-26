import { playFireworkPop } from '../audio/fireworkAudio.js';

const PALETTES = [
  ['#FFD700', '#FFF3B0', '#FFB703'],
  ['#F4C2C2', '#FF8FA3', '#FFF0F3'],
  ['#FDE68A', '#F9A8D4', '#C4B5FD'],
  ['#FFD166', '#9BF6FF', '#FFFFFF'],
];

export function createFireworkEngine() {
  const rockets = [];
  const sparks = [];

  function spawnBurst(x, y, palette) {
    const count = 64;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
      const speed = Math.random() * 4.5 + 1.6;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.014 + 0.011,
        size: Math.random() * 2.2 + 1.1,
        color: palette[Math.floor(Math.random() * palette.length)],
        twinkle: Math.random() > 0.45,
      });
    }
  }

  function addSpark(spark) {
    sparks.push(spark);
  }

  function launch(targetX, targetY, playAudio = true) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const x = targetX ?? width * (0.18 + Math.random() * 0.64);
    const y = targetY ?? height * (0.14 + Math.random() * 0.34);
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];

    rockets.push({
      x: x + (Math.random() - 0.5) * 60,
      y: height * 0.92,
      targetX: x,
      targetY: y,
      vy: -(height * 0.018 + 5),
      color: palette[0],
      palette,
      trail: [],
    });

    if (playAudio) {
      playFireworkPop(0.32);
    }
  }

  function updateAndDraw(ctx) {
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.x += (r.targetX - r.x) * 0.05;
      r.y += r.vy;
      r.vy *= 0.985;
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 10) r.trail.shift();

      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        ctx.fillStyle = r.color;
        ctx.globalAlpha = (t / r.trail.length) * 0.7;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (r.y <= r.targetY || r.vy > -1.2) {
        spawnBurst(r.x, r.y, r.palette);
        rockets.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.975;
      s.vy = s.vy * 0.975 + 0.045;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      const twinkleAlpha = s.twinkle && Math.random() > 0.65 ? s.alpha * 0.4 : s.alpha;
      ctx.save();
      ctx.globalAlpha = Math.max(0, twinkleAlpha);
      ctx.fillStyle = s.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  return { launch, addSpark, updateAndDraw };
}
