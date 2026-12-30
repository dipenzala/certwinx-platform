import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, CheckCircle2, ArrowLeft } from 'lucide-react';
import { INDUSTRIES } from '../data/industries';
import { SERVICE_CATEGORIES } from '../data/catalog';

export default function Industries() {
  const { slug } = useParams();
  const [selectedSlug, setSelectedSlug] = useState(slug || INDUSTRIES[0].slug);

  if (slug) {
    const ind = INDUSTRIES.find((i) => i.slug === slug);
    if (!ind) {
      return (
        <div className="min-h-screen bg-[#030712] text-ice pt-36 pb-20 text-center px-6">
          <h1 className="font-display text-3xl font-bold">Industry not found</h1>
          <Link to="/industries" className="inline-block mt-6 px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold">All Industries</Link>
        </div>
      );
    }

    const recommended = SERVICE_CATEGORIES.filter((c) => ind.services.includes(c.slug));

    return (
      <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
        <Helmet>
          <title>{ind.name} Digital Solutions — CertWinX</title>
          <meta name="description" content={ind.summary} />
        </Helmet>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
          <Link to="/industries" className="inline-flex items-center gap-1.5 text-xs text-cyanx hover:underline">
            <ArrowLeft size={14} /> All 17 Industries
          </Link>
          <div className="rounded-3xl surface-metallic p-6 sm:p-10 space-y-6">
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-cyanx">Industry Solutions</span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-ice">{ind.name}</h1>
            <p className="text-base text-silver leading-relaxed">{ind.summary}</p>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <h2 className="font-mono-tech text-[10px] uppercase text-amber-300 mb-3">Common Bottlenecks</h2>
                <ul className="space-y-2 text-sm text-silver">
                  {ind.challenges.map((c) => <li key={c}>• {c}</li>)}
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-cyanx/25">
                <h2 className="font-mono-tech text-[10px] uppercase text-cyanx mb-3">Recommended Solutions</h2>
                <ul className="space-y-2 text-sm text-ice">
                  {ind.solutions.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="text-cyanx shrink-0 mt-0.5" /> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              {recommended.map((c) => (
                <Link key={c.slug} to={c.route} className="px-4 py-2 rounded-full bg-white/10 hover:bg-[#008CFF] text-xs font-semibold text-ice inline-flex items-center gap-1">
                  {c.name} <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const active = INDUSTRIES.find((i) => i.slug === selectedSlug) || INDUSTRIES[0];

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>Industries We Serve — CertWinX</title>
        <meta name="description" content="Explore tailored digital solutions across 17 sectors including healthcare, education, real estate, e-commerce, restaurants, manufacturing, and startups." />
      </Helmet>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">
            // 17 Industry Sectors
          </span>
          <h1 className="font-display text-display-lg font-bold text-ice mt-2.5">
            Industry Solution Explorer
          </h1>
          <p className="text-sm text-slatex mt-2 max-w-2xl">
            Tailored technology architectures mapped to operational realities across 17 verticals.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 flex flex-wrap gap-2 content-start">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.slug}
                onClick={() => setSelectedSlug(ind.slug)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold border transition-all ${
                  selectedSlug === ind.slug
                    ? 'bg-[#008CFF] text-white border-cyanx/60 shadow-glow'
                    : 'bg-white/[0.04] text-silver border-white/10 hover:border-cyanx/40'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-3xl surface-metallic p-6 sm:p-10 space-y-5">
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-cyanx">Selected Vertical</span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-ice">{active.name}</h2>
            <p className="text-sm text-silver leading-relaxed">{active.summary}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#030712]/60 border border-white/10">
                <p className="font-mono-tech text-[10px] uppercase text-amber-300 mb-2">Key Challenges</p>
                <ul className="space-y-1.5 text-xs text-silver">
                  {active.challenges.map((c) => <li key={c}>• {c}</li>)}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-[#030712]/60 border border-cyanx/25">
                <p className="font-mono-tech text-[10px] uppercase text-cyanx mb-2">Solutions</p>
                <ul className="space-y-1.5 text-xs text-ice">
                  {active.solutions.map((s) => <li key={s}>✓ {s}</li>)}
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to={`/industries/${active.slug}`} className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">
                Open {active.name} Page <ArrowUpRight size={14} />
              </Link>
              <Link to={`/contact?service=${encodeURIComponent(`${active.name} Digital Solution`)}`} className="px-5 py-2.5 rounded-full border border-white/20 text-xs text-ice">
                Discuss Project
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
