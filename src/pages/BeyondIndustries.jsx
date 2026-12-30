import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { INDUSTRIES_BEYOND } from '../data/industriesBeyond';

export default function BeyondIndustries() {
  const { slug } = useParams();
  const [sector, setSector] = useState('All');
  const active = INDUSTRIES_BEYOND.find((i) => i.slug === slug);

  if (active) {
    return (
      <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
        <Helmet>
          <title>{`${active.name} Digital Solutions — CertWinX`}</title>
          <meta name="description" content={active.summary} />
        </Helmet>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <Link to="/industries" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyanx mb-3"><ArrowLeft size={13} /> All 30 Industries</Link>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-cyanx">{active.sector} · Industry Blueprint</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-1">{active.name}</h1>
            <p className="text-base text-slate-300 mt-3 max-w-2xl leading-relaxed">{active.summary}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#071426] border border-white/10 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2"><AlertCircle size={16} className="text-amber-300" /> Typical Bottlenecks</h2>
              <ul className="space-y-2 text-sm text-slate-300">{active.challenges.map((c) => <li key={c}>• {c}</li>)}</ul>
            </div>
            <div className="rounded-3xl bg-[#071426] border border-[#00E5FF]/30 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2"><CheckCircle2 size={16} className="text-cyanx" /> Recommended CertWinX Solutions</h2>
              <ul className="space-y-2 text-sm text-slate-200">{active.solutions.map((s) => <li key={s}>• {s}</li>)}</ul>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to={`/demos/${active.demoSlug}`} className="px-6 py-3 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">Try Related Demo <ArrowUpRight size={14} /></Link>
            <Link to="/project-studio" className="px-6 py-3 rounded-full border border-[#00E5FF]/40 text-xs text-[#9EE8FF]">Configure Stack in Studio</Link>
            <Link to="/contact" className="px-6 py-3 rounded-full border border-white/20 text-xs text-ice">Schedule Discovery</Link>
          </div>
          <p className="text-[11px] text-slate-400">Note: Industry pages describe solution capabilities without implying unverified prior offices or named clients.</p>
        </div>
      </div>
    );
  }

  const sectors = ['All', ...new Set(INDUSTRIES_BEYOND.map((i) => i.sector))];
  const visible = sector === 'All' ? INDUSTRIES_BEYOND : INDUSTRIES_BEYOND.filter((i) => i.sector === sector);

  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet>
        <title>30 Industry Solutions — CertWinX</title>
        <meta name="description" content="Explore tailored digital transformation blueprints across 30 industries." />
      </Helmet>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">30 Industry Experiences</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-1">Industries We Engineer For</h1>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {sectors.map((s) => (
            <button key={s} type="button" onClick={() => setSector(s)} className={`px-3.5 py-1.5 rounded-full text-xs border ${sector === s ? 'bg-[#005FFF] border-[#00E5FF]/60 text-white' : 'border-white/10 text-slate-300 bg-[#071426]'}`}>{s}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((ind) => (
            <Link key={ind.slug} to={`/industries/${ind.slug}`} className="group rounded-3xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-5 flex flex-col justify-between transition-all">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: ind.color }}>{ind.sector}</span>
                <h2 className="font-display text-lg font-bold text-white mt-1 group-hover:text-cyanx transition-colors">{ind.name}</h2>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{ind.summary}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#9EE8FF]">
                <span>Explore Blueprint</span><ArrowUpRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
