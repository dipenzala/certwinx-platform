import React, { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, Smartphone, Cpu, Video, Layers, ShieldCheck, TrendingUp } from 'lucide-react';
import { StaticShowcaseFallback } from '../../experience/core/WebGLFallback';

const LaptopScene = lazy(() => import('../../experience/scenes/LaptopScene'));
const PhoneExplodedScene = lazy(() => import('../../experience/scenes/PhoneExplodedScene'));
const NeuralBrainScene = lazy(() => import('../../experience/scenes/NeuralBrainScene'));
const CinemaLensScene = lazy(() => import('../../experience/scenes/CinemaLensScene'));

const SCENES = [
  {
    id: 'laptop',
    num: '01',
    tag: 'Website Workstation',
    title: 'Interactive 3D Laptop Assembly',
    desc: 'Rotate the brushed-aluminum workstation, adjust the physical hinge, and toggle between Wireframe, UI System, E-Commerce, and 3D Flagship builds.',
    route: '/website-development',
    icon: Globe,
  },
  {
    id: 'phone',
    num: '02',
    tag: 'Exploded Smartphone',
    title: 'Every Internal Layer Separated',
    desc: 'Scrub the explode slider to inspect optical glass, OLED display, titanium frame, battery, PCB board, triple camera array, and switch demo apps.',
    route: '/app-development',
    icon: Smartphone,
  },
  {
    id: 'neural',
    num: '03',
    tag: 'AI Neural Brain',
    title: 'Illuminated Intelligence Pathways',
    desc: 'Switch regions to illuminate Chatbot, Automation, AI Voice, AI Analytics, and AI CRM neural networks powered by server-side grounding.',
    route: '/ai-solutions',
    icon: Cpu,
  },
  {
    id: 'lens',
    num: '04',
    tag: 'Cinema Camera Lens',
    title: 'Aperture Blades & Optical Glass',
    desc: 'Open and close the mechanical iris blades on our procedural cinema lens representing reels, motion graphics, ads, and 3D product film.',
    route: '/video-production',
    icon: Video,
  },
  {
    id: 'city',
    num: '05',
    tag: 'CertWinX City',
    title: 'Explore 12 Interactive Tech Towers',
    desc: 'Launch the full-viewport procedural 3D skyline with orbit controls, building fly-to camera choreography, and guided tour mode.',
    route: '/experience',
    icon: Layers,
  },
];

export default function ScrollStory3D() {
  const [active, setActive] = useState('laptop');
  const current = SCENES.find((s) => s.id === active) || SCENES[0];
  const Icon = current.icon;

  return (
    <section id="story" className="relative py-20 lg:py-28 bg-[#020305] border-y border-white/10 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />
      <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#00E5FF] block mb-3">
              // Real-Time 3D Exhibition Rooms
            </span>
            <h2 className="font-display text-display-md font-bold text-white text-balance">
              Inspect Our Engineering{' '}
              <span className="text-gradient-electric">Inside Real 3D Space.</span>
            </h2>
          </div>
          <Link
            to="/experience"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold shadow-glow self-start lg:self-auto"
          >
            Enter CertWinX City <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Scene Switcher Pills */}
        <div className="overflow-x-auto no-scrollbar pb-2 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex items-center gap-2 shrink-0 min-w-max">
            {SCENES.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all whitespace-nowrap ${
                  active === s.id
                    ? 'bg-[#005FFF] text-white border-[#00E5FF]/70 shadow-glow'
                    : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-[#00E5FF]/40'
                }`}
              >
                <span className="font-mono-tech text-[10px] opacity-80">{s.num}</span>
                <span>{s.tag}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Exhibition Stage */}
        <div className="rounded-3xl border border-white/12 bg-gradient-to-br from-[#071426]/85 via-[#030712]/90 to-[#001C38]/65 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
              <Icon size={14} className="text-[#00E5FF]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#DDEBFF]">
                Room {current.num} · {current.tag}
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
              {current.title}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">{current.desc}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to={current.route}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-gradient text-white text-xs font-semibold shadow-glow"
              >
                <span>Open {current.tag}</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1"><TrendingUp size={12} className="text-[#00E5FF]" /> Drag to orbit</span>
              <span className="inline-flex items-center gap-1"><ShieldCheck size={12} className="text-[#00E5FF]" /> Adaptive GPU tier</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<StaticShowcaseFallback title={`Loading ${current.tag}...`} />}>
              {active === 'laptop' && <LaptopScene />}
              {active === 'phone' && <PhoneExplodedScene />}
              {active === 'neural' && <NeuralBrainScene />}
              {active === 'lens' && <CinemaLensScene />}
              {active === 'city' && (
                <div className="relative h-[340px] sm:h-[400px] rounded-3xl border border-[#00E5FF]/35 bg-[radial-gradient(circle_at_50%_55%,rgba(0,168,255,0.28),#020305_72%)] flex flex-col items-center justify-center p-8 text-center">
                  <img
                    src="/certwinx-logo-512.webp"
                    alt="CertWinX City"
                    className="h-28 w-auto object-contain mb-5 drop-shadow-[0_0_32px_rgba(0,229,255,0.5)]"
                  />
                  <h4 className="font-display text-2xl font-bold text-white">Launch Full-Screen 3D Skyline</h4>
                  <p className="text-xs text-slate-300 mt-2 max-w-sm">
                    12 clickable towers, orbit controls, guided tour, and fly-to camera transitions.
                  </p>
                  <Link
                    to="/experience"
                    className="mt-6 px-7 py-3 rounded-full bg-brand-gradient text-white text-xs font-semibold shadow-glow inline-flex items-center gap-2"
                  >
                    Enter CertWinX City <ArrowUpRight size={14} />
                  </Link>
                </div>
              )}
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
