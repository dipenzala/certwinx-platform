import React, { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight, CheckCircle2, ChevronDown, Cpu, Globe, Smartphone, Code2,
  Workflow, TrendingUp, Search, Palette, Video, Cloud, ShieldCheck, Layers,
  Sparkles, MessageCircle, Compass, FlaskConical, Monitor,
} from 'lucide-react';
import { BEYOND_CATEGORIES, BEYOND_PACKAGES } from '../../data/catalogBeyond';
import { INDUSTRIES_BEYOND } from '../../data/industriesBeyond';
import { DEMO_CENTRE_ITEMS } from '../../data/demosRegistry';
import { AI_TOOLS } from '../../data/aiToolsRegistry';
import { LAB_EXPERIMENTS } from '../../data/labExperiments';
import { TEAM_DISCIPLINES, GUIDES } from '../../data/solutionsProducts';
import { CONCEPT_PORTFOLIO, DEVELOPMENT_PROCESS, FAQS } from '../../data/content';
import { SITE, formatINR, getWhatsAppLink } from '../../lib/constants';
import { StaticShowcaseFallback } from '../../experience/core/WebGLFallback';
import TechPeriodicTable from '../sections/TechPeriodicTable';
import ScrollStory3D from '../motion/ScrollStory3D';

const DigitalPlanetScene = lazy(() => import('../../experience/scenes/DigitalPlanetScene'));
const HeroWinxScene = lazy(() => import('../../experience/scenes/HeroWinxScene'));

const Tag = ({ num, text, light = false }) => (
  <p className={`font-mono-tech text-[10px] uppercase tracking-[0.22em] ${light ? 'text-[#005FFF]' : 'text-cyanx'}`}>
    SECTION {num} · {text}
  </p>
);

export default function BeyondChapters() {
  const [openFaq, setOpenFaq] = useState(0);
  const [faqQuery, setFaqQuery] = useState('');
  const [baSplit, setBaSplit] = useState(52);
  const [pkgTab, setPkgTab] = useState('website');
  const [colorHue, setColorHue] = useState(195);

  const visibleFaqs = FAQS.filter(
    (f) => f.q.toLowerCase().includes(faqQuery.toLowerCase()) || f.a.toLowerCase().includes(faqQuery.toLowerCase())
  );
  const shownPackages = BEYOND_PACKAGES.filter((p) => p.category === pkgTab).slice(0, 4);

  return (
    <div className="bg-[#020305] text-ice">
      {/* =================================================================== */}
      {/* CHAPTER 01 — THE AWAKENING (Sections 04–08; 01–03 live above fold)  */}
      {/* =================================================================== */}
      <div id="chapter-01" className="scroll-mt-24">
        {/* 04 Kinetic Brand Typography Marquee */}
        <section className="py-6 border-y border-white/10 bg-[#030712] overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
            <Tag num="04" text="Kinetic Brand Statement" />
            <p className="font-display text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight text-white">
              Your Vision. <span className="text-gradient-electric">Our Intelligence.</span> Infinite Possibilities.
            </p>
          </div>
        </section>

        {/* 05 Interactive WINX Humanoid Character Spotlight */}
        <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <Tag num="05" text="WINX AI Ambassador" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Meet Our Digital Brand Ambassador.</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              WINX is built with procedural articulated Three.js geometry — tracking your cursor, breathing smoothly, and shifting posture when you explore services or launch WinX AI.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link to="/experience/robot" className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">
                Open Robot Console <ArrowUpRight size={13} />
              </Link>
              <button type="button" onClick={() => window.openWinXAI?.()} className="px-5 py-2.5 rounded-full border border-white/20 text-xs text-ice hover:bg-white/10">
                Launch WinX AI
              </button>
            </div>
          </div>
          <div className="lg:col-span-7 rounded-3xl bg-[#030712] border border-[#00E5FF]/20 overflow-hidden">
            <Suspense fallback={<StaticShowcaseFallback title="Loading WINX..." />}>
              <HeroWinxScene />
            </Suspense>
          </div>
        </section>

        {/* 06 Technology Ecosystem (Digital Planet Isolated Preview) */}
        <section className="py-16 lg:py-24 bg-[#030712] border-y border-white/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <Suspense fallback={<StaticShowcaseFallback title="Loading Digital Planet..." />}>
                <DigitalPlanetScene heightClass="h-[380px] sm:h-[460px]" showControls compact />
              </Suspense>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2 space-y-4">
              <Tag num="06" text="Technology Ecosystem" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">5-Layer Mechanical Digital Planet.</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Isolate the Atmosphere, Tech Surface, Rotating Mechanism, AI Core, and integrated CertWinX brand motif directly in real-time 3D.
              </p>
              <Link to="/experience/planet" className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">
                Full-Screen Planet Explorer <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </section>

        {/* 07 Company Introduction (Inverted Crisp Light Editorial Band) */}
        <section className="py-16 lg:py-24 bg-[#F8FAFC] text-[#030712]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <Tag num="07" text="Company Introduction" light />
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                {SITE.legalName || 'CertWinX Private Limited'}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                Based in Ahmedabad, Gujarat, India, CertWinX engineers websites, mobile applications, enterprise software, AI automation, creative production, and structured digital marketing for ambitious businesses.
              </p>
              <p className="text-xs font-mono-tech text-slate-600">
                GST Registered Private Limited Company · Official Domain: {SITE.website} · {SITE.email} · {SITE.phone}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/company/about" className="px-5 py-2.5 rounded-full bg-[#030712] text-white text-xs font-semibold">About Our Company</Link>
                <Link to="/directory" className="px-5 py-2.5 rounded-full border border-[#030712]/25 text-[#030712] text-xs font-semibold">Browse 250+ Pages</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 08 Business Capabilities — All 18 Categories */}
        <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <Tag num="08" text="18 Primary Service Categories" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">159 Individual Service Blueprints.</h2>
            </div>
            <Link to="/services" className="text-xs text-cyanx hover:underline inline-flex items-center gap-1">Explore Full Catalogue <ArrowUpRight size={13} /></Link>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {BEYOND_CATEGORIES.map((c) => (
              <Link key={c.slug} to={c.aliasRoute} className="rounded-2xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-3.5 transition-all group">
                <p className="font-mono-tech text-[9.5px] text-slate-400">{c.services.length} services</p>
                <h3 className="font-display text-xs font-bold text-white group-hover:text-cyanx mt-1 leading-snug">{c.name}</h3>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* =================================================================== */}
      {/* CHAPTER 02 — ENGINEERING (Sections 09–18)                           */}
      {/* =================================================================== */}
      <div id="chapter-02" className="scroll-mt-24 border-t border-white/10">
        {/* 09 Interactive 3D Exhibition (Covers Web, Mobile, AI, Cinema, City) */}
        <section className="py-10 bg-[#030712]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex flex-wrap items-center justify-between gap-2">
            <Tag num="09–12" text="Interactive 3D Product Rooms (Laptop, Phone, Neural, Lens)" />
            <Link to="/demos" className="text-xs text-[#9EE8FF] hover:underline">Open 12 Software Demos →</Link>
          </div>
          <ScrollStory3D />
        </section>

        {/* 10–17 Engineering Matrix (Gallery, E-com, Mobile, Software, CRM, ERP, SaaS) */}
        <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Tag num="10–17" text="Engineering Showcase & Interactive Sandboxes" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              ['10', 'Immersive Website Gallery', 'Concept web showcases & 3D builds.', '/portfolio', Globe],
              ['11', 'E-commerce Store Demo', 'Live cart & sandbox checkout flow.', '/demos/ecommerce', Sparkles],
              ['12', 'Mobile App Engineering', 'Android, iOS, Flutter & React Native.', '/app-development', Smartphone],
              ['13', 'Restaurant App Demo', 'Interactive dish tray & order demo.', '/demos/restaurant-ordering', Monitor],
              ['14', 'Custom Software Stack', 'Role-based internal tools & APIs.', '/software-development', Code2],
              ['15', 'CRM Pipeline Demo', 'Create leads & advance deal stages.', '/demos/crm', Layers],
              ['16', 'ERP Control Demo', 'Purchase, stock & approval flows.', '/demos/erp', Compass],
              ['17', 'SaaS Architecture', 'Multi-tenant auth, RLS & billing.', '/services/saas-website-development', Cloud],
            ].map(([n, t, d, to, Icon]) => (
              <Link key={n} to={to} className="group rounded-3xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-5 space-y-2 transition-all">
                <div className="flex items-center justify-between text-cyanx">
                  <span className="font-mono-tech text-[10px]">SEC {n}</span>
                  <Icon size={16} />
                </div>
                <h3 className="font-display text-base font-bold text-white group-hover:text-cyanx">{t}</h3>
                <p className="text-xs text-slate-300">{d}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 18 Interactive Technology Periodic Table */}
        <section className="py-16 lg:py-24 bg-[#030712] border-y border-white/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="space-y-2">
              <Tag num="18" text="Technology Periodic Table" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">30 Core Technologies · 5 Interactive Projections.</h2>
            </div>
            <TechPeriodicTable compact />
          </div>
        </section>
      </div>

      {/* =================================================================== */}
      {/* CHAPTER 03 — INTELLIGENCE (Sections 19–26)                          */}
      {/* =================================================================== */}
      <div id="chapter-03" className="scroll-mt-24">
        <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <Tag num="19–26" text="Intelligence, Automation, Cloud & Security" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">15 AI Tools · Automation · Zero-Trust Hygiene.</h2>
            </div>
            <Link to="/ai-tools" className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">
              Open AI Tools Suite <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              ['19', 'Neural Intelligence Env', 'Custom RAG copilots & LLM workflows.', '/artificial-intelligence', Cpu],
              ['20', 'AI Voice Agents', 'Telephony-ready conversational voice.', '/services/ai-voice-agents', Sparkles],
              ['21', 'Conversational AI', 'Test WinX AI sandbox live.', '/demos/ai-assistant', MessageCircle],
              ['22', 'Automation Factory', 'n8n, Zapier, Make & webhook pipelines.', '/business-automation', Workflow],
              ['23', 'WhatsApp Flow Builder', 'Official API triggers & lead sync.', '/services/whatsapp-business-api', Workflow],
              ['24', 'AI Project Generator', 'Outline modules, timeline & phases.', '/ai-tools/ai-project-estimator', Sparkles],
              ['25', 'Cloud Infrastructure', 'AWS, Azure, GCP, Docker & CI/CD.', '/cloud-infrastructure', Cloud],
              ['26', 'Security Architecture', 'RBAC, RLS, OWASP reviews & backups.', '/cyber-security', ShieldCheck],
            ].map(([n, t, d, to, Icon]) => (
              <Link key={n} to={to} className="rounded-2xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-4 space-y-2 transition-colors">
                <div className="flex items-center justify-between text-cyanx"><span className="font-mono-tech text-[10px]">SEC {n}</span><Icon size={15} /></div>
                <h3 className="font-display text-sm font-bold text-white">{t}</h3>
                <p className="text-xs text-slate-300">{d}</p>
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {AI_TOOLS.slice(0, 8).map((tool) => (
              <Link key={tool.slug} to={`/ai-tools/${tool.slug}`} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-[#00E5FF]/50 text-[11px] text-slate-200">
                {tool.name}
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* =================================================================== */}
      {/* CHAPTER 04 — CREATIVE TECHNOLOGY (Sections 27–34)                   */}
      {/* =================================================================== */}
      <div id="chapter-04" className="scroll-mt-24 bg-[#030712] border-y border-white/10">
        <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <Tag num="27–34" text="Creative Technology & Growth Lab" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Marketing, SEO, Color Systems, CGI & 20 Lab Prototypes.</h2>
            </div>
            <Link to="/lab" className="px-5 py-2.5 rounded-full border border-[#00E5FF]/40 text-[#9EE8FF] text-xs font-semibold inline-flex items-center gap-1.5">
              <FlaskConical size={13} /> Enter Creative Lab (20)
            </Link>
          </div>

          <div className="grid lg:grid-cols-12 gap-5">
            {/* 30 Interactive Color Simulation */}
            <div className="lg:col-span-5 rounded-3xl border border-white/10 p-6 flex flex-col justify-between gap-5" style={{ background: `linear-gradient(135deg, hsl(${colorHue}, 75%, 14%), #030712)` }}>
              <div className="space-y-2">
                <Tag num="30" text="Brand Color Simulation" />
                <h3 className="font-display text-2xl font-bold text-white">Tune Live Palette Atmosphere</h3>
                <p className="text-xs text-slate-200">Drag the spectrum slider to preview live chromatic direction for brand & campaign systems.</p>
              </div>
              <div className="space-y-2">
                <input type="range" min="165" max="260" value={colorHue} onChange={(e) => setColorHue(Number(e.target.value))} className="w-full accent-[#00E5FF]" />
                <span className="font-mono-tech text-[10px] text-cyanx">HUE {colorHue}° · SAT 75%</span>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                ['27', 'Marketing City', '/digital-marketing', TrendingUp],
                ['28', 'Performance Ads', '/services/performance-marketing', TrendingUp],
                ['29', 'SEO Lab', '/seo', Search],
                ['31', 'Branding Studio', '/branding', Palette],
                ['32', 'Video Production', '/video-production', Video],
                ['33–34', 'CGI & Social Ecosystem', '/lab/shader-gallery', Sparkles],
              ].map(([n, t, to, Icon]) => (
                <Link key={n} to={to} className="rounded-2xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-4 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between text-cyanx"><span className="font-mono-tech text-[10px]">SEC {n}</span><Icon size={15} /></div>
                  <h3 className="font-display text-sm font-bold text-white">{t}</h3>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {LAB_EXPERIMENTS.slice(0, 10).map((ex) => (
              <Link key={ex.slug} to={`/lab/${ex.slug}`} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-[#00E5FF]/40 text-[11px] text-slate-300">
                {ex.num} {ex.name}
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* =================================================================== */}
      {/* CHAPTER 05 — BUSINESS (Sections 35–50)                              */}
      {/* =================================================================== */}
      <div id="chapter-05" className="scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
          {/* 35 Interactive Concept Portfolio */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div><Tag num="35" text="Concept Portfolio" /><h2 className="font-display text-3xl font-bold text-white mt-1">Architecture Demonstrations</h2></div>
              <Link to="/portfolio" className="text-xs text-cyanx hover:underline">Full Gallery →</Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CONCEPT_PORTFOLIO.slice(0, 4).map((p) => (
                <Link key={p.slug} to={`/portfolio/${p.slug}`} className="rounded-3xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-5 space-y-2">
                  <span className="font-mono-tech text-[9.5px] uppercase text-amber-300">Concept Demo</span>
                  <h3 className="font-display text-base font-bold text-white">{p.title}</h3>
                  <p className="text-xs text-slate-300">{p.industry}</p>
                </Link>
              ))}
            </div>
          </section>

          {/* 36 Before / After Transformation Interactive Slider */}
          <section className="rounded-3xl bg-[#030712] border border-white/10 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <Tag num="36" text="Before & After Transformation" />
              <h2 className="font-display text-3xl font-bold text-white">From Legacy Spreadsheets to Connected Systems.</h2>
              <p className="text-xs text-slate-300">Drag the comparison slider to inspect the architectural shift.</p>
              <input type="range" min="15" max="85" value={baSplit} onChange={(e) => setBaSplit(Number(e.target.value))} className="w-full accent-[#00E5FF]" />
            </div>
            <div className="lg:col-span-7 relative h-48 rounded-2xl overflow-hidden border border-white/15 bg-[#071426]">
              <div className="absolute inset-0 flex items-center justify-end pr-6 text-right">
                <div><p className="font-mono-tech text-[10px] text-cyanx">AFTER · CERTWINX STACK</p><p className="font-display text-lg font-bold text-white">PostgreSQL + CRM + AI + 3D</p></div>
              </div>
              <div className="absolute inset-y-0 left-0 bg-[#111827] border-r-2 border-[#00E5FF] flex items-center pl-6 overflow-hidden" style={{ width: `${baSplit}%` }}>
                <div className="whitespace-nowrap"><p className="font-mono-tech text-[10px] text-slate-400">BEFORE · MANUAL OPS</p><p className="font-display text-lg font-bold text-slate-300">Scattered Sheets & Slow Replies</p></div>
              </div>
            </div>
          </section>

          {/* 37–38 Case Studies & 30-Industry Explorer */}
          <section className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 rounded-3xl bg-[#071426] border border-white/10 p-6 space-y-3">
              <Tag num="37" text="Case Studies" />
              <h3 className="font-display text-2xl font-bold text-white">Transparent Architecture Briefs</h3>
              <p className="text-xs text-slate-300">Only verified client outcomes are published publicly. Concept blueprints stay clearly marked.</p>
              <Link to="/case-studies" className="text-xs text-cyanx inline-flex items-center gap-1">Explore Case Studies <ArrowUpRight size={13} /></Link>
            </div>
            <div className="lg:col-span-8 rounded-3xl bg-[#071426] border border-white/10 p-6 space-y-4">
              <div className="flex items-center justify-between"><Tag num="38" text="30 Industry Explorer" /><Link to="/industries" className="text-xs text-cyanx hover:underline">All 30 →</Link></div>
              <div className="flex flex-wrap gap-1.5">
                {INDUSTRIES_BEYOND.slice(0, 18).map((ind) => (
                  <Link key={ind.slug} to={`/industries/${ind.slug}`} className="px-3 py-1 rounded-full bg-[#030712] border border-white/10 hover:border-[#00E5FF]/50 text-xs text-slate-200">{ind.name}</Link>
                ))}
              </div>
            </div>
          </section>

          {/* 39–40 Process & Team Disciplines */}
          <section className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <Tag num="39" text="Development Process" />
              <div className="grid sm:grid-cols-2 gap-3">
                {DEVELOPMENT_PROCESS.slice(0, 4).map((p, i) => (
                  <div key={p.title} className="rounded-2xl bg-[#071426] border border-white/10 p-4">
                    <span className="font-mono-tech text-[10px] text-cyanx">0{i + 1}</span>
                    <h3 className="font-display text-sm font-bold text-white mt-0.5">{p.title}</h3>
                    <p className="text-xs text-slate-300 mt-1">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <Tag num="40" text="Team Disciplines (No Fabricated Bios)" />
              <div className="grid sm:grid-cols-2 gap-3">
                {TEAM_DISCIPLINES.slice(0, 4).map((t) => (
                  <div key={t.role} className="rounded-2xl bg-[#071426] border border-white/10 p-4">
                    <h3 className="font-display text-sm font-bold text-white">{t.role}</h3>
                    <p className="text-xs text-slate-300 mt-1">{t.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 41–42 Commercial Packages (54 Proposals) & Compare */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div><Tag num="41–42" text="54 Editable Package Proposals" /><h2 className="font-display text-3xl font-bold text-white mt-1">Transparent Starting Plans</h2></div>
              <div className="flex flex-wrap gap-1.5">
                {['website', 'ecommerce', 'mobile', 'software', 'ai', 'marketing', 'bundle'].map((k) => (
                  <button key={k} type="button" onClick={() => setPkgTab(k)} className={`px-3 py-1.5 rounded-full text-xs capitalize border ${pkgTab === k ? 'bg-[#005FFF] border-[#00E5FF]/60 text-white' : 'border-white/10 bg-[#071426] text-slate-300'}`}>{k}</button>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {shownPackages.map((p) => (
                <div key={p.id} className="rounded-3xl bg-[#071426] border border-white/10 p-5 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">{p.name}</h3>
                    <p className="font-mono-tech text-2xl font-bold text-cyanx mt-1">{formatINR(p.price)}<span className="text-xs text-slate-400 font-normal">/{p.billing === 'monthly' ? 'mo' : 'one-time'}</span></p>
                    <ul className="mt-3 space-y-1 text-xs text-slate-300">{p.features.slice(0, 4).map((f) => <li key={f}>✓ {f}</li>)}</ul>
                  </div>
                  <Link to={`/packages/${p.category}/${p.slug}`} className="w-full py-2 rounded-full border border-[#00E5FF]/40 text-center text-xs text-[#9EE8FF] hover:bg-[#005FFF] hover:text-white">Details</Link>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <Link to="/compare" className="text-cyanx hover:underline">Compare Packages Side-by-Side →</Link>
              <Link to="/packages" className="text-slate-300 hover:text-white">View All 54 Packages →</Link>
            </div>
          </section>

          {/* 43–45 Custom Builder, AI Estimator & Client Portal */}
          <section className="grid md:grid-cols-3 gap-4">
            {[
              ['43', 'Custom Package Builder', 'Assemble line items with GST & PDF export.', '/build-your-package', 'Open Builder'],
              ['44', 'Smart Project Studio', 'Visual architecture + indicative estimator.', '/project-studio', 'Launch Studio'],
              ['45', 'Client Operating Portal', 'Milestones, approvals, invoices & tickets.', '/client/login', 'Client Login'],
            ].map(([n, t, d, to, cta]) => (
              <div key={n} className="rounded-3xl bg-[#071426] border border-[#00E5FF]/25 p-6 flex flex-col justify-between space-y-4">
                <div><Tag num={n} text="Interactive" /><h3 className="font-display text-xl font-bold text-white mt-1">{t}</h3><p className="text-xs text-slate-300 mt-1.5">{d}</p></div>
                <Link to={to} className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyanx hover:underline">{cta} <ArrowUpRight size={14} /></Link>
              </div>
            ))}
          </section>

          {/* 46–47 Verified Feedback Disclosure & Resources */}
          <section className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-3xl bg-[#030712] border border-white/10 p-6 space-y-2">
              <Tag num="46" text="Verified Client Feedback" />
              <h3 className="font-display text-xl font-bold text-white">Published Only Upon Verification</h3>
              <p className="text-xs text-slate-300 leading-relaxed">We never display invented reviews or star ratings. Verified client endorsements are published here directly through Admin CMS once approved.</p>
            </div>
            <div className="lg:col-span-7 rounded-3xl bg-[#071426] border border-white/10 p-6 space-y-3">
              <div className="flex items-center justify-between"><Tag num="47" text="Insights & Guides" /><Link to="/resources" className="text-xs text-cyanx hover:underline">Resources Hub →</Link></div>
              <div className="grid sm:grid-cols-2 gap-3">
                {GUIDES.slice(0, 2).map((g) => (
                  <Link key={g.slug} to={`/resources/guides#${g.slug}`} className="rounded-2xl bg-[#030712] border border-white/10 p-4 space-y-1">
                    <span className="font-mono-tech text-[10px] text-cyanx">{g.readTime}</span>
                    <p className="text-xs font-bold text-white">{g.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 48 Searchable FAQ */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <Tag num="48" text="Searchable FAQ" />
              <input value={faqQuery} onChange={(e) => setFaqQuery(e.target.value)} placeholder="Filter questions..." className="px-4 py-2 rounded-full bg-[#071426] border border-white/15 text-xs text-white w-64" />
            </div>
            <div className="space-y-2">
              {visibleFaqs.map((f, i) => (
                <div key={f.q} className="rounded-2xl bg-[#071426] border border-white/10 overflow-hidden">
                  <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 text-sm font-semibold text-white">
                    <span>{f.q}</span>
                    <ChevronDown size={16} className={`transition-transform ${openFaq === i ? 'rotate-180 text-cyanx' : 'text-slate-400'}`} />
                  </button>
                  {openFaq === i && <p className="px-5 pb-4 text-xs text-slate-300 leading-relaxed">{f.a}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* 49–50 Virtual Consultation Office & Cinematic Closing */}
          <section className="rounded-[2rem] bg-gradient-to-br from-[#005FFF]/30 via-[#071426] to-[#020305] border border-[#00E5FF]/40 p-8 sm:p-12 text-center space-y-5">
            <Tag num="49–50" text="Virtual Consultation Office & Final Call" />
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Enter the Digital Headquarters of Your Next Project.
            </h2>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
              Book a discovery call, test our interactive demos, or launch CertWinX City and Digital Planet right now.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link to="/contact" className="px-7 py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold inline-flex items-center gap-2">
                <CheckCircle2 size={16} /> Start Your Project
              </Link>
              <a href={getWhatsAppLink('Beyond Reality Inquiry')} target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 rounded-full border border-emerald-400/45 text-emerald-300 text-sm font-semibold inline-flex items-center gap-2">
                <MessageCircle size={15} /> WhatsApp Direct
              </a>
              <Link to="/experience/city" className="px-6 py-3.5 rounded-full border border-white/25 text-white text-sm font-semibold">
                Explore 3D City
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
