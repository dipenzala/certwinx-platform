import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Compass, Layers, Cpu, ShieldCheck, Globe } from 'lucide-react';
import { StaticShowcaseFallback } from '../experience/core/WebGLFallback';

const DigitalPlanetScene = lazy(() => import('../experience/scenes/DigitalPlanetScene'));

const LAYER_CARDS = [
  { num: '01', icon: Globe, title: 'Outer Atmosphere', desc: 'Fresnel scattering shell, dynamic starfield, cosmic dust, and orbiting communication satellites.' },
  { num: '02', icon: Layers, title: 'Technology Surface', desc: 'Procedural towers arranged across a Fibonacci sphere, glowing circuit highways, and autonomous light pods.' },
  { num: '03', icon: Compass, title: 'Internal Mechanism', desc: 'Counter-rotating titanium rings and energy conduits revealed smoothly through layer isolation.' },
  { num: '04', icon: Cpu, title: 'Intelligence Core', desc: 'Luminous central AI reactor pulsating inside a wireframe neural lattice.' },
  { num: '05', icon: ShieldCheck, title: 'CertWinX Brand Motif', desc: 'Orbital growth arrow trajectory, supporting cradle arc, and central 3D metallic X generator.' },
];

export default function ExperiencePlanet() {
  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet>
        <title>Mechanical Digital Planet (3D) — CertWinX</title>
        <meta name="description" content="Explore the 5-layer interactive 3D mechanical digital planet representing the CertWinX technology ecosystem." />
      </Helmet>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">3D Experience · /experience/planet</p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">The Mechanical Digital Planet</h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mt-2">
              Five interactive physical layers representing CertWinX infrastructure, AI intelligence, software systems, and creative technology. Drag to orbit and isolate any layer.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/experience/city" className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">
              <span>Enter 3D City</span><ArrowUpRight size={13} />
            </Link>
            <Link to="/experience/robot" className="px-5 py-2.5 rounded-full border border-white/20 text-xs text-ice hover:bg-white/10">
              Meet WINX Robot
            </Link>
          </div>
        </div>

        <Suspense fallback={<StaticShowcaseFallback title="Loading Mechanical Digital Planet..." />}>
          <DigitalPlanetScene heightClass="h-[440px] sm:h-[560px] lg:h-[640px]" showControls />
        </Suspense>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {LAYER_CARDS.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.num} className="rounded-2xl bg-[#071426] border border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between text-cyanx">
                  <span className="font-mono-tech text-[10px]">LAYER {c.num}</span>
                  <Icon size={15} />
                </div>
                <h2 className="font-display text-sm font-bold text-white">{c.title}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{c.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
