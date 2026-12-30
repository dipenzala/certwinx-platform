import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight } from 'lucide-react';
import { CONCEPT_PORTFOLIO } from '../data/content';

export default function CaseStudies() {
  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>Case Studies — CertWinX</title>
        <meta name="description" content="Verified project case studies will be published here as client approvals are completed. Explore concept demonstrations in the meantime." />
      </Helmet>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">
            // Verified Outcomes
          </span>
          <h1 className="font-display text-display-lg font-bold text-ice mt-2.5">Case Studies</h1>
          <p className="text-sm text-silver mt-3 max-w-2xl">
            We publish client case studies strictly with explicit client approval and verified numbers. Currently no verified client case studies are published — explore our clearly labeled Concept Demonstrations below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {CONCEPT_PORTFOLIO.map((p) => (
            <Link key={p.slug} to={`/portfolio/${p.slug}`} className="rounded-3xl surface-metallic p-6 hover:border-cyanx/40 transition-colors">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-[10px] font-mono-tech uppercase text-amber-300">
                Concept Demonstration
              </span>
              <h2 className="font-display text-xl font-bold text-ice mt-3">{p.title}</h2>
              <p className="text-xs text-slatex mt-2 leading-relaxed">{p.solution}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyanx">
                Open Architecture <ArrowUpRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
