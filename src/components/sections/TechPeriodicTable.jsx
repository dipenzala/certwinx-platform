import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Layers, Globe2, Disc, Sparkles, Grid3x3, X } from 'lucide-react';
import { TECH_ELEMENTS, TECH_CATEGORIES } from '../../data/techPeriodicTable';

const LAYOUTS = [
  { id: 'table', label: 'Periodic Table', icon: Grid3x3 },
  { id: 'sphere', label: 'Sphere', icon: Globe2 },
  { id: 'helix', label: 'Helix', icon: Disc },
  { id: 'galaxy', label: 'Galaxy', icon: Sparkles },
  { id: 'category', label: 'Category', icon: Layers },
];

export default function TechPeriodicTable({ compact = false }) {
  const [layout, setLayout] = useState('table');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(TECH_ELEMENTS[6]); // Three.js default
  const [rot, setRot] = useState(0);

  const visible = useMemo(() => {
    if (category === 'All') return TECH_ELEMENTS;
    return TECH_ELEMENTS.filter((e) => e.category === category);
  }, [category]);

  const computeTransform = (idx, total) => {
    if (layout === 'sphere') {
      const phi = Math.acos(-1 + (2 * idx + 1) / total);
      const theta = Math.sqrt(total * Math.PI) * phi + rot * 0.02;
      const r = 175;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);
      return { transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px)`, zIndex: Math.round(z + 200), opacity: 0.55 + (z + r) / (r * 2) * 0.45 };
    }
    if (layout === 'helix') {
      const angle = idx * 0.48 + rot * 0.02;
      const r = 210;
      const x = Math.sin(angle) * r;
      const y = (idx - total / 2) * 10;
      const z = Math.cos(angle) * r * 0.7;
      return { transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px)`, zIndex: Math.round(z + 200), opacity: 0.55 + (z + r) / (r * 2) * 0.45 };
    }
    if (layout === 'galaxy') {
      const arm = idx % 3;
      const rad = 28 + Math.floor(idx / 3) * 26;
      const ang = arm * ((Math.PI * 2) / 3) + rad * 0.015 + rot * 0.02;
      const x = Math.cos(ang) * rad;
      const y = Math.sin(ang) * rad * 0.58;
      return { transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0px)`, zIndex: 10 + idx, opacity: 1 };
    }
    return {};
  };

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {LAYOUTS.map((l) => {
            const Icon = l.icon;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setLayout(l.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  layout === l.id ? 'bg-[#005FFF] border-[#00E5FF]/60 text-white' : 'bg-[#071426] border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                <Icon size={12} />
                <span>{l.label}</span>
              </button>
            );
          })}
        </div>

        {(layout === 'sphere' || layout === 'helix' || layout === 'galaxy') && (
          <label className="flex items-center gap-2 text-[11px] font-mono-tech text-slate-300">
            <span>Orbit</span>
            <input type="range" min="0" max="314" value={rot} onChange={(e) => setRot(Number(e.target.value))} className="w-28 accent-[#00E5FF]" />
          </label>
        )}
      </div>

      {layout === 'category' && (
        <div className="flex flex-wrap gap-1.5">
          {TECH_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1 rounded-full text-[11px] border ${
                category === c ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-white' : 'bg-white/5 border-white/10 text-slate-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {/* Stage + Detail Inspector */}
      <div className="grid lg:grid-cols-12 gap-5 items-stretch">
        <div className={`${compact ? 'lg:col-span-8' : 'lg:col-span-8'} rounded-3xl bg-[#030712] border border-white/10 p-4 sm:p-6 overflow-hidden`}>
          {layout === 'table' || layout === 'category' ? (
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5">
              {(layout === 'table' ? TECH_ELEMENTS : visible).map((el) => {
                const active = selected?.sym === el.sym;
                return (
                  <button
                    key={el.sym}
                    type="button"
                    onClick={() => setSelected(el)}
                    className={`text-left p-2.5 sm:p-3 rounded-2xl border transition-all ${
                      active
                        ? 'bg-[#005FFF]/30 border-[#00E5FF] shadow-[0_0_24px_-6px_rgba(0,229,255,0.65)] scale-[1.02]'
                        : 'bg-[#071426]/80 border-white/10 hover:border-[#00E5FF]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[9px] font-mono-tech text-slate-400">
                      <span>{String(el.num).padStart(2, '0')}</span>
                      <span style={{ color: el.color }}>●</span>
                    </div>
                    <div className="font-display text-lg sm:text-xl font-bold text-white leading-none mt-1.5">{el.sym}</div>
                    <div className="text-[10px] text-slate-300 truncate mt-1">{el.name}</div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="relative h-[400px] sm:h-[440px] flex items-center justify-center overflow-hidden" style={{ perspective: '1000px' }}>
              <div className="relative w-0 h-0 flex items-center justify-center">
                {TECH_ELEMENTS.map((el, idx) => {
                  const st = computeTransform(idx, TECH_ELEMENTS.length);
                  const active = selected?.sym === el.sym;
                  return (
                    <button
                      key={el.sym}
                      type="button"
                      onClick={() => setSelected(el)}
                      style={st}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border backdrop-blur-md transition-all duration-500 flex flex-col items-center justify-center ${
                        active ? 'bg-[#005FFF]/80 border-[#00E5FF] text-white scale-110' : 'bg-[#071426]/85 border-white/20 text-white hover:border-[#00E5FF]'
                      }`}
                    >
                      <span className="font-display text-base font-bold leading-none">{el.sym}</span>
                      <span className="text-[8.5px] text-slate-200 mt-1 truncate max-w-[90%]">{el.name}</span>
                    </button>
                  );
                })}
              </div>
              <span className="pointer-events-none absolute bottom-2 right-3 font-mono-tech text-[9.5px] uppercase tracking-widest text-slate-400">
                {layout} projection · use orbit slider
              </span>
            </div>
          )}
        </div>

        {/* Selected Element Inspector */}
        <div className="lg:col-span-4 rounded-3xl bg-[#071426] border border-[#00E5FF]/30 p-5 sm:p-6 flex flex-col justify-between">
          {selected ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: selected.color }}>
                    Element {String(selected.num).padStart(2, '0')} · {selected.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mt-1 flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-[#005FFF]/30 border border-[#00E5FF]/40 text-lg">{selected.sym}</span>
                    <span>{selected.name}</span>
                  </h3>
                </div>
                <button type="button" onClick={() => setSelected(null)} className="p-1 text-slate-400 hover:text-white" aria-label="Clear selection">
                  <X size={15} />
                </button>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{selected.desc}</p>
              <div className="rounded-2xl bg-[#030712] border border-white/10 p-3.5">
                <p className="font-mono-tech text-[9.5px] uppercase tracking-wider text-cyanx mb-1">Typical Applications</p>
                <p className="text-xs text-slate-300">{selected.usedIn}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <Link to={`/${selected.serviceSlug}`} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold">
                  <span>Related Service</span><ArrowUpRight size={13} />
                </Link>
                <Link to={`/demos/${selected.demoSlug}`} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 text-xs text-ice hover:bg-white/10">
                  <span>Live Demo</span>
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#00E5FF]/40 text-xs text-[#9EE8FF] hover:bg-[#00E5FF]/10">
                  <span>Start Project</span>
                </Link>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-400">Select any element to inspect architecture usage, related services, and demos.</p>
          )}
        </div>
      </div>
    </div>
  );
}
