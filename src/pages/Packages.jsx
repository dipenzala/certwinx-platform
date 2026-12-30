import React, { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Check, ArrowUpRight, Scale, Plus, Box } from 'lucide-react';
import { PACKAGES, PACKAGE_CATEGORIES, PRICING_DISCLOSURE } from '../data/catalog';
import { formatINR, calculateGST } from '../lib/constants';
import { useProjectCart } from '../context/ProjectCartContext';

const PackageHolo3D = lazy(() => import('../experience/scenes/PackageHolo3D'));

const HOLO_TIERS = [
  { id: 'starter', label: 'Starter', name: 'Starter Website', price: 9999, slug: 'starter-website', desc: 'Compact crystal cube' },
  { id: 'business', label: 'Business', name: 'Business Website', price: 24999, slug: 'business-website', desc: 'Layered tech structure' },
  { id: 'premium', label: 'Premium', name: 'Premium Website', price: 49999, slug: 'premium-website', desc: 'Rotating intelligence reactor' },
  { id: 'elite', label: 'Elite 3D', name: 'Elite 3D Experience', price: 99999, slug: 'elite-3d-experience', desc: 'Metallic energy core' },
  { id: 'enterprise', label: 'Enterprise', name: 'Enterprise Experience', price: 199999, slug: 'enterprise-experience', desc: 'Digital ecosystem' },
];

export default function Packages() {
  const [activeCat, setActiveCat] = useState('website');
  const [showGst, setShowGst] = useState(true);
  const [holoTier, setHoloTier] = useState('premium');
  const [show3D, setShow3D] = useState(true);
  const { compareSlugs, toggleCompare, clearCompare } = useProjectCart();

  const filtered = PACKAGES.filter((p) => p.category === activeCat);
  const activeHolo = HOLO_TIERS.find((h) => h.id === holoTier) || HOLO_TIERS[2];

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-28">
      <Helmet>
        <title>Packages & Transparent INR Pricing — CertWinX</title>
        <meta
          name="description"
          content="Explore editable starting proposals for websites, e-commerce, mobile apps, AI solutions, CRM/ERP software, digital marketing, SEO, branding, video editing, and all-in-one bundles."
        />
        <link rel="canonical" href="https://www.certwinx.com/packages" />
      </Helmet>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx">
              // Editable Pricing Proposals (INR)
            </span>
            <h1 className="font-display text-display-lg font-bold text-ice mt-2.5">
              Packages Built to Scale With You
            </h1>
            <p className="text-xs sm:text-sm text-slatex mt-3 leading-relaxed">{PRICING_DISCLOSURE}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <label className="inline-flex items-center gap-2 text-xs text-silver px-3.5 py-2 rounded-full border border-white/15 bg-white/5 cursor-pointer">
              <input
                type="checkbox"
                checked={showGst}
                onChange={(e) => setShowGst(e.target.checked)}
              />
              <span>Show 18% GST Breakdown</span>
            </label>
            <Link
              to="/build-your-package"
              className="px-4 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Plus size={14} /> Build Your Own
            </Link>
          </div>
        </div>

        {/* 3D Holographic Product Configurator */}
        <div className="mb-10 rounded-3xl border border-[#00E5FF]/25 bg-gradient-to-br from-[#071426]/90 to-[#020305] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#00E5FF] inline-flex items-center gap-1.5">
              <Box size={13} /> Holographic 3D Package Configurator
            </span>
            <button
              type="button"
              onClick={() => setShow3D((v) => !v)}
              className="text-[11px] text-slate-300 hover:text-white underline"
            >
              {show3D ? 'Switch to Table Only' : 'Show 3D Configurator'}
            </button>
          </div>
          {show3D && (
            <div className="grid md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5">
                <Suspense fallback={<div className="h-[220px] rounded-2xl bg-[#020305] border border-white/10" />}>
                  <PackageHolo3D tier={holoTier} />
                </Suspense>
              </div>
              <div className="md:col-span-7 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {HOLO_TIERS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setHoloTier(t.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                        holoTier === t.id ? 'bg-[#005FFF] border-[#00E5FF] text-white' : 'bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">{activeHolo.name}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">3D Artifact: {activeHolo.desc}</p>
                  <p className="font-display text-3xl font-bold text-[#00E5FF] mt-2">
                    {formatINR(activeHolo.price)}{activeHolo.id === 'enterprise' ? '+' : ''}
                    <span className="text-xs text-slate-400 font-normal ml-1.5">+ GST (editable proposal)</span>
                  </p>
                </div>
                <Link to={`/packages/${activeHolo.slug}`} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold">
                  Inspect {activeHolo.label} Scope <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Category Tabs */}
        <div className="overflow-x-auto no-scrollbar pb-2 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex items-center gap-2 shrink-0 min-w-max">
            {PACKAGE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCat(c.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all whitespace-nowrap ${
                  activeCat === c.id
                    ? 'bg-[#008CFF] text-white border-cyanx/60 shadow-glow'
                    : 'bg-white/[0.04] text-silver border-white/10 hover:border-cyanx/40'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((pkg) => {
            const isCompared = compareSlugs.includes(pkg.slug);
            const gstInfo = pkg.basePrice ? calculateGST({ subtotal: pkg.basePrice, gstRate: 18 }) : null;
            return (
              <div
                key={pkg.slug}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between border transition-all ${
                  pkg.isPopular
                    ? 'bg-gradient-to-b from-[#0B2649] to-[#071426] border-cyanx/60 shadow-glow'
                    : 'surface-metallic'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-cyanx">
                      {pkg.billingCycle === 'monthly'
                        ? 'Monthly Retainer'
                        : pkg.billingCycle === 'custom'
                          ? 'Custom Scope'
                          : 'One-Time Project'}
                    </span>
                    {pkg.isPopular && (
                      <span className="px-2.5 py-0.5 rounded-full bg-brand-gradient text-[10px] font-semibold text-white">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-bold text-ice">{pkg.name}</h2>
                  <p className="text-xs text-slatex mt-1">{pkg.subtitle}</p>

                  <div className="mt-5">
                    <p className="font-display text-3xl font-bold text-ice">
                      {pkg.basePrice ? `${formatINR(pkg.basePrice)}${pkg.priceSuffix}` : 'Custom Quote'}
                    </p>
                    {showGst && gstInfo && (
                      <p className="text-[11px] font-mono-tech text-cyanx-soft mt-1">
                        + 18% GST ({formatINR(gstInfo.totalTax)}) = {formatINR(gstInfo.grandTotal)}
                      </p>
                    )}
                    {pkg.timeline && (
                      <p className="text-[11px] text-slatex mt-1">Est. timeline: {pkg.timeline}</p>
                    )}
                  </div>

                  <ul className="mt-5 space-y-2 text-xs text-silver">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check size={14} className="text-cyanx shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to={`/packages/${pkg.slug}`}
                      className="py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold text-center"
                    >
                      Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleCompare(pkg.slug)}
                      className={`py-2.5 rounded-full border text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors ${
                        isCompared
                          ? 'border-cyanx bg-[#008CFF]/25 text-ice'
                          : 'border-white/15 bg-white/5 text-silver hover:text-ice'
                      }`}
                    >
                      <Scale size={12} /> {isCompared ? 'Added' : 'Compare'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sticky Comparison Bar (Up to 4 packages) */}
      {compareSlugs.length > 0 && (
        <div className="fixed bottom-16 lg:bottom-6 left-1/2 -translate-x-1/2 z-[460] w-[calc(100%-24px)] max-w-2xl">
          <div className="rounded-2xl bg-[#071426]/95 backdrop-blur-xl border border-cyanx/50 shadow-glow-lg px-4 py-3 flex items-center justify-between gap-3">
            <div className="text-xs text-ice">
              <strong className="text-cyanx">{compareSlugs.length}/4</strong> selected for comparison
            </div>
            <div className="flex items-center gap-2">
              <button onClick={clearCompare} className="text-xs text-slatex hover:text-ice px-2">
                Clear
              </button>
              <Link
                to="/compare-packages"
                className="px-4 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                Compare Now <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
