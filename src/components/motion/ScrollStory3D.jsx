import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu, Globe, Smartphone, Layers, TrendingUp,
  Video, ShieldCheck, ArrowUpRight, Sparkles, Play, Pause,
} from 'lucide-react';
import { useMotion } from '../../context/ThemeMotionContext';

const STORY_STAGES = [
  {
    id: 'intelligence',
    num: '01',
    tag: 'Digital Intelligence',
    title: 'One Connected Technology Core',
    desc: 'Strategy, AI architecture, software engineering, design systems, and growth infrastructure unified under one roof.',
    route: '/services',
    icon: Cpu,
    accent: '#00E5FF',
    visual: 'core',
  },
  {
    id: 'websites',
    num: '02',
    tag: 'Website Development',
    title: 'From Wireframe to Living Flagship',
    desc: 'Responsive corporate sites, e-commerce storefronts, and interactive 3D WebGL experiences engineered to load cleanly and convert.',
    route: '/website-development',
    icon: Globe,
    accent: '#008CFF',
    visual: 'laptop',
  },
  {
    id: 'mobile',
    num: '03',
    tag: 'Mobile Applications',
    title: 'Cross-Platform Apps Built for Speed',
    desc: 'Android, iOS, Flutter, and React Native apps for shopping, booking, healthcare, delivery, and enterprise workflows.',
    route: '/app-development',
    icon: Smartphone,
    accent: '#64D8FF',
    visual: 'phone',
  },
  {
    id: 'ai',
    num: '04',
    tag: 'Artificial Intelligence',
    title: 'Grounded Agents & Neural Workflows',
    desc: 'AI chatbots, voice agents, document processing, and sales assistants anchored strictly to your approved company knowledge.',
    route: '/ai-solutions',
    icon: Sparkles,
    accent: '#00E5FF',
    visual: 'neural',
  },
  {
    id: 'software',
    num: '05',
    tag: 'Software Development',
    title: 'CRM, ERP, HRMS & Operations OS',
    desc: 'Role-based internal software unifying leads, inventory, billing, HR, and real-time reporting in secure PostgreSQL systems.',
    route: '/software-development',
    icon: Layers,
    accent: '#174BFF',
    visual: 'dashboard',
  },
  {
    id: 'marketing',
    num: '06',
    tag: 'Digital Marketing',
    title: 'Full-Funnel Growth Architecture',
    desc: 'Illustrative customer journey from traffic and engagement to qualified leads, conversion, and transparent reporting.',
    route: '/digital-marketing',
    icon: TrendingUp,
    accent: '#008CFF',
    visual: 'funnel',
  },
  {
    id: 'video',
    num: '07',
    tag: 'Video & Creative',
    title: 'Cinematic Reels, Motion & 3D Product Film',
    desc: 'Sharp editing, social motion graphics, advertisement production, and 3D visualization crafted to hold attention.',
    route: '/video-production',
    icon: Video,
    accent: '#64D8FF',
    visual: 'lens',
  },
  {
    id: 'cloud',
    num: '08',
    tag: 'Cloud & Cyber Security',
    title: 'Protected Infrastructure & Access Control',
    desc: 'AWS, Azure, GCP, CI/CD, backups, Row Level Security, and configuration hardening keeping platforms resilient.',
    route: '/cloud-services',
    icon: ShieldCheck,
    accent: '#00E5FF',
    visual: 'shield',
  },
  {
    id: 'growth',
    num: '09',
    tag: 'Business Growth',
    title: 'Every Layer Assembling Toward Scale',
    desc: 'When web, mobile, software, AI, and marketing move in sync, your brand builds lasting digital advantage.',
    route: '/packages',
    icon: ArrowUpRight,
    accent: '#008CFF',
    visual: 'arrow',
  },
];

function StageVisual({ visual, playing }) {
  switch (visual) {
    case 'laptop':
      return (
        <div className="relative w-full max-w-md mx-auto [perspective:1100px]">
          <div className="rounded-2xl border border-white/15 bg-[#030712] p-3 shadow-glow transform rotate-x-[4deg] -rotate-y-[6deg] hover:rotate-0 transition-transform duration-500">
            <div className="flex items-center gap-1.5 mb-2.5 px-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 text-[10px] font-mono-tech text-slatex">wireframe → ui → production</span>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-[#071426] to-[#0B1F3A] border border-cyanx/20 p-5 space-y-3">
              <div className="h-3 w-24 rounded bg-cyanx/40" />
              <div className="h-7 w-4/5 rounded bg-gradient-to-r from-ice/90 to-cyanx-soft/70" />
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[1, 2, 3].map((k) => (
                  <div key={k} className="h-16 rounded-lg bg-white/5 border border-white/10" />
                ))}
              </div>
            </div>
          </div>
          <div className="mx-auto w-[92%] h-3 rounded-b-xl bg-gradient-to-b from-silver/60 to-slate-700/60" />
        </div>
      );
    case 'phone':
      return (
        <div className="flex items-center justify-center gap-4">
          {['Shopping', 'Booking', 'CRM App'].map((lbl, idx) => (
            <div
              key={lbl}
              className={`rounded-[26px] border border-white/20 bg-[#030712] p-2 shadow-glow transition-all duration-500 ${
                idx === 1 ? 'w-36 h-64 -translate-y-2 border-cyanx/50' : 'w-28 h-52 opacity-75 hidden sm:block'
              }`}
            >
              <div className="w-12 h-1.5 rounded-full bg-white/20 mx-auto mb-3 mt-1" />
              <div className="rounded-2xl bg-gradient-to-b from-[#081A31] to-[#030712] h-[85%] p-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="font-mono-tech text-[9px] text-cyanx uppercase">{lbl}</span>
                  <div className="h-2.5 w-4/5 rounded bg-white/25" />
                  <div className="h-2 w-3/5 rounded bg-white/10" />
                </div>
                <div className="h-10 rounded-xl bg-brand-gradient opacity-80" />
              </div>
            </div>
          ))}
        </div>
      );
    case 'neural':
      return (
        <div className="relative h-60 flex items-center justify-center">
          <div className="w-40 h-40 rounded-full border border-cyanx/40 bg-[#008CFF]/10 flex items-center justify-center shadow-glow-cyan animate-pulse-glow">
            <div className="w-24 h-24 rounded-full border border-cyanx/60 bg-[#071426] flex items-center justify-center">
              <Cpu size={40} className="text-cyanx" />
            </div>
          </div>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <div
              key={deg}
              className="absolute w-3 h-3 rounded-full bg-cyanx shadow-[0_0_12px_#00E5FF]"
              style={{
                transform: `rotate(${deg}deg) translateX(108px)`,
              }}
            />
          ))}
        </div>
      );
    case 'dashboard':
      return (
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {[
            { name: 'CRM Pipeline', val: 'Leads · Quotes' },
            { name: 'ERP Modules', val: 'Stock · Purchase' },
            { name: 'HRMS Suite', val: 'Staff · Leave' },
            { name: 'Reports OS', val: 'Live SQL Views' },
          ].map((m) => (
            <div key={m.name} className="p-4 rounded-2xl border border-white/12 bg-[#071426]/90 shadow-metallic">
              <p className="font-mono-tech text-[10px] text-cyanx uppercase mb-1">Module</p>
              <p className="font-display text-sm font-bold text-ice">{m.name}</p>
              <p className="text-xs text-slatex mt-1">{m.val}</p>
            </div>
          ))}
        </div>
      );
    case 'funnel':
      return (
        <div className="max-w-md mx-auto space-y-2.5">
          {[
            { stage: 'Traffic & Discovery', w: '100%' },
            { stage: 'Content Engagement', w: '82%' },
            { stage: 'Qualified Inquiry', w: '64%' },
            { stage: 'Conversion & Delivery', w: '46%' },
            { stage: 'Reporting & Iteration', w: '34%' },
          ].map((f) => (
            <div key={f.stage}>
              <div className="flex justify-between text-[11px] text-silver mb-1">
                <span>{f.stage}</span>
                <span className="font-mono-tech text-slatex">Illustrative</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full rounded-full bg-brand-gradient" style={{ width: f.w }} />
              </div>
            </div>
          ))}
          <p className="text-[10px] text-slatex pt-1">
            * Illustrative customer journey flow. Marketing results vary and are never guaranteed.
          </p>
        </div>
      );
    case 'lens':
      return (
        <div className="relative h-60 flex items-center justify-center">
          <div className={`w-48 h-48 rounded-full border-4 border-silver/25 bg-[#030712] flex items-center justify-center shadow-glow ${playing ? 'animate-spin-slow' : ''}`}>
            <div className="w-36 h-36 rounded-full border border-cyanx/50 flex items-center justify-center bg-[radial-gradient(circle,rgba(0,229,255,0.22),transparent_70%)]">
              <div className="w-16 h-16 rounded-full bg-[#071426] border border-white/25 flex items-center justify-center">
                {playing ? <Pause size={22} className="text-cyanx" /> : <Play size={22} className="text-cyanx ml-0.5" />}
              </div>
            </div>
          </div>
        </div>
      );
    case 'shield':
      return (
        <div className="flex flex-col items-center justify-center h-60 gap-4">
          <div className="w-32 h-32 rounded-3xl rotate-45 border border-cyanx/50 bg-[#008CFF]/15 flex items-center justify-center shadow-glow-cyan">
            <ShieldCheck size={48} className="text-cyanx -rotate-45" />
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-silver mt-2">
            RLS · HTTPS · Rate Limits · Audit Trails
          </span>
        </div>
      );
    default:
      return (
        <div className="flex flex-col items-center justify-center h-60">
          <img
            src="/certwinx-logo-512.webp"
            onError={(e) => {
              e.currentTarget.src = '/certwinx-logo.png';
            }}
            alt="CertWinX Growth Architecture"
            className="h-44 w-auto object-contain drop-shadow-[0_0_32px_rgba(0,229,255,0.4)]"
          />
        </div>
      );
  }
}

export default function ScrollStory3D() {
  const { motionLevel } = useMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lensPlaying, setLensPlaying] = useState(true);
  const current = STORY_STAGES[activeIndex];
  const Icon = current.icon;

  return (
    <section
      id="story"
      className="relative py-20 lg:py-28 bg-[#030712] border-y border-white/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
      <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx block mb-3">
              // 09-Stage Digital Intelligence Story
            </span>
            <h2 className="font-display text-display-md font-bold text-ice text-balance">
              Explore Every Layer of the{' '}
              <span className="text-gradient-electric">CertWinX Ecosystem.</span>
            </h2>
          </div>
          <p className="text-sm text-slatex max-w-md">
            Jump directly to any capability below — zero forced scroll hijacking, full reduced-motion support.
          </p>
        </div>

        {/* Direct Stage Selector Pills */}
        <div className="overflow-x-auto no-scrollbar pb-2 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex items-center gap-2 shrink-0 min-w-max">
            {STORY_STAGES.map((s, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium border transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#008CFF] text-white border-[#00E5FF]/60 shadow-glow'
                      : 'bg-white/[0.04] text-silver border-white/10 hover:border-cyanx/40 hover:text-ice'
                  }`}
                >
                  <span className="font-mono-tech text-[10px] opacity-80">{s.num}</span>
                  <span>{s.tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Viewport */}
        <div className="rounded-3xl surface-metallic p-6 sm:p-10 lg:p-14 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
              <Icon size={14} className="text-cyanx" />
              <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyanx-soft">
                Stage {current.num} · {current.tag}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-4xl font-bold text-ice leading-tight">
              {current.title}
            </h3>

            <p className="text-sm sm:text-base text-silver leading-relaxed max-w-xl">
              {current.desc}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={current.route}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 transition-opacity"
              >
                <span>Explore {current.tag}</span>
                <ArrowUpRight size={15} />
              </Link>
              {current.visual === 'lens' && (
                <button
                  onClick={() => setLensPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 bg-white/5 text-sm text-ice hover:bg-white/10"
                >
                  {lensPlaying ? <Pause size={14} /> : <Play size={14} />}
                  <span>{lensPlaying ? 'Pause Reel Motion' : 'Play Reel Motion'}</span>
                </button>
              )}
            </div>
          </div>

          <div
            className="lg:col-span-6"
            onClick={() => current.visual === 'lens' && setLensPlaying((p) => !p)}
          >
            <StageVisual visual={current.visual} playing={lensPlaying && motionLevel > 0} />
          </div>
        </div>
      </div>
    </section>
  );
}
