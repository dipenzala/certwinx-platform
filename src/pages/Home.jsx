import React, { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Sparkles, FlaskConical, Flame, Compass, Layers } from 'lucide-react';
import { useMotion } from '../context/ThemeMotionContext';
import { StaticShowcaseFallback } from '../experience/core/WebGLFallback';
import ChapterNav from '../components/home/ChapterNav';
import BeyondChapters from '../components/home/BeyondChapters';

const NebulaEnvironment = lazy(() => import('../experience/environments/NebulaEnvironment'));
const NeuralUniverse = lazy(() => import('../experience/environments/NeuralUniverse'));
const LiquidChromeEnvironment = lazy(() => import('../experience/environments/LiquidChromeEnvironment'));
const FloatingIslands = lazy(() => import('../experience/environments/FloatingIslands'));

export default function Home() {
  const { siteMode, setSiteMode } = useMotion();
  const [melt, setMelt] = useState(0.28);
  const [pulseCount, setPulseCount] = useState(0);

  return (
    <div className="bg-[#02040a] text-white">
      <Helmet>
        <title>CertWinX — Digital Supernova | Real-Time 3D, AI &amp; Web Engineering</title>
        <meta
          name="description"
          content="Beyond what's possible. CertWinX builds cinematic 3D WebGL experiences, liquid-metal interactive websites, AI intelligence systems, mobile apps, and digital growth engines."
        />
        <link rel="canonical" href="https://www.certwinx.com/" />
      </Helmet>

      {/* =====================================================================
          ACT I — FULL-VIEWPORT 10-LAYER NEBULA, LIVING TITANIUM X & WATER
          ===================================================================== */}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center bg-[#02040a]">
        {/* Persistent Full-Bleed WebGL Hero Background (Zero Opaque Covering!) */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<div className="w-full h-full bg-[#02040a]" />}>
            <NebulaEnvironment melt={melt} onPulseTrigger={() => setPulseCount((c) => c + 1)} />
          </Suspense>
        </div>

        {/* Soft Left Readability Vignette Only — Keeps Living X 100% Bright */}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#02040a]/85 via-[#02040a]/35 to-transparent" />

        {/* Layer 10 — Crisp HTML Accessibility & Editorial Typography */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 pointer-events-none">
          <div className="max-w-2xl space-y-6 pointer-events-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00E5FF]/40 bg-[#040B18]/70 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
              <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#DDEBFF]">
                CERTWINX · DIGITAL SUPERNOVA
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-[88px] font-bold tracking-[-0.045em] leading-[0.9] uppercase text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
              BEYOND<br />
              <span className="text-gradient-electric">WHAT&apos;S</span><br />
              POSSIBLE.
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-lg drop-shadow">
              Technology without limits. Real-time WebGL sculptures, interactive AI universes, flagship websites, mobile apps, and digital growth systems engineered in Ahmedabad.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="px-7 py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow inline-flex items-center gap-2 hover:opacity-95 transition-opacity"
              >
                <span>Start Your Project</span>
                <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/experience/city"
                className="px-6 py-3.5 rounded-full border border-[#00E5FF]/45 bg-[#040B18]/65 backdrop-blur-md text-[#DDEBFF] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#005FFF]/35 transition-colors"
              >
                <Compass size={15} className="text-[#00E5FF]" />
                <span>Enter 3D City</span>
              </Link>
              <Link
                to="/lab"
                className="px-5 py-3.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-white/15 transition-colors"
              >
                <FlaskConical size={15} />
                <span>Creative Lab</span>
              </Link>
            </div>

            {/* Interactive Liquid Metal Transformation Control */}
            <div className="pt-4 max-w-md space-y-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.2em] text-slate-300">
                <span className="inline-flex items-center gap-1.5 text-[#00E5FF]">
                  <Flame size={12} /> Liquid Titanium State
                </span>
                <span>{Math.round(melt * 100)}% Melt · Pulses: {pulseCount}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={melt}
                onChange={(e) => setMelt(Number(e.target.value))}
                aria-label="Liquid metal transformation intensity"
                className="w-full accent-[#00E5FF] cursor-pointer"
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['business', 'cinematic', 'explore', 'lab'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSiteMode(m)}
                    className={`px-3 py-1 rounded-full text-[10px] font-mono-tech uppercase tracking-wider border transition-colors ${
                      siteMode === m
                        ? 'bg-[#005FFF] border-[#00E5FF] text-white'
                        : 'bg-[#040B18]/60 border-white/15 text-slate-300 hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none hidden sm:flex absolute bottom-6 right-8 z-10 items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-slate-300/80">
          <Sparkles size={12} className="text-[#00E5FF]" />
          <span>Move cursor for fluid smoke · Click sculpture for shockwave</span>
        </div>
      </section>

      {/* =====================================================================
          ACT II — MORPHING NEURAL GALAXY (AI UNIVERSE)
          ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#02040a] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<StaticShowcaseFallback title="Loading Neural Galaxy..." />}>
            <NeuralUniverse />
          </Suspense>
        </div>
      </section>

      {/* =====================================================================
          ACT III — BRIGHT PORCELAIN LUXURY MATERIAL & LIQUID COLOR LAB
          ===================================================================== */}
      <Suspense fallback={<div className="h-96 bg-[#F4F6FA]" />}>
        <LiquidChromeEnvironment />
      </Suspense>

      {/* =====================================================================
          ACT IV — ATMOSPHERIC CLOUD INFRASTRUCTURE & SECURITY ISLANDS
          ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#030712] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-cyanx inline-flex items-center gap-1.5">
                <Layers size={13} /> CLOUD &amp; CYBER SECURITY ISLANDS
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
                FROM IDEAS TO <span className="text-gradient-electric">IMPACT.</span>
              </h2>
              <p className="text-sm text-slate-300">
                Scalable cloud foundations, CI/CD pipelines, backup automation, and OWASP-aligned application hardening.
              </p>
            </div>
            <Link to="/cloud-infrastructure" className="px-5 py-2.5 rounded-full border border-[#00E5FF]/40 text-xs font-semibold text-[#9EE8FF] hover:bg-[#005FFF] hover:text-white transition-colors">
              Explore Cloud &amp; Security →
            </Link>
          </div>
          <Suspense fallback={<StaticShowcaseFallback title="Loading Cloud Environment..." />}>
            <FloatingIslands />
          </Suspense>
        </div>
      </section>

      {/* =====================================================================
          ACT V — COMPLETE 50-SECTION ECOSYSTEM, PLANET, WINX & TECH TABLE
          ===================================================================== */}
      <BeyondChapters />

      <ChapterNav />
    </div>
  );
}
