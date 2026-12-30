import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CONCEPT_PORTFOLIO } from '../data/content';

export default function Portfolio() {
  const { slug } = useParams();
  const [filter, setFilter] = useState('All');

  if (slug) {
    const project = CONCEPT_PORTFOLIO.find((p) => p.slug === slug);
    if (!project) {
      return (
        <div className="min-h-screen bg-[#030712] text-ice pt-36 pb-20 text-center px-6">
          <h1 className="font-display text-3xl font-bold">Project not found</h1>
          <Link to="/portfolio" className="inline-block mt-6 px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold">Back to Portfolio</Link>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
        <Helmet>
          <title>{project.title} — CertWinX Concept Showcase</title>
        </Helmet>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
          <Link to="/portfolio" className="inline-flex items-center gap-1.5 text-xs text-cyanx hover:underline">
            <ArrowLeft size={14} /> All Projects
          </Link>
          <div className="rounded-3xl surface-metallic p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 font-mono-tech text-[10px] uppercase text-amber-300">
                Concept Demonstration
              </span>
              <span className="font-mono-tech text-[10px] uppercase text-slatex">{project.industry} · {project.category}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-ice">{project.title}</h1>
            <p className="text-xs text-slatex">{project.verifiedResults}</p>

            {/* Interactive Device Frame Mockup */}
            <div className="rounded-2xl border border-white/15 bg-[#030712] p-5 sm:p-8 shadow-glow">
              <div className="flex items-center gap-1.5 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-3 font-mono-tech text-[10px] text-slatex">{project.slug}.certwinx.concept</span>
              </div>
              <div className="rounded-xl p-6 sm:p-10 bg-gradient-to-br from-[#071426] to-[#0B2344] border border-cyanx/25">
                <p className="font-display text-xl sm:text-2xl font-bold text-ice mb-2">{project.category}</p>
                <div className="grid sm:grid-cols-3 gap-3 mt-5">
                  {project.highlights.map((h) => (
                    <div key={h} className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-cyanx-soft">
                      {h}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <h2 className="font-mono-tech text-[10px] uppercase text-cyanx mb-2">Challenge</h2>
                <p className="text-sm text-silver leading-relaxed">{project.challenge}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <h2 className="font-mono-tech text-[10px] uppercase text-cyanx mb-2">Architecture Solution</h2>
                <p className="text-sm text-silver leading-relaxed">{project.solution}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <h3 className="font-display text-sm font-bold text-ice mb-3">Delivery Scope</h3>
                <ul className="space-y-2 text-xs text-silver">
                  {project.scope.map((s) => (
                    <li key={s} className="flex items-center gap-2"><CheckCircle2 size={14} className="text-cyanx" /> {s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-ice mb-3">Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-silver">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <Link
                to={`/contact?service=${encodeURIComponent(`Similar project to ${project.title}`)}`}
                className="px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold inline-flex items-center gap-2 shadow-glow"
              >
                Start a Similar Project <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const industries = ['All', ...new Set(CONCEPT_PORTFOLIO.map((p) => p.industry))];
  const visible = filter === 'All' ? CONCEPT_PORTFOLIO : CONCEPT_PORTFOLIO.filter((p) => p.industry === filter);

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>Portfolio & Concept Showcase — CertWinX</title>
        <meta name="description" content="Explore CertWinX concept demonstrations across 3D web experiences, CRM/ERP software, mobile apps, and AI assistants." />
      </Helmet>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">
          // Our Work & Demonstrations
        </span>
        <h1 className="font-display text-display-lg font-bold text-ice mt-2.5">
          Architecture Showcase
        </h1>
        <p className="text-sm text-slatex mt-3 max-w-2xl">
          Every demonstration below is explicitly labeled as a Concept Project until client-approved live case studies are published via Admin CMS. Zero fabricated reviews or fake metrics.
        </p>

        <div className="flex flex-wrap gap-2 mt-8 mb-10">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setFilter(ind)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border ${
                filter === ind ? 'bg-[#008CFF] text-white border-cyanx/60' : 'bg-white/[0.04] text-silver border-white/10'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 [perspective:1200px]">
          {visible.map((proj) => (
            <Link
              key={proj.slug}
              to={`/portfolio/${proj.slug}`}
              data-cursor-label="VIEW PROJECT"
              className="group rounded-3xl surface-metallic p-7 hover:border-cyanx/50 hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 font-mono-tech text-[10px] uppercase text-amber-300">
                    Concept Demonstration
                  </span>
                  <span className="font-mono-tech text-[10px] text-slatex">{proj.industry}</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-ice group-hover:text-cyanx transition-colors">
                  {proj.title}
                </h2>
                <p className="text-xs sm:text-sm text-silver mt-3 leading-relaxed">{proj.challenge}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slatex">{proj.techStack.slice(0, 3).join(' · ')}</span>
                <span className="text-xs font-semibold text-cyanx inline-flex items-center gap-1">
                  Inspect <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
