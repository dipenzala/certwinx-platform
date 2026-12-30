import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { SERVICE_CATEGORIES, PACKAGES, PRICING_DISCLOSURE } from '../data/catalog';
import { formatINR, getWhatsAppLink } from '../lib/constants';

export default function CategoryLanding({ categorySlug }) {
  const category = SERVICE_CATEGORIES.find((c) => c.slug === categorySlug) || SERVICE_CATEGORIES[0];
  const pkgCatMap = {
    'website-development': 'website',
    'app-development': 'mobile_app',
    'software-development': 'software',
    'ai-solutions': 'ai',
    automation: 'ai',
    'digital-marketing': 'marketing',
    seo: 'seo',
    branding: 'branding',
    'video-production': 'video',
  };
  const relevantPackages = PACKAGES.filter((p) => p.category === pkgCatMap[category.slug]);

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>{category.name} — CertWinX Private Limited</title>
        <meta name="description" content={category.description} />
        <link rel="canonical" href={`https://www.certwinx.com${category.route}`} />
      </Helmet>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#071426] via-[#081A31] to-[#030712] p-8 sm:p-12">
          <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx">
            // {category.shortName} Division
          </span>
          <h1 className="font-display text-display-lg font-bold text-ice mt-3 max-w-4xl">
            {category.name}
          </h1>
          <p className="text-sm sm:text-base text-silver mt-4 max-w-2xl leading-relaxed">
            {category.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={`/contact?service=${encodeURIComponent(category.name)}`}
              className="px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow inline-flex items-center gap-2"
            >
              Request Quotation <ArrowUpRight size={15} />
            </Link>
            <Link
              to="/cost-calculator"
              className="px-6 py-3 rounded-full border border-white/20 bg-white/5 text-sm font-semibold text-ice"
            >
              Calculate Cost
            </Link>
            <a
              href={getWhatsAppLink(category.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-emerald-600 text-white text-sm font-semibold inline-flex items-center gap-2"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>
        </div>

        {/* Sub-services */}
        <div>
          <h2 className="font-display text-2xl font-bold text-ice mb-6">Included Capabilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {category.items.map((item) => (
              <Link
                key={item}
                to={`/contact?service=${encodeURIComponent(item)}`}
                className="p-4 rounded-2xl surface-metallic hover:border-cyanx/40 flex items-center justify-between gap-3 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm text-ice">
                  <CheckCircle2 size={15} className="text-cyanx shrink-0" />
                  {item}
                </span>
                <ArrowUpRight size={14} className="text-slatex shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Matching Packages */}
        {relevantPackages.length > 0 && (
          <div>
            <div className="mb-6">
              <h2 className="font-display text-2xl font-bold text-ice">
                Starting Proposals ({category.shortName})
              </h2>
              <p className="text-xs text-slatex mt-1.5 max-w-3xl">{PRICING_DISCLOSURE}</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relevantPackages.map((p) => (
                <div key={p.slug} className="rounded-3xl surface-metallic p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-ice">{p.name}</h3>
                    <p className="text-xs text-slatex mt-1">{p.subtitle}</p>
                    <p className="font-display text-2xl font-bold text-cyanx-soft mt-4">
                      {p.basePrice ? `${formatINR(p.basePrice)}${p.priceSuffix}` : 'Custom Quote'}
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-silver">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckCircle2 size={13} className="text-cyanx shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to={`/packages/${p.slug}`}
                    className="mt-6 py-2.5 rounded-full bg-white/10 hover:bg-[#008CFF] text-center text-xs font-semibold text-ice transition-colors"
                  >
                    View Scope & Quote
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
