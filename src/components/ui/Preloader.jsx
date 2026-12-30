import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useMotion } from '../../context/ThemeMotionContext';

/**
 * "THE GENESIS PROTOCOL" — Synchronized 4.0s Real-Time Introduction
 * 0.00–0.45s: Absolute darkness with faint atmospheric particles
 * 0.45–1.10s: Blue energy pulse gravitational field
 * 1.10–1.85s: Particles assemble original CertWinX hand/bar/arrow silhouette
 * 1.85–2.50s: Chrome graph bars emerge
 * 2.50–3.10s: Growth arrow completes orbital arc
 * 3.10–3.70s: Controlled shockwave reveals main environment
 * 3.70–4.00s: Wordmark resolves crisply & exits smoothly
 */
export default function Preloader({ onComplete }) {
  const { motionLevel, settings } = useMotion();
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState('01 // DARK FIELD');
  const [progress, setProgress] = useState(0);
  const [showLogo, setShowLogo] = useState(false);
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      window.sessionStorage.setItem('cwx_genesis_seen', '1');
    } catch {}
    setExiting(true);
    setTimeout(() => onComplete?.(), 420);
  };

  useEffect(() => {
    const seen =
      typeof window !== 'undefined' && window.sessionStorage.getItem('cwx_genesis_seen') === '1';
    if (seen || motionLevel === 0 || !settings.preloaderEnabled) {
      doneRef.current = true;
      onComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const isLight = motionLevel === 1;
    const totalMs = isLight ? 2200 : 3900;
    const count = isLight ? 70 : 220;

    let w = 0;
    let h = 0;
    const resize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cx = w / 2;
    const cy = h / 2 - 20;
    const sc = Math.min(w, h) * 0.0008;
    const targets = [];
    for (let i = 0; i < 44; i++) {
      const t = i / 43;
      targets.push({ x: cx + (t - 0.5) * 300 * sc, y: cy + (Math.sin(t * Math.PI) * 58 + (1 - t) * 18) * sc, c: '#64D8FF' });
    }
    [60, 102, 148, 118].forEach((bh, bi) => {
      const bx = cx + (bi - 1.5) * 44 * sc;
      for (let j = 0; j < 20; j++) {
        targets.push({ x: bx, y: cy + 16 * sc - (j / 19) * bh * sc, c: bi % 2 === 0 ? '#00A8FF' : '#DDEBFF' });
      }
    });
    for (let i = 0; i < 36; i++) {
      const t = i / 35;
      targets.push({ x: cx + (-112 + t * 240) * sc, y: cy + (26 - t * t * 188) * sc, c: '#00E5FF' });
    }

    const particles = Array.from({ length: count }, (_, i) => {
      const tgt = targets[i % targets.length];
      const ang = Math.random() * Math.PI * 2;
      const d = 240 + Math.random() * Math.max(w, h) * 0.48;
      return { sx: cx + Math.cos(ang) * d, sy: cy + Math.sin(ang) * d, tx: tgt.x, ty: tgt.y, r: 1 + Math.random() * 1.9, c: tgt.c };
    });

    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      if (doneRef.current) return;
      const elapsed = now - start;
      const p = Math.min(1, elapsed / totalMs);
      setProgress(Math.round(p * 100));

      if (p < 0.12) setPhase('01 // DARK FIELD');
      else if (p < 0.28) setPhase('02 // GRAVITY PULSE');
      else if (p < 0.5) setPhase('03 // LOGO ASSEMBLY');
      else if (p < 0.72) setPhase('04 // CHROME ARCHITECTURE');
      else if (p < 0.88) {
        setPhase('05 // SHOCKWAVE PORTAL');
        setShowLogo(true);
      } else {
        setPhase('06 // WINX AWAKENING');
        setShowLogo(true);
      }

      if (ctx) {
        ctx.fillStyle = 'rgba(2, 3, 5, 0.35)';
        ctx.fillRect(0, 0, w, h);

        // Energy pulse & shockwave ring
        if (p > 0.11 && p < 0.92) {
          const ringR = (p > 0.75 ? (p - 0.75) * 4.5 : (p - 0.11) * 0.8) * Math.max(w, h) * 0.45;
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(0, 229, 255, ${Math.max(0, 0.55 - p * 0.45)})`;
          ctx.lineWidth = p > 0.75 ? 3 : 1.5;
          ctx.stroke();
        }

        const assemble = Math.max(0, Math.min(1, (p - 0.18) / 0.5));
        const ease = 1 - Math.pow(1 - assemble, 3);
        for (const pt of particles) {
          const x = pt.sx + (pt.tx - pt.sx) * ease;
          const y = pt.sy + (pt.ty - pt.sy) * ease;
          ctx.beginPath();
          ctx.arc(x, y, pt.r, 0, Math.PI * 2);
          ctx.fillStyle = pt.c;
          ctx.globalAlpha = showLogo ? 0.35 : 0.92;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(finish, 200);
    };
    raf = requestAnimationFrame(tick);
    const cap = setTimeout(finish, totalMs + 800);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(cap);
      window.removeEventListener('resize', resize);
    };
  }, [motionLevel, settings.preloaderEnabled]);

  return (
    <div
      className={`fixed inset-0 z-[9990] bg-[#020305] flex flex-col items-center justify-center transition-all duration-500 ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      aria-label="The Genesis Protocol — CertWinX Introduction"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div
        className={`relative z-10 flex flex-col items-center gap-4 transition-all duration-500 ${
          showLogo ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
      >
        <img
          src="/certwinx-logo-512.webp"
          onError={(e) => { e.currentTarget.src = '/certwinx-logo.png'; }}
          alt="CertWinX"
          className="h-24 sm:h-32 w-auto object-contain drop-shadow-[0_0_34px_rgba(0,229,255,0.5)]"
        />
        <p className="font-mono-tech text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#DDEBFF]/85">
          The Genesis Protocol · CertWinX
        </p>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-20 flex flex-col items-center gap-2.5 px-6">
        <div className="w-60 max-w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#00E5FF] via-[#00A8FF] to-[#005FFF]" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-slate-400">
          <span>{phase}</span>
          <span className="text-[#00E5FF]">{String(progress).padStart(3, '0')}%</span>
        </div>
        <button
          onClick={finish}
          className="mt-1 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-[11px] text-slate-200"
        >
          <span>Skip Protocol</span>
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}
