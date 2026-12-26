export function createLanternRenderer(fireworkEngine) {
  const lanterns = [];

  function release(wish) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    lanterns.push({
      x: width * (0.35 + Math.random() * 0.3),
      y: height * 0.72,
      vy: 1.25 + Math.random() * 0.35,
      scale: width < 640 ? 0.95 : 1.12,
      alpha: 1,
      phase: Math.random() * Math.PI * 2,
      wish,
    });
  }

  function drawLantern(ctx, lantern, tick) {
    const swayX = Math.sin(tick * 0.02 + lantern.phase) * 14;
    const lx = lantern.x + swayX;
    const ly = lantern.y;

    ctx.save();
    ctx.translate(lx, ly);
    ctx.scale(lantern.scale, lantern.scale);

    const halo = ctx.createRadialGradient(0, 0, 6, 0, 0, 84);
    halo.addColorStop(0, `rgba(255, 200, 95, ${0.42 * lantern.alpha})`);
    halo.addColorStop(0.5, `rgba(244, 162, 130, ${0.18 * lantern.alpha})`);
    halo.addColorStop(1, 'rgba(255, 180, 70, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, 84, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = lantern.alpha;
    const bodyGrad = ctx.createLinearGradient(0, -48, 0, 36);
    bodyGrad.addColorStop(0, '#FF9E6D');
    bodyGrad.addColorStop(0.45, '#FFC875');
    bodyGrad.addColorStop(1, '#FFF3B0');

    ctx.beginPath();
    ctx.moveTo(-28, -36);
    ctx.quadraticCurveTo(0, -52, 28, -36);
    ctx.lineTo(35, 22);
    ctx.quadraticCurveTo(0, 34, -35, 22);
    ctx.closePath();
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 235, 180, 0.8)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(180, 85, 45, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-12, -43);
    ctx.quadraticCurveTo(-16, -6, -15, 27);
    ctx.moveTo(12, -43);
    ctx.quadraticCurveTo(16, -6, 15, 27);
    ctx.stroke();

    if (lantern.wish) {
      const cleanWish = lantern.wish.length > 44 ? `${lantern.wish.slice(0, 42)}…` : lantern.wish;
      const words = cleanWish.split(' ');
      const lines = [];
      let current = '';
      for (const w of words) {
        const candidate = current ? `${current} ${w}` : w;
        if (candidate.length <= 13) {
          current = candidate;
        } else {
          if (current) lines.push(current);
          current = w;
        }
      }
      if (current) lines.push(current);

      const displayLines = lines.slice(0, 3);
      ctx.save();
      ctx.font = '600 8.5px "Poppins", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = `rgba(115, 38, 18, ${0.9 * lantern.alpha})`;
      ctx.shadowColor = `rgba(255, 245, 210, ${0.9 * lantern.alpha})`;
      ctx.shadowBlur = 5;
      const lineHeight = 10;
      const startY = -10 - ((displayLines.length - 1) * lineHeight) / 2;
      displayLines.forEach((line, idx) => {
        ctx.fillText(line, 0, startY + idx * lineHeight);
      });
      ctx.restore();
    }

    ctx.strokeStyle = '#7c2d12';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 26, 15, 4, 0, 0, Math.PI * 2);
    ctx.stroke();

    const flicker = 0.85 + Math.sin(tick * 0.25 + lantern.phase) * 0.2;
    const flameGrad = ctx.createRadialGradient(0, 20, 1, 0, 18, 12 * flicker);
    flameGrad.addColorStop(0, '#FFFFFF');
    flameGrad.addColorStop(0.45, '#FFD700');
    flameGrad.addColorStop(1, 'rgba(255, 120, 40, 0)');
    ctx.fillStyle = flameGrad;
    ctx.beginPath();
    ctx.arc(0, 19, 12 * flicker, 0, Math.PI * 2);
    ctx.fill();

    if (lantern.wish) {
      ctx.font = '500 11.5px "Poppins", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = `rgba(255, 243, 224, ${0.88 * lantern.alpha})`;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = 8;
      const text = lantern.wish.length > 40 ? `${lantern.wish.slice(0, 38)}…` : lantern.wish;
      ctx.fillText(`“${text}”`, 0, 48);
    }

    ctx.restore();
  }

  function updateAndDraw(ctx, tick, height) {
    for (let i = lanterns.length - 1; i >= 0; i--) {
      const l = lanterns[i];
      l.y -= l.vy;
      l.scale = Math.max(0.42, l.scale - 0.00075);

      if (l.y < height * 0.14) {
        l.alpha -= 0.007;
      }

      if (Math.random() < 0.22 && fireworkEngine) {
        fireworkEngine.addSpark({
          x: l.x + Math.sin(tick * 0.02 + l.phase) * 14 + (Math.random() - 0.5) * 6,
          y: l.y + 18 * l.scale,
          vx: (Math.random() - 0.5) * 0.4,
          vy: Math.random() * 0.6 + 0.2,
          alpha: 0.75,
          decay: 0.025,
          size: 1.4,
          color: '#FFD700',
          twinkle: false,
        });
      }

      drawLantern(ctx, l, tick);

      if (l.alpha <= 0 || l.y < -80) {
        lanterns.splice(i, 1);
      }
    }
  }

  return { release, updateAndDraw };
}
