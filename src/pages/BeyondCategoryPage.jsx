import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, CheckCircle2, Sparkles, Layers } from 'lucide-react';
import { BEYOND_CATEGORIES, ALL_BEYOND_SERVICES, BEYOND_PACKAGES } from '../data/catalogBeyond';
import { formatINR } from '../lib/constants';

export default function BeyondCategoryPage({ categorySlug }) {
  const cat = BEYOND_CATEGORIES.find((c) => c.slug === categorySlug) || BEYOND_CATEGORIES[0];
  const services = ALL_BEYOND_SERVICES.filter((s) => s.categorySlug === cat.slug);
  const pkgMatchKey =
    cat.slug === 'website-development' ? 'website'
    : cat.slug === 'ecommerce-development' ? 'ecommerce'
    : cat.slug === 'app-development' ? 'mobile'
    : cat.slug === 'software-development' ? 'software'
    : cat.slug === 'artificial-intelligence' || cat.slug === 'business-automation' ? 'ai'
    : cat.slug === 'digital-marketing' ? 'marketing'
    : cat.slug === 'seo' ? 'seo'
    : cat.slug === 'branding' || cat.slug === 'graphic-design' ? 'branding'
    : cat.slug === 'video-production' ? 'video'
    : cat.slug === 'cloud-infrastructure' || cat.slug === 'cyber-security' ? 'cloud'
    : cat.slug === 'maintenance-support' ? 'maintenance'
    : 'bundle';
  const relPackages = BEYOND_PACKAGES.filter((p) => p.category === pkgMatchKey).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet>
        <title>{`${cat.name} — CertWinX`}</title>
        <meta name="description" content={cat.tagline} />
      </Helmet>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 01 Hero */}
        <section className="rounded-3xl bg-gradient-to-br from-[#071426] via-[#030712] to-[#020305] border border-white/10 p-6 sm:p-10 lg:p-14 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tech text-cyanx uppercase tracking-[0.2em]">
            <Link to="/services" className="hover:underline">Services</Link>
            <span>/</span>
            <span>{cat.name}</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-[1.02]">
            {cat.name}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">{cat.summary}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to="/project-studio" className="px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold inline-flex items-center gap-2">
              Plan in Project Studio <ArrowUpRight size={15} />
            </Link>
            <Link to="/contact" className="px-6 py-3 rounded-full border border-white/20 text-sm text-ice hover:bg-white/10">
              Request Proposal
            </Link>
            <span className="text-xs font-mono-tech text-slate-400">
              Starting proposals from <strong className="text-cyanx">{formatINR(cat.startingPrice)}{cat.billingSuffix || ''}</strong>
            </span>
          </div>
        </section>

        {/* 02 Service Variations Grid */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-cyanx flex items-center gap-1.5">
                <Layers size={13} /> {services.length} Dedicated Service Pages
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">Explore {cat.name} Capabilities</h2>
            </div>
            <Link to="/demos" className="text-xs text-[#9EE8FF] hover:underline inline-flex items-center gap-1">Interactive Software Demos <ArrowUpRight size={13} /></Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="group rounded-3xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-5 flex flex-col justify-between transition-all">
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono-tech text-[10px] text-slate-400">
                    <span>{String(s.order).padStart(2, '0')}</span>
                    <span className="text-cyanx">{s.timeline}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-cyanx transition-colors">{s.name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{s.summary}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-mono-tech text-slate-200">{formatINR(s.startingPrice)}{s.billingSuffix}</span>
                  <span className="text-[#9EE8FF] inline-flex items-center gap-1">View Scope <ArrowUpRight size={13} /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 03 Delivery Methodology */}
        <section className="rounded-3xl bg-[#030712] border border-white/10 p-6 sm:p-10 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Structured Delivery Methodology</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ['01 Discovery', 'Clarify goals, user roles, integrations, and written scope boundaries.'],
              ['02 Design & Architecture', 'Wireframes, design system tokens, database schemas, and approval gates.'],
              ['03 Engineering & QA', 'Modular builds tested across desktop, laptop, tablet, and mobile viewports.'],
              ['04 Launch & Support', 'Clean deployment, handover docs, analytics, and optional AMC care.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-[#071426] border border-white/10 p-4 space-y-1.5">
                <CheckCircle2 size={16} className="text-cyanx" />
                <h3 className="font-display text-sm font-bold text-white">{t}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 Relevant Packages */}
        {relPackages.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-cyanx">Editable Baseline Proposals</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">Related Packages</h2>
              </div>
              <Link to="/packages" className="text-xs text-[#9EE8FF] hover:underline">All 54 Packages →</Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relPackages.map((p) => (
                <div key={p.id} className="rounded-3xl bg-[#071426] border border-white/10 p-5 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">{p.name}</h3>
                    <p className="font-mono-tech text-2xl font-bold text-cyanx mt-1">
                      {formatINR(p.price)}<span className="text-xs text-slate-400 font-normal">/{p.billing === 'monthly' ? 'mo' : 'one-time'}</span>
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                      {p.features.map((f) => <li key={f} className="flex items-start gap-1.5"><span className="text-cyanx">•</span>{f}</li>)}
                    </ul>
                  </div>
                  <Link to={`/packages/${p.category}/${p.slug}`} className="w-full py-2 rounded-full border border-[#00E5FF]/40 text-center text-xs font-semibold text-[#9EE8FF] hover:bg-[#005FFF] hover:text-white transition-colors">
                    Configure Proposal
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 05 CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-[#005FFF]/25 via-[#071426] to-[#00E5FF]/15 border border-[#00E5FF]/35 p-8 sm:p-10 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-cyanx inline-flex items-center gap-1.5"><Sparkles size={12} /> Ready to Scope</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Need a tailored {cat.shortName} quote?</h2>
            <p className="text-xs sm:text-sm text-slate-300">Use our Project Studio or talk directly with the CertWinX engineering team.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link to="/cost-calculator" className="px-5 py-3 rounded-full bg-brand-gradient text-white text-xs font-semibold">Launch Cost Calculator</Link>
            <Link to="/contact" className="px-5 py-3 rounded-full border border-white/25 text-white text-xs font-semibold">Talk to Us</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
