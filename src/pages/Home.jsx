import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Sparkles, Layers, FlaskConical, Globe2 } from 'lucide-react';
import { useMotion } from '../context/ThemeMotionContext';
import { useExperience } from '../experience/core/ExperienceContext';
import BeyondChapters from '../components/home/BeyondChapters';
import ChapterNav from '../components/home/ChapterNav';
import { StaticShowcaseFallback } from '../experience/core/WebGLFallback';

const DigitalPlanetScene = lazy(() => import('../experience/scenes/DigitalPlanetScene'));

const HERO_MODES = [
  { id: 'business', label: 'Business' },
  { id: 'cinematic', label: 'Cinematic' },
  { id: 'explore', label: 'Explore 3D' },
  { id: 'lab', label: 'Creative Lab' },
];

export default function Home() {
  const { siteMode, setSiteMode, t } = useMotion();
  const { setWinxState, sound } = useExperience();

  return (
    <div className="bg-[#020305] text-ice">
      <Helmet>
        <title>CertWinX — Project Beyond Reality | Digital Multiverse Platform</title>
        <meta
          name="description"
          content="Explore the CertWinX mechanical digital planet, 3D City, WINX AI ambassador, 18 service categories, 159 services, 15 AI tools, 12 software demos, and 20 Creative Lab experiments."
        />
        <link rel="canonical" href="https://www.certwinx.com/" />
      </Helmet>

      {/* ===================================================================== */}
      {/* SECTIONS 01–03: MECHANICAL DIGITAL PLANET HERO (Preloader is 01–02)   */}
      {/* ===================================================================== */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-14 lg:pb-20 overflow-hidden bg-[#020305]">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />
        <div className="pointer-events-none absolute -top-24 left-1/4 w-[620px] h-[420px] rounded-full bg-[#005FFF]/18 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 right-10 w-[520px] h-[420px] rounded-full bg-[#00E5FF]/12 blur-[140px]" />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          <div className="lg:col-span-6 space-y-5 z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00E5FF]/35 bg-[#071426]/80 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] text-[#DDEBFF] uppercase">
                SECTION 03 · {t.heroLabel}
              </span>
            </div>

            <h1 className="font-display text-hero-xl font-bold tracking-[-0.045em] leading-[0.94] text-white uppercase">
              {t.heroHeadline1}
              <br />
              <span className="text-gradient-electric">{t.heroHeadline2}</span>
              <br />
              {t.heroHeadline3}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-xl">
              {t.heroSub}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/contact"
                onMouseEnter={() => { setWinxState('presenting'); sound?.playHover?.(); }}
                onMouseLeave={() => setWinxState('idle')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 transition-opacity"
              >
                <span>{t.ctaStartProject}</span>
                <ArrowUpRight size={15} />
              </Link>
              <Link
                to="/experience/city"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#00E5FF]/40 bg-[#005FFF]/15 hover:bg-[#005FFF]/30 text-[#DDEBFF] text-sm font-semibold transition-colors"
              >
                <Sparkles size={14} className="text-[#00E5FF]" />
                <span>{t.ctaExploreCity}</span>
              </Link>
              <Link
                to="/project-studio"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-ice text-sm font-semibold transition-colors"
              >
                <Layers size={14} />
                <span>Project Studio</span>
              </Link>
            </div>

            {/* 4 Global Experience Modes */}
            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <p className="font-mono-tech text-[9.5px] tracking-[0.2em] uppercase text-slate-400">
                Experience Mode · Active: <span className="text-[#00E5FF] uppercase">{siteMode}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {HERO_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => { setSiteMode(m.id); sound?.playConfirm?.(); }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      siteMode === m.id
                        ? 'bg-[#005FFF] border-[#00E5FF] text-white'
                        : 'bg-[#071426]/80 border-white/10 text-slate-300 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 text-[11px] font-mono-tech text-slate-400 pt-1">
                <Link to="/experience/planet" className="inline-flex items-center gap-1 hover:text-cyanx"><Globe2 size={12} /> 3D Planet</Link>
                <Link to="/lab" className="inline-flex items-center gap-1 hover:text-cyanx"><FlaskConical size={12} /> 20 Lab Prototypes</Link>
                <Link to="/demos" className="hover:text-cyanx">12 Software Demos</Link>
                <Link to="/ai-tools" className="hover:text-cyanx">15 AI Tools</Link>
                <Link to="/directory" className="hover:text-cyanx">250+ Pages</Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Suspense fallback={<StaticShowcaseFallback title="Initializing Mechanical Digital Planet..." />}>
              <DigitalPlanetScene heightClass="h-[380px] sm:h-[480px] lg:h-[580px]" showControls compact />
            </Suspense>
          </div>
        </div>
      </section>

      {/* SECTIONS 04–50 ACROSS ALL 5 CHAPTERS */}
      <BeyondChapters />

      {/* FLOATING CHAPTER NAVIGATION */}
      <ChapterNav />
    </div>
  );
}
