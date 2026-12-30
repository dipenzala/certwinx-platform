import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Layers } from 'lucide-react';
import { StaticShowcaseFallback } from '../experience/core/WebGLFallback';
import ChapterNav from '../components/home/ChapterNav';
import BeyondChapters from '../components/home/BeyondChapters';
import SingularityHeroSequence from '../experience/scenes/SingularityHeroSequence';

const NeuralUniverse = lazy(() => import('../experience/environments/NeuralUniverse'));
const LiquidChromeEnvironment = lazy(() => import('../experience/environments/LiquidChromeEnvironment'));
const FloatingIslands = lazy(() => import('../experience/environments/FloatingIslands'));

export default function Home() {
  return (
    <div className="bg-[#02040a] text-white">
      <Helmet>
        <title>CertWinX — Project Singularity | Real-Time 3D, AI &amp; Web Engineering</title>
        <meta
          name="description"
          content="Engineering the impossible. Scroll through the 4-arm articulated Mechanical X, Black Hole singularity, energy tunnel, Digital City, Neural Galaxy, and Liquid Chrome Lab."
        />
        <link rel="canonical" href="https://www.certwinx.com/" />
      </Helmet>

      {/* ACT I — 360vh STICKY SCROLL-CONTROLLED SINGULARITY HERO JOURNEY */}
      <SingularityHeroSequence />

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
