import React, { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowUpRight, Sparkles, Calculator, Layers, Check, ChevronDown,
  Globe, Smartphone, Code2, Cpu, Workflow, TrendingUp, Search,
  Palette, Video, Cloud, ShieldCheck, Compass, MessageCircle,
} from 'lucide-react';
import { SITE, formatINR, getWhatsAppLink } from '../lib/constants';
import { SERVICE_CATEGORIES, PACKAGES, PRICING_DISCLOSURE } from '../data/catalog';
import { INDUSTRIES } from '../data/industries';
import {
  CONCEPT_PORTFOLIO,
  TECH_STACK,
  DEVELOPMENT_PROCESS,
  FAQS,
  BLOG_POSTS,
} from '../data/content';
import ScrollStory3D from '../components/motion/ScrollStory3D';
import { useExperience } from '../experience/core/ExperienceContext';

const HeroWinxScene = lazy(() => import('../experience/scenes/HeroWinxScene'));

const WINX_POSES = [
  { id: 'idle', label: 'Idle' },
  { id: 'greeting', label: 'Greet' },
  { id: 'presenting', label: 'Project Holo' },
  { id: 'services', label: 'Tech Orbit' },
  { id: 'thinking', label: 'Thinking' },
  { id: 'listening', label: 'Listening' },
];

const ICON_MAP = {
  Globe, Smartphone, Code2, Cpu, Workflow, TrendingUp,
  Search, Palette, Video, Cloud, ShieldCheck, Compass,
};

export default function Home() {
  const { winxState, setWinxState, sound } = useExperience();
  const [openFaq, setOpenFaq] = useState(0);
  const bundles = PACKAGES.filter((p) => p.category === 'bundle');
  const featuredWeb = PACKAGES.filter((p) => p.category === 'website').slice(0, 3);

  return (
    <div className="bg-[#020305] text-ice">
      <Helmet>
        <title>CertWinX — We Engineer Digital Worlds | AI, 3D Web & Software</title>
        <meta
          name="description"
          content="CertWinX brings software, artificial intelligence, design, 3D WebGL experiences, and digital growth together to build extraordinary business platforms."
        />
        <link rel="canonical" href="https://www.certwinx.com/" />
      </Helmet>

      {/* =====================================================================
          06. HERO — WINX HUMANOID AI AMBASSADOR & EDITORIAL TYPOGRAPHY
          ===================================================================== */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-14 lg:pb-20 overflow-hidden bg-[#020305]">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-35" />
        <div className="pointer-events-none absolute -top-24 left-1/4 w-[620px] h-[420px] rounded-full bg-[#005FFF]/18 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 right-10 w-[520px] h-[420px] rounded-full bg-[#00E5FF]/12 blur-[140px]" />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-5 z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00E5FF]/35 bg-[#071426]/80 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-[#DDEBFF] uppercase">
                AI-POWERED · HUMAN-CENTERED · FUTURE-READY
              </span>
            </div>

            <h1 className="font-display text-hero-xl font-bold tracking-[-0.045em] leading-[0.94] text-white uppercase">
              WE ENGINEER
              <br />
              <span className="text-gradient-electric">DIGITAL</span>
              <br />
              WORLDS.
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-xl">
              CertWinX brings software, artificial intelligence, design and digital growth together to create extraordinary business experiences.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/contact"
                onMouseEnter={() => { setWinxState('presenting'); sound.playHover(); }}
                onMouseLeave={() => setWinxState('idle')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 transition-opacity"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={15} />
              </Link>
              <a
                href="#story"
                onMouseEnter={() => { setWinxState('services'); sound.playHover(); }}
                onMouseLeave={() => setWinxState('idle')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-ice text-sm font-semibold transition-colors"
              >
                <span>Explore Our Universe</span>
              </a>
              <Link
                to="/experience"
                onMouseEnter={() => { setWinxState('greeting'); sound.playHover(); }}
                onMouseLeave={() => setWinxState('idle')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#00E5FF]/40 bg-[#005FFF]/15 hover:bg-[#005FFF]/30 text-[#DDEBFF] text-sm font-semibold transition-colors"
              >
                <Sparkles size={14} className="text-[#00E5FF]" />
                <span>Enter CertWinX City</span>
              </Link>
            </div>

            {/* Interactive WINX Pose Controller */}
            <div className="pt-4 border-t border-white/10">
              <p className="font-mono-tech text-[9.5px] tracking-[0.2em] uppercase text-slate-400 mb-2.5">
                WINX State Controller · Active: <span className="text-[#00E5FF]">{winxState}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {WINX_POSES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => { setWinxState(p.id); sound.playConfirm(); }}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                      winxState === p.id
                        ? 'border-[#00E5FF] bg-[#005FFF]/35 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Real-Time WINX 3D Humanoid AI Ambassador */}
          <div className="lg:col-span-6 relative">
            <Suspense
              fallback={
                <div className="h-[380px] sm:h-[480px] lg:h-[600px] rounded-3xl border border-white/10 bg-[#071426]/60 flex items-center justify-center">
                  <img src="/certwinx-logo-512.webp" alt="WINX AI Ambassador" className="h-40 w-auto object-contain opacity-90" />
                </div>
              }
            >
              <HeroWinxScene />
            </Suspense>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. TECHNOLOGY CAPABILITY STRIP
          ===================================================================== */}
      <div className="border-y border-white/10 bg-[#071426]/60 py-4 overflow-hidden">
        <div className="flex w-max animate-marquee-slow gap-10 px-6">
          {[...TECH_STACK, ...TECH_STACK].map((t, i) => (
            <div key={`${t.name}-${i}`} className="flex items-center gap-3 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-cyanx" />
              <span className="font-display text-xs sm:text-sm font-semibold text-silver whitespace-nowrap">
                {t.name}
              </span>
              <span className="font-mono-tech text-[9px] uppercase tracking-wider text-slatex">
                {t.group}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* =====================================================================
          05. ABOUT CERTWINX
          ===================================================================== */}
      <section className="py-20 lg:py-28 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx">
            // About {SITE.legalName}
          </span>
          <h2 className="font-display text-display-lg font-bold text-ice text-balance">
            {SITE.altTagline}
          </h2>
          <p className="text-sm sm:text-base text-silver leading-relaxed max-w-2xl">
            Based in Ahmedabad, Gujarat, India, CertWinX is a registered Private Limited technology company delivering end-to-end digital systems — from custom software and mobile apps to AI workflow automation, creative production, and transparent performance marketing.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/5 hover:border-cyanx/40 text-sm text-ice"
            >
              <span>About Our Company</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
          {[
            { k: '12', v: 'Service Categories' },
            { k: '17', v: 'Industries Mapped' },
            { k: 'INR', v: 'Transparent Proposals' },
            { k: 'GST', v: 'Registered Entity' },
          ].map((stat) => (
            <div key={stat.v} className="p-5 rounded-2xl surface-metallic">
              <p className="font-display text-2xl sm:text-3xl font-bold text-gradient-electric">
                {stat.k}
              </p>
              <p className="text-xs text-slatex mt-1">{stat.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          06. IMMERSIVE 9-STAGE STORYTELLING
          ===================================================================== */}
      <ScrollStory3D />

      {/* =====================================================================
          07. SERVICE CATEGORY EXPLORER (All 12 Categories)
          ===================================================================== */}
      <section className="py-20 lg:py-28 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx block mb-2.5">
              // Complete Capabilities
            </span>
            <h2 className="font-display text-display-md font-bold text-ice">
              12 Integrated Digital Disciplines
            </h2>
          </div>
          <Link to="/services" className="text-sm font-semibold text-cyanx hover:underline inline-flex items-center gap-1">
            <span>Browse Full Catalogue</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SERVICE_CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Layers;
            return (
              <Link
                key={cat.slug}
                to={cat.route}
                className="group p-5 rounded-2xl surface-metallic hover:border-cyanx/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-xl bg-[#008CFF]/15 border border-cyanx/25 flex items-center justify-center text-cyanx group-hover:bg-brand-gradient group-hover:text-white transition-all">
                      <Icon size={18} />
                    </span>
                    <ArrowUpRight size={15} className="text-slatex group-hover:text-cyanx transition-colors" />
                  </div>
                  <h3 className="font-display text-base font-bold text-ice group-hover:text-cyanx transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slatex mt-2 leading-relaxed line-clamp-2">
                    {cat.tagline}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
                  <span className="text-slatex">{cat.items.length} services</span>
                  <span className="font-mono-tech text-cyanx-soft">
                    {cat.startingPrice
                      ? `From ${formatINR(cat.startingPrice)}${cat.billingSuffix || ''}`
                      : 'Custom Quote'}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          08. INTERACTIVE WINX AI DEMONSTRATION STRIP
          ===================================================================== */}
      <section className="py-16 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-cyanx/30 bg-gradient-to-br from-[#071426] via-[#081A31] to-[#030712] p-8 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-cyanx">
              <Sparkles size={13} /> WinX AI Solutions Consultant
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-ice">
              Ask WinX AI What You Should Build First.
            </h2>
            <p className="text-sm text-silver leading-relaxed max-w-xl">
              Describe your business in English or Hinglish. Our server-side consultant maps approved services, transparent package proposals, and next steps — switching transparently to guided mode if live AI keys are not configured.
            </p>
            <button
              type="button"
              onClick={() => window.openWinXAI?.()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow"
            >
              <Sparkles size={15} />
              <span>Launch WinX AI</span>
            </button>
          </div>
          <div className="lg:col-span-5 rounded-2xl bg-[#030712]/80 border border-white/10 p-5 space-y-3 text-xs">
            <div className="ml-auto max-w-[85%] rounded-2xl bg-[#008CFF] text-white px-3.5 py-2">
              I own a restaurant and I want more online orders.
            </div>
            <div className="max-w-[90%] rounded-2xl bg-white/[0.06] border border-white/10 text-silver px-3.5 py-2.5 leading-relaxed">
              I can help you explore an online ordering website (from ₹29,999+), a mobile app, and local digital marketing. Do you already have a website or ordering system?
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          09. FEATURED PORTFOLIO (Explicitly Labeled Concept Demonstrations)
          ===================================================================== */}
      <section className="py-20 lg:py-28 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx block mb-2.5">
              // Architecture & Concept Showcase
            </span>
            <h2 className="font-display text-display-md font-bold text-ice">
              Featured Demonstrations
            </h2>
            <p className="text-xs sm:text-sm text-slatex mt-2">
              Clearly labeled concept builds illustrating our engineering approach — zero fabricated client claims.
            </p>
          </div>
          <Link to="/portfolio" className="text-sm font-semibold text-cyanx hover:underline inline-flex items-center gap-1">
            <span>View Full Showcase</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {CONCEPT_PORTFOLIO.map((proj) => (
            <Link
              key={proj.slug}
              to={`/portfolio/${proj.slug}`}
              data-cursor-label="VIEW PROJECT"
              className="group rounded-3xl surface-metallic p-6 sm:p-8 hover:border-cyanx/40 transition-all flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-[10px] font-mono-tech uppercase text-amber-300">
                    Concept Demonstration
                  </span>
                  <span className="font-mono-tech text-[10px] text-slatex uppercase">{proj.industry}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ice group-hover:text-cyanx transition-colors">
                  {proj.title}
                </h3>
                <p className="text-xs sm:text-sm text-silver mt-2.5 leading-relaxed">
                  {proj.solution}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {proj.techStack.slice(0, 3).map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-slatex">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-semibold text-cyanx inline-flex items-center gap-1">
                  Inspect <ArrowUpRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          11. INDUSTRIES SERVED
          ===================================================================== */}
      <section className="py-16 bg-[#071426]/45 border-y border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx block mb-2">
                // Industries
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ice">
                Tailored Digital Systems Across 17 Sectors
              </h2>
            </div>
            <Link to="/industries" className="text-sm text-cyanx hover:underline inline-flex items-center gap-1">
              Explore All Industries <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries/${ind.slug}`}
                className="px-3.5 py-2 rounded-full border border-white/10 bg-[#030712]/70 hover:border-cyanx/40 text-xs font-medium text-silver hover:text-ice transition-colors"
              >
                {ind.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          13. PACKAGES & ALL-IN-ONE BUNDLES
          ===================================================================== */}
      <section className="py-20 lg:py-28 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx block mb-2.5">
            // Transparent Editable Proposals
          </span>
          <h2 className="font-display text-display-md font-bold text-ice">
            Start Fast with Modular Packages
          </h2>
          <p className="text-xs sm:text-sm text-slatex mt-3">{PRICING_DISCLOSURE}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {featuredWeb.map((pkg) => (
            <div
              key={pkg.slug}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between border ${
                pkg.isPopular
                  ? 'bg-gradient-to-b from-[#0A2547] to-[#071426] border-cyanx/60 shadow-glow'
                  : 'surface-metallic'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-cyanx">
                    Website
                  </span>
                  {pkg.isPopular && (
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-gradient text-[10px] font-semibold text-white">
                      Recommended
                    </span>
                  )}
                </div>
                <h3 className="font-display text-xl font-bold text-ice">{pkg.name}</h3>
                <p className="text-xs text-slatex mt-1">{pkg.subtitle}</p>
                <p className="font-display text-3xl font-bold text-ice mt-5">
                  {formatINR(pkg.basePrice)}
                  <span className="text-xs font-normal text-slatex ml-1.5">+ GST</span>
                </p>
                <ul className="mt-5 space-y-2 text-xs text-silver">
                  {pkg.features.slice(0, 6).map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check size={14} className="text-cyanx shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to={`/packages/${pkg.slug}`}
                className="mt-6 w-full py-3 rounded-full bg-white/10 hover:bg-[#008CFF] text-center text-xs font-semibold text-ice transition-colors"
              >
                View Scope & Details
              </Link>
            </div>
          ))}
        </div>

        {/* All-in-One Bundles Bar */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {bundles.map((b) => (
            <Link
              key={b.slug}
              to={`/packages/${b.slug}`}
              className="p-5 rounded-2xl surface-metallic hover:border-cyanx/40 transition-colors"
            >
              <p className="font-mono-tech text-[10px] uppercase text-cyanx">Bundle</p>
              <h4 className="font-display text-base font-bold text-ice mt-1">{b.name}</h4>
              <p className="font-display text-lg font-bold text-cyanx-soft mt-2">
                {b.basePrice ? `${formatINR(b.basePrice)}${b.priceSuffix}` : 'Custom Quote'}
              </p>
              <p className="text-[11px] text-slatex mt-1">{b.features.length} deliverables</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/packages" className="px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow">
            View All Packages
          </Link>
          <Link to="/build-your-package" className="px-6 py-3 rounded-full border border-white/20 bg-white/5 text-ice text-sm font-semibold">
            Build Your Own Package
          </Link>
          <Link to="/cost-calculator" className="px-6 py-3 rounded-full border border-white/20 bg-white/5 text-ice text-sm font-semibold inline-flex items-center gap-1.5">
            <Calculator size={15} /> Smart Cost Calculator
          </Link>
        </div>
      </section>

      {/* =====================================================================
          16. DEVELOPMENT PROCESS
          ===================================================================== */}
      <section className="py-16 lg:py-24 bg-[#071426]/50 border-y border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx block mb-2.5">
            // Delivery Discipline
          </span>
          <h2 className="font-display text-display-md font-bold text-ice mb-10">
            How We Engineer Projects
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DEVELOPMENT_PROCESS.map((st) => (
              <div key={st.step} className="p-5 rounded-2xl surface-metallic">
                <span className="font-mono-tech text-xs font-semibold text-cyanx">{st.step}</span>
                <h3 className="font-display text-base font-bold text-ice mt-2">{st.title}</h3>
                <p className="text-xs text-slatex mt-2 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          19. LATEST INSIGHTS
          ===================================================================== */}
      <section className="py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx block mb-2">
              // Insights
            </span>
            <h2 className="font-display text-display-md font-bold text-ice">Engineering Notes</h2>
          </div>
          <Link to="/blog" className="text-sm text-cyanx hover:underline">All Articles →</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="p-6 rounded-2xl surface-metallic hover:border-cyanx/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-cyanx mb-2">
                  {post.category} · {post.readTime}
                </p>
                <h3 className="font-display text-lg font-bold text-ice leading-snug">{post.title}</h3>
                <p className="text-xs text-slatex mt-2.5 leading-relaxed">{post.excerpt}</p>
              </div>
              <span className="mt-5 text-xs font-semibold text-cyanx-soft">Read article →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          20. FAQ
          ===================================================================== */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="font-display text-2xl sm:text-4xl font-bold text-ice text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((f, idx) => (
            <div key={f.q} className="rounded-2xl surface-metallic overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-5 py-4 flex items-center justify-between text-left gap-4"
              >
                <span className="font-display text-sm sm:text-base font-semibold text-ice">{f.q}</span>
                <ChevronDown
                  size={16}
                  className={`text-cyanx shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-xs sm:text-sm text-silver leading-relaxed border-t border-white/10 pt-3">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          21. FINAL CTA
          ===================================================================== */}
      <section className="py-20 lg:py-28 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#081A31] via-[#0A2547] to-[#030712] border border-cyanx/35 p-8 sm:p-14 text-center shadow-glow-lg">
          <p className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx mb-3">
            {SITE.tagline}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-ice max-w-3xl mx-auto">
            Ready to Engineer Your Next Digital Milestone?
          </h2>
          <p className="text-sm sm:text-base text-silver mt-4 max-w-xl mx-auto">
            Share your requirements or configure a custom estimate in minutes. Direct engineering communication — zero pressure.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="px-7 py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow inline-flex items-center gap-2">
              Start Your Project <ArrowUpRight size={15} />
            </Link>
            <a
              href={getWhatsAppLink('Homepage Final CTA')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold inline-flex items-center gap-2"
            >
              <MessageCircle size={15} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
