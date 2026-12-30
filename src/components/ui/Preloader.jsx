import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useMotion } from '../../context/ThemeMotionContext';

/**
 * "THE BIRTH OF INTELLIGENCE" — Signature Cinematic Opening
 * - Plays once per session, 2.8s total target duration
 * - Stage 1–3: Electric particles converge to form hand + bar silhouettes
 * - Stage 4–6: Ascending metallic bars & glowing growth arrow draw in
 * - Stage 7–9: Original CertWinX logo resolves sharply -> light portal exit
 * - Always skippable, respects prefers-reduced-motion, lightweight on mobile
 */
export default function Preloader({ onComplete }) {
  const { motionLevel, settings } = useMotion();
  const canvasRef = useRef(null);
  const [stageLabel, setStageLabel] = useState('INITIALIZING INTELLIGENCE');
  const [progress, setProgress] = useState(0);
  const [logoVisible, setLogoVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      window.sessionStorage.setItem('cwx_intro_seen', '1');
    } catch {}
    setExiting(true);
    setTimeout(() => onComplete?.(), 420);
  };

  useEffect(() => {
    const alreadySeen =
      typeof window !== 'undefined' && window.sessionStorage.getItem('cwx_intro_seen') === '1';

    if (alreadySeen || motionLevel === 0 || !settings.preloaderEnabled) {
      doneRef.current = true;
      onComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const isLight = motionLevel === 1;
    const duration = isLight ? 2100 : 3000;
    const count = isLight ? 60 : 180;

    let width = 0;
    let height = 0;
    const resize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Build target silhouette points (hand curve + 4 ascending bars + arrow)
    const cx = width / 2;
    const cy = height / 2 - 16;
    const scale = Math.min(width, height) * 0.00078;
    const targets = [];

    // Curved supporting hand
    for (let i = 0; i < 40; i++) {
      const t = i / 39;
      const x = cx + (t - 0.5) * 300 * scale;
      const y = cy + (Math.sin(t * Math.PI) * 58 + (1 - t) * 18) * scale;
      targets.push({ x, y, color: '#64D8FF' });
    }
    // 4 ascending bars
    const barHeights = [60, 100, 145, 115];
    barHeights.forEach((h, bIdx) => {
      const bx = cx + (bIdx - 1.5) * 44 * scale;
      for (let j = 0; j < 18; j++) {
        const y = cy + 16 * scale - (j / 17) * h * scale;
        targets.push({ x: bx, y, color: bIdx % 2 === 0 ? '#008CFF' : '#CBD5E1' });
      }
    });
    // Upward growth arrow
    for (let i = 0; i < 36; i++) {
      const t = i / 35;
      const x = cx + (-110 + t * 235) * scale;
      const y = cy + (26 - t * t * 185) * scale;
      targets.push({ x, y, color: '#00E5FF' });
    }

    const particles = Array.from({ length: count }, (_, i) => {
      const tgt = targets[i % targets.length];
      const angle = Math.random() * Math.PI * 2;
      const dist = 260 + Math.random() * Math.max(width, height) * 0.45;
      return {
        sx: cx + Math.cos(angle) * dist,
        sy: cy + Math.sin(angle) * dist,
        tx: tgt.x,
        ty: tgt.y,
        r: 1 + Math.random() * 1.9,
        color: tgt.color,
        delay: Math.random() * 0.25,
      };
    });

    const start = performance.now();
    let rafId = 0;

    const tick = (now) => {
      if (doneRef.current) return;
      const elapsed = now - start;
      const p = Math.min(1, elapsed / duration);
      setProgress(Math.round(p * 100));

      if (p < 0.35) setStageLabel('ASSEMBLING INTELLIGENCE');
      else if (p < 0.65) {
        setStageLabel('FORMING GROWTH ARCHITECTURE');
      } else {
        setStageLabel('CERTWINX READY');
        setLogoVisible(true);
      }

      if (ctx) {
        ctx.fillStyle = 'rgba(3, 7, 18, 0.34)';
        ctx.fillRect(0, 0, width, height);

        // Ambient radial core glow
        const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 240 * Math.max(0.7, scale));
        grad.addColorStop(0, `rgba(0, 140, 255, ${0.18 + p * 0.16})`);
        grad.addColorStop(0.55, 'rgba(23, 75, 255, 0.06)');
        grad.addColorStop(1, 'rgba(3, 7, 18, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        for (const pt of particles) {
          const local = Math.max(0, Math.min(1, (p - pt.delay) / 0.55));
          const ease = 1 - Math.pow(1 - local, 3);
          const x = pt.sx + (pt.tx - pt.sx) * ease;
          const y = pt.sy + (pt.ty - pt.sy) * ease;
          ctx.beginPath();
          ctx.arc(x, y, pt.r, 0, Math.PI * 2);
          ctx.fillStyle = pt.color;
          ctx.globalAlpha = logoVisible ? 0.35 : 0.9;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(finish, 260);
      }
    };

    rafId = requestAnimationFrame(tick);
    const hardCap = setTimeout(finish, duration + 900);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(hardCap);
      window.removeEventListener('resize', resize);
    };
  }, [motionLevel, settings.preloaderEnabled]);

  return (
    <div
      className={`fixed inset-0 z-[9990] bg-[#030712] flex flex-col items-center justify-center transition-all duration-500 ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      aria-label="CertWinX cinematic introduction"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Resolving Official Original Logo */}
      <div
        className={`relative z-10 flex flex-col items-center gap-5 transition-all duration-500 ${
          logoVisible ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-90 blur-sm'
        }`}
      >
        <div className="relative">
          <div className="absolute -inset-6 rounded-full bg-[#008CFF]/20 blur-2xl" />
          <img
            src="/certwinx-logo-512.webp"
            onError={(e) => {
              e.currentTarget.src = '/certwinx-logo.png';
            }}
            alt="CertWinX Private Limited"
            className="relative h-20 sm:h-28 w-auto object-contain drop-shadow-[0_0_28px_rgba(0,229,255,0.45)]"
          />
        </div>
        <p className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-cyanx-soft/90 text-center px-4">
          Your Vision · Our Intelligence · Infinite Possibilities
        </p>
      </div>

      {/* Bottom Progress & Skip */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex flex-col items-center gap-3 px-6">
        <div className="w-56 max-w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#00E5FF] via-[#008CFF] to-[#174BFF] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center gap-4 text-[10px] font-mono-tech tracking-[0.2em] uppercase text-slatex">
          <span>{stageLabel}</span>
          <span className="text-cyanx">{String(progress).padStart(3, '0')}%</span>
        </div>
        <button
          onClick={finish}
          className="mt-1 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-[11px] font-medium text-silver hover:text-ice transition-colors"
        >
          <span>Skip Intro</span>
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}
