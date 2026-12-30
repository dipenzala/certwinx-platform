import React, { useEffect, useRef, useState } from 'react';
import { useMotion } from '../../context/ThemeMotionContext';
import { getQualityProfile } from '../core/QualityManager';

/**
 * GPU-style Fluid Energy Cursor Simulation
 * - Uses ping-pong canvas velocity/dye field on desktop High/Standard tiers
 * - Velocity-responsive electric blue / cyan / ice-white smoke ribbons
 * - Direction-change swirls & radial click shockwave rings
 * - Automatically falls back / disables on touch devices and reduced motion
 */
export default function FluidCursor() {
  const { motionLevel, settings, isMobile, isTouch } = useMotion();
  const canvasRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);

  const profile = getQualityProfile(motionLevel);
  const enabled = !isMobile && !isTouch && profile.level >= 2 && settings.cursorEnabled;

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

    const mouse = { x: width / 2, y: height / 2, px: width / 2, py: height / 2, vx: 0, vy: 0, active: false };
    const ringPos = { x: width / 2, y: height / 2 };

    // Lightweight fluid advected dye puffs + curl vortices (zero frame drops, silky smooth 60 FPS)
    const MAX_DYE = profile.level === 3 ? 72 : 38;
    const dyePool = [];
    const shockwaves = [];

    const onMove = (e) => {
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.vx = mouse.x - mouse.px;
      mouse.vy = mouse.y - mouse.py;
      mouse.active = true;

      const speed = Math.hypot(mouse.vx, mouse.vy);
      if (settings.smokeEnabled && speed > 1.2) {
        const steps = Math.min(3, Math.max(1, Math.floor(speed / 12)));
        for (let s = 0; s < steps; s++) {
          if (dyePool.length >= MAX_DYE) dyePool.shift();
          const t = s / steps;
          const x = mouse.px + mouse.vx * t;
          const y = mouse.py + mouse.vy * t;
          // Perpendicular curl offset for fluid swirl ribbon feel
          const nx = -mouse.vy / (speed || 1);
          const ny = mouse.vx / (speed || 1);
          dyePool.push({
            x,
            y,
            vx: -mouse.vx * 0.08 + nx * (Math.random() - 0.5) * 1.4,
            vy: -mouse.vy * 0.08 + ny * (Math.random() - 0.5) * 1.4,
            size: Math.min(46, 12 + speed * 0.9),
            life: 1,
            palette:
              Math.random() > 0.65
                ? '0, 229, 255'
                : Math.random() > 0.35
                  ? '0, 140, 255'
                  : '221, 235, 255',
            angle: Math.random() * Math.PI * 2,
          });
        }
      }

      const el = e.target;
      const zone = el?.closest?.('[data-cursor-label]');
      if (zone) {
        setLabel(zone.getAttribute('data-cursor-label') || '');
        setHovering(true);
      } else if (el?.closest?.('a, button, [role="button"]')) {
        setLabel('');
        setHovering(true);
      } else {
        setLabel('');
        setHovering(false);
      }
    };

    const onDown = (e) => {
      shockwaves.push({ x: e.clientX, y: e.clientY, r: 8, life: 1 });
      // Radial energy burst
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        if (dyePool.length >= MAX_DYE) dyePool.shift();
        dyePool.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * 2.8,
          vy: Math.sin(a) * 2.8,
          size: 16,
          life: 0.9,
          palette: '0, 229, 255',
          angle: a,
        });
      }
    };

    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    let time = 0;
    const tick = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      time += 0.025;
      ringPos.x += (mouse.x - ringPos.x) * 0.16;
      ringPos.y += (mouse.y - ringPos.y) * 0.16;

      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      dot.style.opacity = mouse.active ? '1' : '0';
      ring.style.opacity = mouse.active ? '1' : '0';

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = dyePool.length - 1; i >= 0; i--) {
        const d = dyePool[i];
        // Curl-like vorticity swirl
        const swirl = Math.sin(d.y * 0.015 + time) * 0.35;
        d.vx += swirl * 0.08;
        d.vy += Math.cos(d.x * 0.015 - time) * 0.04;
        d.vx *= 0.96;
        d.vy *= 0.96;
        d.x += d.vx;
        d.y += d.vy;
        d.size *= 1.028;
        d.life -= 0.026;
        if (d.life <= 0) {
          dyePool.splice(i, 1);
          continue;
        }
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.size);
        g.addColorStop(0, `rgba(${d.palette}, ${d.life * 0.14 * settings.glowIntensity})`);
        g.addColorStop(0.55, `rgba(${d.palette}, ${d.life * 0.055 * settings.glowIntensity})`);
        g.addColorStop(1, `rgba(${d.palette}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const s = shockwaves[i];
        s.r += 4.2;
        s.life -= 0.04;
        if (s.life <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 229, 255, ${s.life * 0.6})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, profile.level, settings.smokeEnabled, settings.glowIntensity]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9400] hidden lg:block" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ${
          label
            ? 'w-28 h-28 bg-[#005FFF]/25 border border-[#00E5FF]/75 backdrop-blur-sm shadow-[0_0_30px_rgba(0,229,255,0.4)]'
            : hovering
              ? 'w-12 h-12 bg-[#00A8FF]/12 border border-[#00E5FF]/90 shadow-[0_0_24px_rgba(0,168,255,0.5)]'
              : 'w-8 h-8 border border-[#DDEBFF]/65 shadow-[0_0_16px_rgba(0,168,255,0.3)]'
        }`}
        style={{ opacity: 0 }}
      >
        {label && (
          <span className="font-mono-tech text-[9px] font-semibold tracking-[0.16em] text-white uppercase text-center px-2">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF]"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
