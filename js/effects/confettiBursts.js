let canvas = null;
let ctx = null;
let particles = [];
let animating = false;

const DEFAULT_COLORS = ['#F4C2C2', '#FFD700', '#FFF3E0', '#FF6B8B', '#F8BBD0'];

function ensureOverlayCanvas() {
  if (canvas) return;
  canvas = document.createElement('canvas');
  canvas.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60;';
  document.body.appendChild(canvas);
  ctx = canvas.getContext('2d');

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize);
}

function drawHeart(x, y, size, color, alpha, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(size / 10, size / 10);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 3);
  ctx.bezierCurveTo(0, -1, -6, -3, -6, 1.5);
  ctx.bezierCurveTo(-6, 5.5, 0, 8.5, 0, 10);
  ctx.bezierCurveTo(0, 8.5, 6, 5.5, 6, 1.5);
  ctx.bezierCurveTo(6, -3, 0, -1, 0, 3);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function loop() {
  if (!ctx) return;
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.98;
    p.vy = p.vy * 0.98 + 0.14;
    p.rotation += p.spin;
    p.alpha -= p.decay;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }

    if (p.isHeart) {
      drawHeart(p.x, p.y, p.size * 1.45, p.color, p.alpha, p.rotation);
    } else {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }
  }

  if (particles.length > 0) {
    requestAnimationFrame(loop);
  } else {
    animating = false;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

export function launchConfettiBurst({
  count = 65,
  originX = 0.5,
  originY = 0.55,
  spread = 90,
  velocity = 9,
  hearts = false,
  colors = DEFAULT_COLORS,
} = {}) {
  ensureOverlayCanvas();
  const sx = window.innerWidth * originX;
  const sy = window.innerHeight * originY;
  const radSpread = (spread * Math.PI) / 180;

  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * radSpread * 1.6;
    const speed = velocity * (0.4 + Math.random() * 0.85);
    particles.push({
      x: sx,
      y: sy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: 0.011 + Math.random() * 0.008,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.18,
      isHeart: hearts && i % 2 === 0,
    });
  }

  if (!animating) {
    animating = true;
    requestAnimationFrame(loop);
  }
}
