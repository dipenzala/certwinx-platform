import React, { useEffect, useRef, useState } from 'react';
import { useMotion } from '../../context/ThemeMotionContext';

/**
 * Ultra-Premium Desktop Liquid Energy Cursor
 * Layers: precision dot, smooth ring, electric blue glow,
 * velocity-responsive smoke/particle pool, contextual label pills,
 * click energy ripple.
 * Disabled on touch devices, narrow screens, and reduced-motion mode.
 */
export default function CustomCursor() {
  const { motionLevel, settings, isMobile, isTouch } = useMotion();
  const canvasRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);

  const enabled = !isMobile && !isTouch && motionLevel >= 2 && settings.cursorEnabled;

  useEffect(() => {
    if (!enabled) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!canvas || !ctx || !ring || !dot) return undefined;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const mouse = { x: width / 2, y: height / 2, vx: 0, vy: 0, active: false };
    const ringPos = { x: width / 2, y: height / 2 };
    const particles = [];
    const ripples = [];
    const MAX_PARTICLES = motionLevel === 3 ? 44 : 24;

    const onMove = (e) => {
      const dx = e.clientX - mouse.x;
      const dy = e.clientY - mouse.y;
      mouse.vx = dx;
      mouse.vy = dy;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      const speed = Math.hypot(dx, dy);
      if (settings.smokeEnabled && speed > 1.5 && particles.length < MAX_PARTICLES) {
        const spawnCount = speed > 14 ? 2 : 1;
        for (let i = 0; i < spawnCount; i++) {
          particles.push({
            x: mouse.x + (Math.random() - 0.5) * 4,
            y: mouse.y + (Math.random() - 0.5) * 4,
            vx: -dx * 0.08 + (Math.random() - 0.5) * 0.7,
            vy: -dy * 0.08 + (Math.random() - 0.5) * 0.7,
            life: 1,
            size: Math.min(20, 4 + speed * 0.45),
            hue: Math.random() > 0.45 ? '0, 140, 255' : '0, 229, 255',
          });
        }
      }

      const target = e.target;
      const cursorZone = target?.closest?.('[data-cursor-label]');
      if (cursorZone) {
        setLabel(cursorZone.getAttribute('data-cursor-label') || '');
        setHovering(true);
      } else if (target?.closest?.('a, button, [role="button"]')) {
        setLabel('');
        setHovering(true);
      } else {
        setLabel('');
        setHovering(false);
      }
    };

    const onDown = (e) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 6, life: 1 });
    };

    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    const animate = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.18;
      ringPos.y += (mouse.y - ringPos.y) * 0.18;

      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      dot.style.opacity = mouse.active ? '1' : '0';
      ring.style.opacity = mouse.active ? '1' : '0';

      ctx.clearRect(0, 0, width, height);

      // Velocity-responsive fluid smoke & light particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.size *= 1.03;
        pt.life -= 0.035;
        if (pt.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.size);
        grad.addColorStop(0, `rgba(${pt.hue}, ${pt.life * 0.22 * settings.glowIntensity})`);
        grad.addColorStop(1, `rgba(${pt.hue}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.2;
        rp.life -= 0.045;
        if (rp.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 229, 255, ${rp.life * 0.55})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, motionLevel, settings.smokeEnabled, settings.glowIntensity]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9400] hidden lg:block" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full transition-[width,height,background-color,border-color] duration-200 flex items-center justify-center ${
          label
            ? 'w-28 h-28 bg-[#008CFF]/20 border border-[#00E5FF]/60 backdrop-blur-sm'
            : hovering
              ? 'w-12 h-12 bg-[#008CFF]/10 border border-[#00E5FF]/80 shadow-[0_0_24px_rgba(0,140,255,0.45)]'
              : 'w-8 h-8 border border-[#64D8FF]/70 shadow-[0_0_16px_rgba(0,140,255,0.35)]'
        }`}
        style={{ opacity: 0 }}
      >
        {label && (
          <span className="font-mono-tech text-[9px] font-semibold tracking-[0.16em] text-ice uppercase text-center px-2">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
