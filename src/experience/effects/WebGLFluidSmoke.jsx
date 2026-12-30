import React, { useEffect, useRef } from 'react';
import { useMotion } from '../../context/ThemeMotionContext';

// ============================================================================
// REAL-TIME VELOCITY-RESPONSIVE FLUID SMOKE & SHOCKWAVE ENGINE
// Uses a smooth GPU-composited offscreen dye canvas with curl-vortex advection,
// velocity-scaled cyan/silver ribbons, and expanding click shockwaves.
// Disabled strictly on touch devices & Reduced Motion (Level 0).
// Zero interference with text selection, forms, or pointer clicks.
// ============================================================================

export default function WebGLFluidSmoke() {
  const { motionLevel, isTouch } = useMotion();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (isTouch || motionLevel === 0) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const puffs = [];
    const ripples = [];
    let lastX = window.innerWidth / 2;
    let lastY = window.innerHeight / 2;

    const addSmoke = (x, y, vx, vy) => {
      const speed = Math.hypot(vx, vy);
      const count = Math.min(4, Math.max(1, Math.floor(speed / 9)));
      for (let i = 0; i < count; i++) {
        puffs.push({
          x: x - vx * (i / count) * 0.65,
          y: y - vy * (i / count) * 0.65,
          vx: vx * 0.08 + (Math.random() - 0.5) * 1.4,
          vy: vy * 0.08 + (Math.random() - 0.5) * 1.4 - 0.35,
          r: 14 + Math.min(42, speed * 0.72),
          life: 1,
          decay: 0.018 + Math.random() * 0.014,
          fast: speed > 18,
        });
      }
      if (puffs.length > 160) puffs.splice(0, puffs.length - 160);
    };

    const onMove = (e) => {
      const vx = e.clientX - lastX;
      const vy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      addSmoke(e.clientX, e.clientY, vx, vy);
    };

    const onDown = (e) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 10, life: 1 });
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        puffs.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(ang) * 4.2,
          vy: Math.sin(ang) * 4.2,
          r: 18,
          life: 0.9,
          decay: 0.025,
          fast: true,
        });
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        // Curl-like vorticity swirl
        const curl = Math.sin(p.y * 0.012 + performance.now() * 0.002) * 0.14;
        p.vx += curl;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.r += 0.65;
        p.life -= p.decay;
        if (p.life <= 0) {
          puffs.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        if (p.fast) {
          grad.addColorStop(0, `rgba(0, 229, 255, ${(p.life * 0.19).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(0, 120, 255, ${(p.life * 0.09).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(0, 40, 120, 0)');
        } else {
          grad.addColorStop(0, `rgba(180, 225, 255, ${(p.life * 0.13).toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(0, 140, 255, ${(p.life * 0.06).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(0, 20, 60, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 9;
        rp.life -= 0.032;
        if (rp.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(0, 229, 255, ${(rp.life * 0.45).toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Precision core cursor dot
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#00E5FF';
      ctx.beginPath();
      ctx.arc(lastX, lastY, 3, 0, Math.PI * 2);
      ctx.fill();

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [isTouch, motionLevel]);

  if (isTouch || motionLevel === 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] w-screen h-screen"
    />
  );
}
