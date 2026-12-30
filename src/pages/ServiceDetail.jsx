import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowUpRight, CheckCircle2, MessageCircle, ChevronDown } from 'lucide-react';
import { FEATURED_SERVICES, SERVICE_CATEGORIES, PACKAGES } from '../data/catalog';
import { CONCEPT_PORTFOLIO } from '../data/content';
import { formatINR, getWhatsAppLink } from '../lib/constants';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = FEATURED_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    // Graceful fallback if user visits a category slug under /services/:slug
    const cat = SERVICE_CATEGORIES.find((c) => c.slug === slug);
    if (cat) {
      return (
        <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <Link to="/services" className="inline-flex items-center gap-1.5 text-xs text-cyanx mb-6 hover:underline">
              <ArrowLeft size={14} /> Back to Services
            </Link>
            <h1 className="font-display text-display-lg font-bold text-ice">{cat.name}</h1>
            <p className="text-base text-silver mt-3 max-w-2xl">{cat.description}</p>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {cat.items.map((item) => (
                <Link
                  key={item}
                  to={`/contact?service=${encodeURIComponent(item)}`}
                  className="p-4 rounded-2xl surface-metallic hover:border-cyanx/40 text-sm text-ice flex items-center justify-between"
                >
                  <span>{item}</span>
                  <ArrowUpRight size={14} className="text-cyanx shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#030712] text-ice pt-36 pb-20 text-center px-6">
        <h1 className="font-display text-3xl font-bold">Service not found or still in draft</h1>
        <p className="text-sm text-slatex mt-3 max-w-md mx-auto">
          We only publish original, approved service scopes. Explore all 12 categories or contact us for a custom requirement.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/services" className="px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold">
            Browse Services
          </Link>
          <Link to="/contact" className="px-6 py-3 rounded-full border border-white/20 text-sm text-ice">
            Request Quote
          </Link>
        </div>
      </div>
    );
  }

  const relatedPkg = PACKAGES.find((p) => p.slug === service.relatedPackageSlug);

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>{service.name} — CertWinX</title>
        <meta name="description" content={service.short} />
        <link rel="canonical" href={`https://www.certwinx.com/services/${service.slug}`} />
      </Helmet>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Link to="/services" className="inline-flex items-center gap-1.5 text-xs text-cyanx mb-5 hover:underline">
            <ArrowLeft size={14} /> All Services
          </Link>
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyanx">
                Timeline: {service.timeline} · Starting {service.priceLabel}
              </span>
              <h1 className="font-display text-display-lg font-bold text-ice">{service.name}</h1>
              <p className="text-base text-silver leading-relaxed max-w-2xl">{service.short}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.name)}`}
                  className="px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow inline-flex items-center gap-2"
                >
                  Get Quotation <ArrowUpRight size={15} />
                </Link>
                <a
                  href={getWhatsAppLink(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold inline-flex items-center gap-2"
                >
                  <MessageCircle size={15} /> WhatsApp Inquiry
                </a>
                <Link
                  to="/cost-calculator"
                  className="px-5 py-3 rounded-full border border-white/20 text-sm text-ice hover:bg-white/5"
                >
                  Cost Calculator
                </Link>
              </div>
            </div>

            {relatedPkg && (
              <div className="lg:col-span-4 rounded-3xl surface-metallic p-6">
                <span className="font-mono-tech text-[10px] uppercase text-cyanx">Related Proposal</span>
                <h2 className="font-display text-xl font-bold text-ice mt-1">{relatedPkg.name}</h2>
                <p className="font-display text-2xl font-bold text-cyanx-soft mt-3">
                  {relatedPkg.basePrice ? `${formatINR(relatedPkg.basePrice)}${relatedPkg.priceSuffix}` : 'Custom Quote'}
                </p>
                <ul className="mt-4 space-y-2 text-xs text-silver">
                  {relatedPkg.features.slice(0, 5).map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 size={13} className="text-cyanx shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/packages/${relatedPkg.slug}`}
                  className="mt-5 block w-full py-2.5 rounded-full bg-white/10 hover:bg-[#008CFF] text-center text-xs font-semibold text-ice transition-colors"
                >
                  View Package Details
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Problem & Solution */}
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-3xl surface-metallic p-6 sm:p-8">
            <h2 className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300 mb-3">Business Challenge</h2>
            <p className="text-sm text-silver leading-relaxed">{service.problem}</p>
          </div>
          <div className="rounded-3xl surface-metallic p-6 sm:p-8 border-cyanx/30">
            <h2 className="font-mono-tech text-[11px] uppercase tracking-widest text-cyanx mb-3">How CertWinX Helps</h2>
            <p className="text-sm text-silver leading-relaxed">{service.howWeHelp}</p>
          </div>
        </div>

        {/* Features, Deliverables & Benefits */}
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { title: 'Key Benefits', items: service.benefits },
            { title: 'Core Features', items: service.features },
            { title: 'Deliverables', items: service.deliverables },
          ].map((col) => (
            <div key={col.title} className="rounded-3xl surface-metallic p-6">
              <h3 className="font-display text-lg font-bold text-ice mb-4">{col.title}</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-silver">
                {col.items.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-cyanx shrink-0 mt-0.5" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process & Stack */}
        <div className="rounded-3xl surface-metallic p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-ice mb-6">Delivery Process</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.process.map((st) => (
              <div key={st.step} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="font-mono-tech text-xs text-cyanx">{st.step}</span>
                <h3 className="font-display text-base font-bold text-ice mt-1.5">{st.title}</h3>
                <p className="text-xs text-slatex mt-1.5 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
            {service.techStack.map((t) => (
              <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-silver">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Related Concepts & FAQs */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-ice">Concept References</h2>
            {CONCEPT_PORTFOLIO.slice(0, 2).map((p) => (
              <Link
                key={p.slug}
                to={`/portfolio/${p.slug}`}
                className="block p-4 rounded-2xl surface-metallic hover:border-cyanx/40"
              >
                <span className="text-[10px] font-mono-tech uppercase text-amber-300">Concept Demonstration</span>
                <p className="font-display text-sm font-bold text-ice mt-1">{p.title}</p>
              </Link>
            ))}
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-ice">FAQs</h2>
            {service.faqs.map((f) => (
              <details key={f.q} className="rounded-2xl surface-metallic p-4 group">
                <summary className="flex items-center justify-between cursor-pointer text-sm font-semibold text-ice list-none">
                  <span>{f.q}</span>
                  <ChevronDown size={15} className="text-cyanx shrink-0" />
                </summary>
                <p className="text-xs text-silver mt-2.5 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
