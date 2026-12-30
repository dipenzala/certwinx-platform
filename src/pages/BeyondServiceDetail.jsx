import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, ArrowLeft, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { ALL_BEYOND_SERVICES } from '../data/catalogBeyond';
import { formatINR, getWhatsAppLink } from '../lib/constants';
import NotFound from './NotFound';

export default function BeyondServiceDetail() {
  const { slug } = useParams();
  const service = ALL_BEYOND_SERVICES.find((s) => s.slug === slug);
  if (!service) return <NotFound />;

  const related = ALL_BEYOND_SERVICES.filter(
    (s) => s.categorySlug === service.categorySlug && s.slug !== service.slug
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet>
        <title>{`${service.name} — ${service.categoryName} | CertWinX`}</title>
        <meta name="description" content={service.summary} />
      </Helmet>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Link to={service.categoryRoute} className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyanx mb-4">
            <ArrowLeft size={13} /> Back to {service.categoryName}
          </Link>
          <div className="rounded-3xl bg-[#071426] border border-[#00E5FF]/25 p-6 sm:p-10 space-y-5">
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-cyanx">
              {service.categoryName} · Service #{String(service.order).padStart(2, '0')}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">{service.name}</h1>
            <p className="text-base text-slate-300 max-w-3xl leading-relaxed">{service.summary}</p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono-tech">
              <span className="px-3.5 py-1.5 rounded-full bg-[#030712] border border-white/15 text-cyanx">
                Proposal from {formatINR(service.startingPrice)}{service.billingSuffix}
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#030712] border border-white/15 text-slate-200 inline-flex items-center gap-1.5">
                <Clock size={12} className="text-cyanx" /> {service.timeline}
              </span>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/contact" className="px-6 py-3 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">
                Request Formal Quotation <ArrowUpRight size={14} />
              </Link>
              <a href={getWhatsAppLink(service.name)} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full border border-emerald-400/40 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/10">
                WhatsApp Consultation
              </a>
              <Link to="/cost-calculator" className="px-5 py-3 rounded-full border border-white/20 text-xs text-ice hover:bg-white/10">
                Estimate Total Scope
              </Link>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-[#030712] border border-white/10 p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-white">Business Challenge</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{service.challenge}</p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#9EE8FF]">
              <ShieldCheck size={14} /> GST extra as applicable; scope verified prior to kickoff.
            </div>
          </div>
          <div className="rounded-3xl bg-[#030712] border border-white/10 p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-white">Core Deliverables</h2>
            <ul className="space-y-2.5 text-sm text-slate-200">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2"><CheckCircle2 size={15} className="text-cyanx shrink-0 mt-0.5" /><span>{d}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-3xl bg-[#071426] border border-white/10 p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-white">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {service.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl bg-[#030712] border border-white/10 p-4">
                <h3 className="text-sm font-semibold text-white">{f.q}</h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {related.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-white">Related {service.categoryName} Services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {related.map((r) => (
                <Link key={r.slug} to={`/services/${r.slug}`} className="rounded-2xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-4 space-y-1.5">
                  <p className="font-display text-sm font-bold text-white">{r.name}</p>
                  <p className="text-[11px] font-mono-tech text-cyanx">{formatINR(r.startingPrice)}{r.billingSuffix}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
