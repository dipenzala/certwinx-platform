import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Search, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_CATEGORIES, FEATURED_SERVICES } from '../data/catalog';
import { formatINR } from '../lib/constants';

export default function Services() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SERVICE_CATEGORIES;
    return SERVICE_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.items.some((i) => i.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>IT Services & AI Solutions Catalogue — CertWinX</title>
        <meta
          name="description"
          content="Explore 12 digital transformation disciplines: websites, 3D WebGL, mobile apps, CRM/ERP software, AI chatbots, automation, digital marketing, SEO, branding, video, cloud, and security."
        />
        <link rel="canonical" href="https://www.certwinx.com/services" />
      </Helmet>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-cyanx">
            // Complete Service Catalogue
          </span>
          <h1 className="font-display text-display-lg font-bold text-ice mt-3">
            12 Integrated Disciplines.{' '}
            <span className="text-gradient-electric">One Engineering Partner.</span>
          </h1>
          <p className="text-sm sm:text-base text-silver mt-4 leading-relaxed">
            Every category and individual service is editable from the Admin CMS. Browse full capabilities below or inspect our detailed service scopes.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-xl mb-12">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slatex" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any service (e.g. CRM, Flutter, WhatsApp API, 3D, SEO)..."
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#071426] border border-white/15 text-sm text-ice placeholder:text-slatex focus:outline-none focus:border-cyanx"
          />
        </div>

        {/* Featured Deep-Dive Pages */}
        <div className="mb-14">
          <h2 className="font-display text-xl font-bold text-ice mb-5">Detailed Service Scopes</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURED_SERVICES.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="p-5 rounded-2xl surface-metallic hover:border-cyanx/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tech text-[10px] uppercase text-cyanx">{s.timeline}</span>
                  <h3 className="font-display text-base font-bold text-ice mt-1.5">{s.name}</h3>
                  <p className="text-xs text-slatex mt-2 leading-relaxed">{s.short}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-mono-tech text-cyanx-soft">{s.priceLabel}</span>
                  <ArrowUpRight size={14} className="text-cyanx" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* All 12 Categories */}
        <div className="space-y-6">
          {filteredCategories.map((cat) => (
            <section key={cat.slug} className="rounded-3xl surface-metallic p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-ice">{cat.name}</h2>
                  <p className="text-xs sm:text-sm text-slatex mt-1.5 max-w-2xl">{cat.description}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono-tech text-xs text-cyanx-soft">
                    {cat.startingPrice
                      ? `From ${formatINR(cat.startingPrice)}${cat.billingSuffix || ''}`
                      : 'Custom Quote'}
                  </span>
                  <Link
                    to={cat.route}
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-[#008CFF] text-xs font-semibold text-ice inline-flex items-center gap-1 transition-colors"
                  >
                    Open <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {cat.items.map((item) => (
                  <Link
                    key={item}
                    to={`/contact?service=${encodeURIComponent(item)}`}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyanx/30 text-xs text-silver hover:text-ice transition-colors"
                  >
                    <CheckCircle2 size={13} className="text-cyanx shrink-0" />
                    <span className="truncate">{item}</span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
