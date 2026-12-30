import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Sparkles, MessageSquare } from 'lucide-react';
import { useExperience } from '../experience/core/ExperienceContext';
import { StaticShowcaseFallback } from '../experience/core/WebGLFallback';

const HeroWinxScene = lazy(() => import('../experience/scenes/HeroWinxScene'));

const POSES = [
  { id: 'idle', label: 'Idle', desc: 'Breathing stance with smooth cursor eye tracking.' },
  { id: 'greeting', label: 'Greeting', desc: 'Elevated welcoming posture for new visitors.' },
  { id: 'presenting', label: 'Project Holo', desc: 'Presents a holographic project interface.' },
  { id: 'services', label: 'Tech Orbit', desc: 'Highlights orbiting digital service symbols.' },
  { id: 'thinking', label: 'Thinking', desc: 'Attentive analysis pose used during AI replies.' },
  { id: 'listening', label: 'Listening', desc: 'Focused tilt activated when WinX AI drawer opens.' },
];

export default function ExperienceRobot() {
  const { winxState, setWinxState, sound } = useExperience();

  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet>
        <title>WINX 3D AI Brand Ambassador — CertWinX</title>
        <meta name="description" content="Interact with WINX, the procedural 3D humanoid AI brand ambassador of CertWinX." />
      </Helmet>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-5">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">3D Experience · /experience/robot</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">Meet WINX</h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Our procedural articulated Three.js ambassador — engineered with ceramic armor panels, titanium joints, blinking cursor-tracking optics, chest CertWinX emblem, and state-driven gestures.
          </p>

          <div className="grid grid-cols-2 gap-2">
            {POSES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => { setWinxState(p.id); sound?.playConfirm?.(); }}
                className={`text-left p-3 rounded-2xl border transition-all ${
                  winxState === p.id ? 'bg-[#005FFF]/30 border-[#00E5FF] text-white' : 'bg-[#071426] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                <div className="font-display text-xs font-bold">{p.label}</div>
                <div className="text-[10.5px] text-slate-400 mt-0.5 leading-snug">{p.desc}</div>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => window.openWinXAI?.()}
              className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <MessageSquare size={14} /> Open WinX AI Consultant
            </button>
            <Link to="/experience/planet" className="px-5 py-2.5 rounded-full border border-white/20 text-xs text-ice inline-flex items-center gap-1">
              <Sparkles size={13} className="text-cyanx" /> Digital Planet
            </Link>
            <Link to="/contact" className="px-5 py-2.5 rounded-full border border-[#00E5FF]/40 text-xs text-[#9EE8FF] inline-flex items-center gap-1">
              Build Custom 3D <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-[#030712] border border-[#00E5FF]/25 p-2 sm:p-4">
          <Suspense fallback={<StaticShowcaseFallback title="Initializing WINX..." />}>
            <HeroWinxScene />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
