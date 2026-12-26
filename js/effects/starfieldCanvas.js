let gradientEl = null;

export function updateStarfieldMode(isMidnight) {
  if (!gradientEl) return;
  gradientEl.classList.toggle('is-midnight', Boolean(isMidnight));
}

export function mountStarfieldCanvas(rootEl) {
  const wrapper = document.createElement('div');
  wrapper.className = 'starfield-backdrop';

  gradientEl = document.createElement('div');
  gradientEl.className = 'starfield-gradient';

  const rose = document.createElement('div');
  rose.className = 'nebula-rose';

  const gold = document.createElement('div');
  gold.className = 'nebula-gold';

  const canvas = document.createElement('canvas');
  canvas.className = 'starfield-canvas';

  wrapper.append(gradientEl, rose, gold, canvas);
  rootEl.appendChild(wrapper);

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  const stars = [];
  const fireflies = [];
  const shootingStars = [];
  const STAR_COLORS = ['#FFFFFF', '#FFF4E0', '#F4C2C2', '#FFD700', '#DCE8FF'];

  const initParticles = () => {
    stars.length = 0;
    fireflies.length = 0;

    const starCount = Math.min(180, Math.floor((width * height) / 7500));
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + 0.4,
        alpha: Math.random() * 0.7 + 0.2,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        phase: Math.random() * Math.PI * 2,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      });
    }

    const fireflyCount = Math.min(26, Math.max(12, Math.floor(width / 55)));
    for (let i = 0; i < fireflyCount; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3.5 + 2,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(Math.random() * 0.35 + 0.15),
        phase: Math.random() * Math.PI * 2,
        isHeart: i % 4 === 0,
        hue: i % 2 === 0 ? '244, 194, 194' : '255, 215, 0',
      });
    }
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initParticles();
  };

  const drawTinyHeart = (x, y, size, color, alpha) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 10, size / 10);
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.bezierCurveTo(0, -1, -6, -3, -6, 1.5);
    ctx.bezierCurveTo(-6, 5.5, 0, 8.5, 0, 10);
    ctx.bezierCurveTo(0, 8.5, 6, 5.5, 6, 1.5);
    ctx.bezierCurveTo(6, -3, 0, -1, 0, 3);
    ctx.closePath();
    ctx.fillStyle = `rgba(${color}, ${alpha})`;
    ctx.shadowBlur = 12;
    ctx.shadowColor = `rgba(${color}, ${alpha})`;
    ctx.fill();
    ctx.restore();
  };

  let tick = 0;
  const render = () => {
    tick += 1;
    ctx.clearRect(0, 0, width, height);
    const midnight = gradientEl.classList.contains('is-midnight');

    for (const s of stars) {
      const twinkle = 0.45 + 0.55 * Math.sin(tick * s.twinkleSpeed + s.phase);
      const alpha = s.alpha * twinkle * (midnight ? 1.15 : 1);
      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (Math.random() < (midnight ? 0.015 : 0.006)) {
      shootingStars.push({
        x: Math.random() * width * 0.8 + width * 0.1,
        y: Math.random() * height * 0.35,
        len: Math.random() * 70 + 55,
        speed: Math.random() * 7 + 8,
        alpha: 1,
      });
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.speed;
      st.y += st.speed * 0.42;
      st.alpha -= 0.022;
      if (st.alpha <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }

      const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.len, st.y - st.len * 0.42);
      grad.addColorStop(0, `rgba(255, 215, 0, ${st.alpha})`);
      grad.addColorStop(0.5, `rgba(244, 194, 194, ${st.alpha * 0.5})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.len, st.y - st.len * 0.42);
      ctx.stroke();
    }

    for (const f of fireflies) {
      f.x += f.vx + Math.sin(tick * 0.015 + f.phase) * 0.25;
      f.y += f.vy;
      if (f.y < -20) {
        f.y = height + 20;
        f.x = Math.random() * width;
      }
      if (f.x < -20) f.x = width + 20;
      if (f.x > width + 20) f.x = -20;

      const glow = 0.28 + 0.42 * (0.5 + 0.5 * Math.sin(tick * 0.03 + f.phase));
      if (f.isHeart) {
        drawTinyHeart(f.x, f.y, f.size * 1.4, f.hue, glow);
      } else {
        const radGrad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.size * 3.5);
        radGrad.addColorStop(0, `rgba(${f.hue}, ${glow})`);
        radGrad.addColorStop(1, `rgba(${f.hue}, 0)`);
        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(render);
  };

  resize();
  render();
  window.addEventListener('resize', resize);
}
