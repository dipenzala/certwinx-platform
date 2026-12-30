import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { RotateCcw, Maximize2, ArrowUpRight, FlaskConical, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { LAB_EXPERIMENTS } from '../data/labExperiments';

function LabCanvas({ slug, speed = 1, density = 1, seed = 1 }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, down: false });
  const ripplesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let w = 0;
    let h = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(200, Math.floor(r.width));
      h = Math.max(200, Math.floor(r.height));
      canvas.width = w;
      canvas.height = h;
    };
    resize();
    window.addEventListener('resize', resize);

    const n = Math.max(40, Math.round(140 * density));
    const particles = Array.from({ length: n }, (_, i) => ({
      x: ((Math.sin(i * 12.989 + seed) * 43758.5453) % 1 + 1) % 1 * w,
      y: ((Math.sin(i * 78.233 + seed) * 19341.231) % 1 + 1) % 1 * h,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
      r: 1.5 + (i % 4),
      hue: i % 2 === 0 ? '#00E5FF' : '#008CFF',
    }));

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = (e.clientX - rect.left) / rect.width;
      pointerRef.current.y = (e.clientY - rect.top) / rect.height;
    };
    const onDown = (e) => {
      onMove(e);
      pointerRef.current.down = true;
      ripplesRef.current.push({ x: pointerRef.current.x * w, y: pointerRef.current.y * h, r: 4, a: 1 });
      if (slug === 'gravity-playground') {
        particles.push({
          x: pointerRef.current.x * w,
          y: pointerRef.current.y * h,
          vx: (Math.random() - 0.5) * 4,
          vy: -2 - Math.random() * 2,
          r: 4 + Math.random() * 6,
          hue: Math.random() > 0.5 ? '#00E5FF' : '#64D8FF',
        });
      }
    };
    const onUp = () => { pointerRef.current.down = false; };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    let t = 0;
    const render = () => {
      t += 0.02 * speed;
      ctx.fillStyle = slug === 'fluid-simulation' ? 'rgba(2, 6, 18, 0.14)' : '#02050d';
      ctx.fillRect(0, 0, w, h);

      const px = pointerRef.current.x * w;
      const py = pointerRef.current.y * h;

      if (slug === 'holographic-globe' || slug === 'particle-morphing') {
        const cx = w / 2;
        const cy = h / 2;
        const rad = Math.min(w, h) * 0.34;
        for (let i = 0; i < n; i++) {
          const phi = Math.acos(-1 + (2 * i + 1) / n);
          const theta = Math.sqrt(n * Math.PI) * phi + t * 0.8 + (pointerRef.current.x - 0.5) * 3;
          let x = Math.sin(phi) * Math.cos(theta) * rad;
          let y = Math.cos(phi) * rad;
          const z = Math.sin(phi) * Math.sin(theta);
          if (slug === 'particle-morphing' && Math.floor(t * 0.4) % 2 === 1) {
            x = Math.cos(i * 0.35 + t) * rad * 0.72;
            y = ((i / n) - 0.5) * rad * 1.9;
          }
          const alpha = 0.25 + (z + 1) * 0.38;
          ctx.fillStyle = `rgba(0, 229, 255, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(cx + x, cy + y, slug === 'holographic-globe' ? 1.8 + (z + 1) : 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (slug === 'procedural-terrain' || slug === 'dynamic-fabric' || slug === 'interactive-architecture') {
        const cols = 18;
        const rows = 12;
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.45)';
        ctx.lineWidth = 1;
        for (let ry = 0; ry < rows; ry++) {
          ctx.beginPath();
          for (let cx = 0; cx < cols; cx++) {
            const x = (cx / (cols - 1)) * w * 0.9 + w * 0.05;
            const baseY = (ry / (rows - 1)) * h * 0.7 + h * 0.16;
            const dist = Math.hypot(x - px, baseY - py);
            const wave = Math.sin(cx * 0.55 + t * 2) * 14 + Math.cos(ry * 0.65 - t * 1.6) * 10;
            const pull = Math.max(0, 1 - dist / 180) * 34;
            const y = baseY + wave - pull;
            if (cx === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (slug === 'audio-sculpture' || slug === 'shader-gallery') {
        const cx = w / 2;
        const cy = h / 2;
        const bars = 48;
        for (let i = 0; i < bars; i++) {
          const ang = (i / bars) * Math.PI * 2 + t * 0.35;
          const mag = 50 + Math.abs(Math.sin(t * 2 + i * 0.38)) * 90 * density;
          ctx.strokeStyle = i % 2 === 0 ? '#00E5FF' : '#005FFF';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * 44, cy + Math.sin(ang) * 44);
          ctx.lineTo(cx + Math.cos(ang) * mag, cy + Math.sin(ang) * mag);
          ctx.stroke();
        }
      } else if (slug === 'neural-visualizer') {
        const layers = [4, 6, 6, 4];
        const nodes = [];
        layers.forEach((cnt, li) => {
          const x = (w / (layers.length + 1)) * (li + 1);
          for (let i = 0; i < cnt; i++) {
            const y = (h / (cnt + 1)) * (i + 1);
            nodes.push({ x, y, li, i });
          }
        });
        nodes.forEach((a) => {
          nodes.forEach((b) => {
            if (b.li === a.li + 1) {
              const pulse = Math.sin(t * 3 - a.li - a.i * 0.5 + b.i * 0.3);
              ctx.strokeStyle = pulse > 0.6 ? 'rgba(0,229,255,0.8)' : 'rgba(0,140,255,0.16)';
              ctx.lineWidth = pulse > 0.6 ? 1.8 : 0.8;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          });
        });
        nodes.forEach((nd) => {
          ctx.fillStyle = '#00E5FF';
          ctx.beginPath();
          ctx.arc(nd.x, nd.y, 5, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (slug === 'procedural-city') {
        const count = Math.min(26, Math.round(16 * density) + 6);
        for (let i = 0; i < count; i++) {
          const bw = w / count - 4;
          const bh = 60 + Math.abs(Math.sin(i * 1.9 + seed)) * (h * 0.58);
          const x = i * (w / count) + 2;
          const y = h - bh;
          ctx.fillStyle = i % 3 === 0 ? '#072245' : '#061428';
          ctx.fillRect(x, y, bw, bh);
          ctx.strokeStyle = i % 2 === 0 ? '#00E5FF' : '#005FFF';
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, bw, bh);
        }
      } else if (slug === 'virtual-exhibition') {
        const cx = w / 2;
        const cy = h / 2;
        for (let i = 0; i < 8; i++) {
          const depth = ((i / 8) + (t * 0.18) % 1) % 1;
          const rw = 40 + depth * w * 0.85;
          const rh = 30 + depth * h * 0.78;
          ctx.strokeStyle = `rgba(0, 229, 255, ${(1 - depth * 0.3).toFixed(2)})`;
          ctx.lineWidth = 1 + depth * 1.8;
          ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
        }
      } else if (slug === 'liquid-chrome-type' || slug === '3d-typography' || slug === 'digital-hologram' || slug === 'mechanical-assembly' || slug === 'product-customizer' || slug === 'shattering-glass') {
        const cx = w / 2 + (pointerRef.current.x - 0.5) * 38;
        const cy = h / 2 + (pointerRef.current.y - 0.5) * 28;
        const grad = ctx.createLinearGradient(cx - 160, cy - 80, cx + 160, cy + 80);
        grad.addColorStop(0, '#005FFF');
        grad.addColorStop(0.5, '#FFFFFF');
        grad.addColorStop(1, '#00E5FF');
        if (slug === 'mechanical-assembly' || slug === 'product-customizer') {
          for (let l = 0; l < 5; l++) {
            const spread = (l - 2) * (18 + Math.sin(t) * 14 * speed);
            ctx.strokeStyle = l === 2 ? '#00E5FF' : '#CBD5E1';
            ctx.lineWidth = 2;
            ctx.fillStyle = 'rgba(0, 95, 255, 0.12)';
            ctx.fillRect(cx - 95, cy + spread - 12, 190, 24);
            ctx.strokeRect(cx - 95, cy + spread - 12, 190, 24);
          }
        } else {
          ctx.fillStyle = grad;
          ctx.font = `700 ${Math.min(72, Math.floor(w * 0.11))}px "Space Grotesk", sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('CERTWINX', cx, cy);
          ctx.strokeStyle = 'rgba(0,229,255,0.4)';
          ctx.strokeRect(cx - w * 0.34, cy - 58, w * 0.68, 116);
        }
      } else {
        // Default: magnetic / fluid / gravity particle physics + ripples
        particles.forEach((p) => {
          if (slug === 'gravity-playground') {
            p.vy += 0.16 * speed;
            if (p.y + p.r > h) { p.y = h - p.r; p.vy *= -0.78; }
            if (p.x < p.r || p.x > w - p.r) p.vx *= -0.82;
          } else {
            const dx = px - p.x;
            const dy = py - p.y;
            const dist = Math.max(24, Math.hypot(dx, dy));
            const f = slug === 'fluid-simulation' ? 0.55 : 0.35;
            p.vx += (dx / dist) * f * speed * (pointerRef.current.down ? -1.4 : 1);
            p.vy += (dy / dist) * f * speed * (pointerRef.current.down ? -1.4 : 1);
            p.vx *= 0.96;
            p.vy *= 0.96;
          }
          p.x = (p.x + p.vx + w) % w;
          p.y = slug === 'gravity-playground' ? p.y + p.vy : (p.y + p.vy + h) % h;
          ctx.fillStyle = p.hue;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Draw expanding click ripples
      ripplesRef.current = ripplesRef.current.filter((rp) => rp.a > 0.02);
      ripplesRef.current.forEach((rp) => {
        rp.r += 4.5 * speed;
        rp.a *= 0.94;
        ctx.strokeStyle = `rgba(0, 229, 255, ${rp.a.toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      });

      raf = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [slug, speed, density, seed]);

  return <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair touch-none" />;
}

export default function CreativeLab() {
  const { slug } = useParams();
  const [speed, setSpeed] = useState(1);
  const [density, setDensity] = useState(1);
  const [seed, setSeed] = useState(1);
  const wrapRef = useRef(null);

  const active = LAB_EXPERIMENTS.find((e) => e.slug === slug);

  if (active) {
    return (
      <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
        <Helmet>
          <title>{`${active.name} — CertWinX Creative Technology Lab`}</title>
          <meta name="description" content={active.desc} />
        </Helmet>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Link to="/lab" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyanx mb-2">
                <ArrowLeft size={13} /> All 20 Lab Experiments
              </Link>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-cyanx">
                Experiment {active.num} · {active.category} · {active.engine}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">{active.name}</h1>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl">{active.desc}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setSeed((s) => s + 1)} className="px-4 py-2 rounded-full border border-white/20 text-xs inline-flex items-center gap-1.5 hover:bg-white/10">
                <RotateCcw size={13} /> Reset
              </button>
              <button type="button" onClick={() => wrapRef.current?.requestFullscreen?.().catch(() => {})} className="px-4 py-2 rounded-full border border-white/20 text-xs inline-flex items-center gap-1.5 hover:bg-white/10">
                <Maximize2 size={13} /> Fullscreen
              </button>
              <Link to="/contact" className="px-5 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">
                Start Similar Project <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          <div ref={wrapRef} className="rounded-3xl overflow-hidden border border-[#00E5FF]/30 bg-[#02050d] h-[420px] sm:h-[520px]">
            <LabCanvas slug={active.slug} speed={speed} density={density} seed={seed} />
          </div>

          <div className="rounded-2xl bg-[#071426] border border-white/10 p-4 sm:p-5 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase text-cyanx">
              <SlidersHorizontal size={14} /> Interactive Controls
            </div>
            <label className="flex items-center gap-3 text-xs text-slate-300">
              <span>Speed ({speed.toFixed(1)}×)</span>
              <input type="range" min="0.2" max="2.5" step="0.1" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="accent-[#00E5FF]" />
            </label>
            <label className="flex items-center gap-3 text-xs text-slate-300">
              <span>Density ({Math.round(density * 100)}%)</span>
              <input type="range" min="0.4" max="1.6" step="0.1" value={density} onChange={(e) => setDensity(Number(e.target.value))} className="accent-[#00E5FF]" />
            </label>
            <span className="text-[11px] text-slate-400">Move pointer or click/tap directly inside the canvas.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet>
        <title>Creative Technology Lab — 20 Interactive Experiments | CertWinX</title>
        <meta name="description" content="Explore 20 real-time interactive Canvas, shader, physics, spatial, and generative experiments built by CertWinX." />
      </Helmet>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx flex items-center gap-2">
            <FlaskConical size={13} /> 20 Interactive Experiments · Loaded On Demand
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">Creative Technology Lab</h1>
          <p className="text-sm sm:text-base text-slate-300">
            Open any individual prototype to test live physics, particle fields, procedural terrain, shaders, and interactive hardware layers — zero heavy upfront bundles.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LAB_EXPERIMENTS.map((exp) => (
            <Link
              key={exp.slug}
              to={`/lab/${exp.slug}`}
              className="group rounded-3xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider">
                  <span style={{ color: exp.color }}>LAB {exp.num}</span>
                  <span className="text-slate-400">{exp.category}</span>
                </div>
                <h2 className="font-display text-base font-bold text-white group-hover:text-cyanx transition-colors">{exp.name}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{exp.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#9EE8FF]">
                <span>{exp.engine}</span>
                <ArrowUpRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
