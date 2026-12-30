import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { X, Check } from 'lucide-react';
import { PACKAGES, PRICING_DISCLOSURE } from '../data/catalog';
import { formatINR } from '../lib/constants';
import { useProjectCart } from '../context/ProjectCartContext';

export default function ComparePackages() {
  const { compareSlugs, toggleCompare, clearCompare } = useProjectCart();
  const selected = PACKAGES.filter((p) => compareSlugs.includes(p.slug));

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>Compare Packages — CertWinX</title>
      </Helmet>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-cyanx">
              // Side-by-Side Comparison
            </span>
            <h1 className="font-display text-display-md font-bold text-ice mt-2">
              Compare Selected Packages ({selected.length}/4)
            </h1>
          </div>
          {selected.length > 0 && (
            <button onClick={clearCompare} className="text-xs text-slatex hover:text-ice underline">
              Clear All
            </button>
          )}
        </div>

        {selected.length === 0 ? (
          <div className="rounded-3xl surface-metallic p-12 text-center">
            <p className="text-sm text-silver mb-5">Select up to 4 packages from our pricing catalog to compare side-by-side.</p>
            <Link to="/packages" className="px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold">
              Browse Packages
            </Link>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-3xl surface-metallic p-4 sm:p-6">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-4 text-xs font-mono-tech uppercase text-slatex w-44">Attribute</th>
                    {selected.map((p) => (
                      <th key={p.slug} className="p-4 align-top">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display text-base font-bold text-ice">{p.name}</p>
                            <p className="text-[11px] text-slatex font-normal">{p.category.replace('_', ' ')}</p>
                          </div>
                          <button
                            onClick={() => toggleCompare(p.slug)}
                            aria-label={`Remove ${p.name}`}
                            className="p-1 text-slatex hover:text-ice"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                  <tr>
                    <td className="p-4 text-slatex font-medium">Starting Price</td>
                    {selected.map((p) => (
                      <td key={p.slug} className="p-4 font-display font-bold text-cyanx-soft">
                        {p.basePrice ? `${formatINR(p.basePrice)}${p.priceSuffix}` : 'Custom Quote'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-slatex font-medium">Billing</td>
                    {selected.map((p) => (
                      <td key={p.slug} className="p-4 capitalize text-silver">
                        {p.billingCycle.replace('_', ' ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-slatex font-medium">Timeline</td>
                    {selected.map((p) => (
                      <td key={p.slug} className="p-4 text-silver">{p.timeline || 'Custom'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-slatex font-medium">Support</td>
                    {selected.map((p) => (
                      <td key={p.slug} className="p-4 text-silver">{p.supportDuration || 'Per scope'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-slatex font-medium align-top">Deliverables</td>
                    {selected.map((p) => (
                      <td key={p.slug} className="p-4 align-top">
                        <ul className="space-y-1.5 text-xs text-silver">
                          {p.features.map((f) => (
                            <li key={f} className="flex items-start gap-1.5">
                              <Check size={13} className="text-cyanx shrink-0 mt-0.5" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slatex mt-4">{PRICING_DISCLOSURE}</p>
          </>
        )}
      </div>
    </div>
  );
}
