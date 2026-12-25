/* ============================================================
   profesion-IA · fondo animado de la portada (canvas 2D)
   ============================================================ */
'use strict';

function initLandingBg() {
  const canvas = document.getElementById('landingBg');
  const landing = document.getElementById('view-landing');
  if (!canvas || !landing || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const TAU = Math.PI * 2;
  const STATIC_T = 7.5;
  const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const finePointer = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;

  let width = 0;
  let height = 0;
  let rafId = 0;
  let running = false;
  let loopStart = performance.now();

  const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, strength: 0 };

  // Manchas de color muy suaves que respiran sobre el papel.
  const blobs = [
    { x: 0.86, y: 0.18, r: 0.54, color: '217, 255, 87', a: 0.62, ax: 0.035, ay: 0.05, sx: 0.11, sy: 0.15, px: 0.4, py: 0.8 },
    { x: 0.08, y: 0.94, r: 0.46, color: '255, 172, 128', a: 0.3, ax: 0.04, ay: 0.04, sx: 0.09, sy: 0.13, px: 2.1, py: 0.2 },
    { x: 0.2, y: 0.06, r: 0.38, color: '255, 255, 255', a: 0.55, ax: 0.03, ay: 0.045, sx: 0.07, sy: 0.1, px: 4.0, py: 2.4 },
    { x: 0.55, y: 1.0, r: 0.42, color: '190, 214, 178', a: 0.34, ax: 0.05, ay: 0.025, sx: 0.06, sy: 0.08, px: 1.2, py: 3.1 }
  ];

  function resize() {
    const rect = landing.getBoundingClientRect();
    const nextW = Math.max(1, Math.round(rect.width));
    const nextH = Math.max(1, Math.round(rect.height));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    if (nextW === width && nextH === height && nextDpr === canvas._dpr) return false;
    width = nextW;
    height = nextH;
    canvas._dpr = nextDpr;
    canvas.width = Math.round(width * nextDpr);
    canvas.height = Math.round(height * nextDpr);
    ctx.setTransform(nextDpr, 0, 0, nextDpr, 0, 0);
    return true;
  }

  function drawBlobs(t, ox, oy) {
    const unit = Math.max(width, height * 0.72);
    blobs.forEach((b) => {
      const cx = width * b.x + Math.sin(t * b.sx + b.px) * width * b.ax + ox;
      const cy = height * b.y + Math.cos(t * b.sy + b.py) * height * b.ay + oy;
      const r = unit * b.r;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, `rgba(${b.color}, ${b.a})`);
      g.addColorStop(0.55, `rgba(${b.color}, ${(b.a * 0.36).toFixed(3)})`);
      g.addColorStop(1, `rgba(${b.color}, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    });
  }

  function drawDots(t, ox, oy) {
    const small = width < 640;
    const gap = small ? 28 : 42;
    const baseR = small ? 0.85 : 1.05;
    const cols = Math.ceil(width / gap) + 2;
    const rows = Math.ceil(height / gap) + 2;
    const R = Math.min(width, height) * (small ? 0.5 : 0.42);
    const p1x = width * (0.82 + 0.08 * Math.cos(t * 0.19));
    const p1y = height * (0.28 + 0.14 * Math.sin(t * 0.23));
    const p2x = width * (0.14 + 0.09 * Math.cos(t * 0.15 + 2.2));
    const p2y = height * (0.8 + 0.1 * Math.sin(t * 0.17 + 1.1));
    const offX = (width % gap) / 2 + ox * 0.45;
    const offY = (height % gap) / 2 + oy * 0.45;
    const hasPointer = pointer.strength > 0.01;
    const grow = small ? 0.8 : 1.15;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * gap + offX;
        const y = row * gap + offY;
        const d1 = Math.max(0, 1 - Math.hypot(x - p1x, y - p1y) / R);
        const d2 = Math.max(0, 1 - Math.hypot(x - p2x, y - p2y) / R);
        let boost = d1 * d1 * 1.15 + d2 * d2 * 0.8;
        if (hasPointer) {
          const dp = Math.hypot(x - pointer.x, y - pointer.y) / 130;
          if (dp < 1) boost += (1 - dp) * (1 - dp) * 1.2 * pointer.strength;
        }
        if (boost > 1.5) boost = 1.5;
        ctx.fillStyle = `rgba(18, 20, 15, ${(0.085 + boost * 0.17).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, baseR + boost * grow, 0, TAU);
        ctx.fill();
      }
    }
  }

  function drawRings(t, ox, oy) {
    const small = width < 900;
    const shortSide = Math.min(width, height);
    const cx = width * (small ? 0.84 : 0.79) + ox * 0.6;
    const cy = height * (small ? 0.63 : 0.48) + oy * 0.6;
    const R = shortSide * (small ? 0.37 : 0.46);

    ctx.save();
    ctx.lineCap = 'round';

    // Anillo exterior
    ctx.strokeStyle = 'rgba(18, 20, 15, 0.1)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TAU);
    ctx.stroke();

    // Anillo discontinuo que gira despacio
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(t * 0.025);
    ctx.setLineDash([3, 10]);
    ctx.strokeStyle = 'rgba(18, 20, 15, 0.2)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.73, 0, TAU);
    ctx.stroke();
    ctx.restore();

    // Anillo interior
    const innerR = R * 0.47;
    ctx.strokeStyle = 'rgba(18, 20, 15, 0.08)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, TAU);
    ctx.stroke();

    // Arcos que recorren el anillo interior
    const arcStart = -Math.PI / 2 + t * 0.16;
    ctx.strokeStyle = 'rgba(217, 255, 87, 0.95)';
    ctx.lineWidth = small ? 4.5 : 6;
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, arcStart, arcStart + 0.62);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(18, 20, 15, 0.34)';
    ctx.lineWidth = small ? 3 : 4;
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, arcStart + Math.PI, arcStart + Math.PI + 0.3);
    ctx.stroke();

    // Punto lima orbitando dentro del anillo discontinuo (siempre dentro del encuadre)
    const a1 = t * 0.22 - 0.5;
    const orbitIn = Math.min(R * (small ? 0.36 : 0.56), Math.max(0, width - cx - 14));
    const dx = cx + Math.cos(a1) * orbitIn;
    const dy = cy + Math.sin(a1) * orbitIn;
    const haloR = small ? 26 : 34;
    const halo = ctx.createRadialGradient(dx, dy, 0, dx, dy, haloR);
    halo.addColorStop(0, 'rgba(217, 255, 87, 0.55)');
    halo.addColorStop(1, 'rgba(217, 255, 87, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(dx, dy, haloR, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#d9ff57';
    ctx.strokeStyle = 'rgba(18, 20, 15, 0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(dx, dy, small ? 6.5 : 8, 0, TAU);
    ctx.fill();
    ctx.stroke();

    // Segundo punto, más discreto, sobre el anillo interior
    const a2 = -t * 0.13 + 1.2;
    const orbitTwo = Math.min(R * 0.47, Math.max(0, width - cx - 8));
    ctx.fillStyle = 'rgba(18, 20, 15, 0.55)';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a2) * orbitTwo, cy + Math.sin(a2) * orbitTwo, small ? 3.2 : 4, 0, TAU);
    ctx.fill();

    // Centro
    ctx.fillStyle = 'rgba(18, 20, 15, 0.3)';
    ctx.beginPath();
    ctx.arc(cx, cy, 2.6, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function draw(t) {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);

    if (finePointer && finePointer.matches && pointer.tx > -9000) {
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      pointer.strength += (1 - pointer.strength) * 0.06;
    } else {
      pointer.strength += (0 - pointer.strength) * 0.08;
    }
    const ox = pointer.strength * ((pointer.x / Math.max(width, 1)) - 0.5) * -22;
    const oy = pointer.strength * ((pointer.y / Math.max(height, 1)) - 0.5) * -14;

    drawBlobs(t, ox, oy);
    drawDots(t, ox, oy);
    drawRings(t, ox, oy);
  }

  function frame(now) {
    if (!running) return;
    if (!landing.hidden) draw((now - loopStart) / 1000);
    rafId = window.requestAnimationFrame(frame);
  }

  function startLoop() {
    if (running) return;
    running = true;
    loopStart = performance.now();
    rafId = window.requestAnimationFrame(frame);
  }

  function stopLoop() {
    running = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function refresh() {
    if (landing.hidden) return;
    const changed = resize();
    if (!running || changed) draw(running ? (performance.now() - loopStart) / 1000 : STATIC_T);
  }

  function applyMotionPreference() {
    if (motionQuery && motionQuery.matches) {
      stopLoop();
      pointer.strength = 0;
      refresh();
      draw(STATIC_T);
    } else if (!running) {
      startLoop();
    }
  }

  landing.addEventListener('pointermove', (event) => {
    if (finePointer && !finePointer.matches) return;
    pointer.tx = event.clientX;
    pointer.ty = event.clientY;
  }, { passive: true });

  landing.addEventListener('pointerleave', () => {
    pointer.tx = -9999;
    pointer.ty = -9999;
  }, { passive: true });

  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(refresh);
    observer.observe(landing);
  }
  window.addEventListener('resize', refresh, { passive: true });
  if (motionQuery) {
    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', applyMotionPreference);
    } else if (typeof motionQuery.addListener === 'function') {
      motionQuery.addListener(applyMotionPreference);
    }
  }

  resize();
  if (motionQuery && motionQuery.matches) {
    draw(STATIC_T);
  } else {
    startLoop();
  }
}
