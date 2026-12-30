import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Search, BookOpen, Cpu, PackageCheck } from 'lucide-react';
import {
  SOLUTIONS, PRODUCTS, TEAM_DISCIPLINES, GLOSSARY_TERMS, GUIDES, PARTNER_TRACKS,
} from '../data/solutionsProducts';
import { BEYOND_PACKAGES } from '../data/catalogBeyond';
import { BLOG_POSTS, DEVELOPMENT_PROCESS, FAQS } from '../data/content';
import { SITE, formatINR } from '../lib/constants';
import TechPeriodicTable from '../components/sections/TechPeriodicTable';

export function SolutionsHub() {
  const { slug } = useParams();
  const active = SOLUTIONS.find((s) => s.slug === slug);
  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet><title>{`${active ? active.name : 'Solutions'} — CertWinX`}</title></Helmet>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">Integrated Digital Stacks</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-1">{active ? active.name : 'Business Solutions'}</h1>
          {active && <p className="text-base text-slate-300 mt-2 max-w-2xl">{active.summary}</p>}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(active ? [active] : SOLUTIONS).map((s) => (
            <div key={s.slug} className="rounded-3xl bg-[#071426] border border-white/10 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="font-mono-tech text-[10px] uppercase text-cyanx">{s.category}</span>
                <h2 className="font-display text-lg font-bold text-white">{s.name}</h2>
                <p className="text-xs text-slate-300">{s.summary}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {s.services.map((sv) => (
                    <Link key={sv} to={`/services/${sv}`} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#9EE8FF] hover:bg-[#005FFF]">
                      {sv.replace(/-/g, ' ')}
                    </Link>
                  ))}
                </div>
              </div>
              <Link to="/project-studio" className="text-xs text-cyanx inline-flex items-center gap-1">Configure Stack <ArrowUpRight size={13} /></Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductsHub() {
  const { slug } = useParams();
  const active = PRODUCTS.find((p) => p.slug === slug);
  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet><title>{`${active ? active.name : 'Software Products'} — CertWinX`}</title></Helmet>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx flex items-center gap-1.5"><PackageCheck size={13} /> Customizable Platforms</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-1">{active ? active.name : 'CertWinX Software Products'}</h1>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(active ? [active] : PRODUCTS).map((p) => (
            <div key={p.slug} className="rounded-3xl bg-[#071426] border border-white/10 p-6 flex flex-col justify-between space-y-4">
              <div>
                <span className="font-mono-tech text-[10px] uppercase text-cyanx">{p.status}</span>
                <h2 className="font-display text-xl font-bold text-white mt-1">{p.name}</h2>
                <p className="text-sm text-slate-300 mt-2">{p.summary}</p>
              </div>
              <div className="flex gap-2">
                <Link to={`/demos/${p.demoSlug}`} className="px-4 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold">Launch Demo</Link>
                <Link to="/contact" className="px-4 py-2 rounded-full border border-white/20 text-xs text-ice">Request Quote</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CompanyHub({ section = 'hub' }) {
  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet><title>Company — CertWinX Private Limited</title></Helmet>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap gap-2">
          {[['/company/about', 'About'], ['/company/team', 'Team Disciplines'], ['/company/process', 'Process'], ['/company/technology', 'Technology Table'], ['/company/careers', 'Careers'], ['/company/partners', 'Partners']].map(([to, l]) => (
            <Link key={to} to={to} className="px-4 py-2 rounded-full bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 text-xs text-slate-200">{l}</Link>
          ))}
        </div>

        {(section === 'hub' || section === 'about') && (
          <div className="rounded-3xl bg-[#071426] border border-white/10 p-6 sm:p-10 space-y-4">
            <h1 className="font-display text-4xl font-bold text-white">{SITE.legalName || 'CertWinX Private Limited'}</h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              Headquartered in Ahmedabad, Gujarat, India. We engineer AI-powered software, interactive 3D websites, mobile applications, workflow automation, and digital growth platforms. GST registered (verified GSTIN & CIN configured securely via Admin Settings).
            </p>
            <p className="text-xs font-mono-tech text-cyanx">{SITE.email} · {SITE.phone} · {SITE.website}</p>
          </div>
        )}

        {(section === 'hub' || section === 'team') && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">Engineering & Creative Disciplines</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TEAM_DISCIPLINES.map((t) => (
                <div key={t.role} className="rounded-2xl bg-[#071426] border border-white/10 p-5">
                  <h3 className="font-display text-base font-bold text-white">{t.role}</h3>
                  <p className="text-xs text-slate-300 mt-1.5">{t.focus}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {(section === 'hub' || section === 'process') && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">Delivery Process</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DEVELOPMENT_PROCESS.map((p, idx) => (
                <div key={p.title} className="rounded-2xl bg-[#071426] border border-white/10 p-5">
                  <span className="font-mono-tech text-[10px] text-cyanx">STEP {String(idx + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-base font-bold text-white mt-1">{p.title}</h3>
                  <p className="text-xs text-slate-300 mt-1">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'technology' && (
          <div className="space-y-4">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white flex items-center gap-2"><Cpu size={24} className="text-cyanx" /> Interactive Technology Periodic Table</h1>
            <TechPeriodicTable />
          </div>
        )}

        {section === 'partners' && (
          <div className="grid sm:grid-cols-3 gap-4">
            {PARTNER_TRACKS.map((pt) => (
              <div key={pt.name} className="rounded-2xl bg-[#071426] border border-white/10 p-5 space-y-2">
                <h3 className="font-display text-base font-bold text-white">{pt.name}</h3>
                <p className="text-xs text-slate-300">{pt.summary}</p>
                <Link to="/contact" className="text-xs text-cyanx inline-flex items-center gap-1 pt-2">Discuss Partnership <ArrowUpRight size={13} /></Link>
              </div>
            ))}
          </div>
        )}

        {section === 'careers' && (
          <div className="rounded-3xl bg-[#071426] border border-white/10 p-8 space-y-3">
            <h2 className="font-display text-2xl font-bold text-white">Careers at CertWinX</h2>
            <p className="text-sm text-slate-300 max-w-xl">Open positions are managed inside Admin CMS → Recruitment. Interested engineers, 3D artists, designers, and marketers can write directly to {SITE.email}.</p>
            <Link to="/contact" className="inline-flex items-center gap-1 px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold">Send Introduction</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function ResourcesHub({ section = 'hub' }) {
  const [q, setQ] = useState('');
  const filteredFaqs = FAQS.filter((f) => f.q.toLowerCase().includes(q.toLowerCase()) || f.a.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet><title>Resources & Knowledge Hub — CertWinX</title></Helmet>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx flex items-center gap-1.5"><BookOpen size={13} /> Engineering Knowledge Library</p>
          <h1 className="font-display text-4xl font-bold text-white mt-1">Resources Hub</h1>
          <div className="flex flex-wrap gap-2 mt-4">
            {[['/resources/blog', 'Insights & Blog'], ['/resources/guides', 'Technical Guides'], ['/resources/glossary', 'Glossary'], ['/resources/faqs', 'Searchable FAQs']].map(([to, l]) => (
              <Link key={to} to={to} className="px-4 py-2 rounded-full bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 text-xs text-slate-200">{l}</Link>
            ))}
          </div>
        </div>

        {(section === 'hub' || section === 'blog') && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BLOG_POSTS.map((b) => (
              <Link key={b.slug} to={`/blog/${b.slug}`} className="rounded-2xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/40 p-5 space-y-2">
                <span className="font-mono-tech text-[10px] uppercase text-cyanx">{b.category}</span>
                <h2 className="font-display text-base font-bold text-white">{b.title}</h2>
                <p className="text-xs text-slate-300">{b.excerpt}</p>
              </Link>
            ))}
          </div>
        )}

        {(section === 'hub' || section === 'guides') && (
          <div className="grid sm:grid-cols-2 gap-4">
            {GUIDES.map((g) => (
              <div key={g.slug} id={g.slug} className="rounded-2xl bg-[#071426] border border-white/10 p-5 space-y-1.5">
                <span className="font-mono-tech text-[10px] uppercase text-cyanx">{g.readTime}</span>
                <h3 className="font-display text-base font-bold text-white">{g.title}</h3>
                <p className="text-xs text-slate-300">{g.summary}</p>
              </div>
            ))}
          </div>
        )}

        {(section === 'hub' || section === 'glossary') && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {GLOSSARY_TERMS.map((g) => (
              <div key={g.term} className="rounded-2xl bg-[#071426] border border-white/10 p-4">
                <h3 className="font-mono-tech text-xs font-bold text-cyanx">{g.term}</h3>
                <p className="text-xs text-slate-300 mt-1">{g.def}</p>
              </div>
            ))}
          </div>
        )}

        {(section === 'hub' || section === 'faqs') && (
          <div className="space-y-4">
            <div className="relative max-w-md">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search FAQs..." className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#071426] border border-white/15 text-xs text-white" />
            </div>
            <div className="space-y-2.5">
              {filteredFaqs.map((f) => (
                <div key={f.q} className="rounded-2xl bg-[#071426] border border-white/10 p-4">
                  <h3 className="text-sm font-semibold text-white">{f.q}</h3>
                  <p className="text-xs text-slate-300 mt-1">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function PackageCategoryRoute() {
  const { category, slug } = useParams();
  const list = slug
    ? BEYOND_PACKAGES.filter((p) => p.slug === slug)
    : BEYOND_PACKAGES.filter((p) => p.category === category || p.slug === category);
  const shown = list.length > 0 ? list : BEYOND_PACKAGES.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet><title>{`${slug ? shown[0].name : `${category} Packages`} — CertWinX`}</title></Helmet>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">Editable Commercial Proposal</p>
          <h1 className="font-display text-4xl font-bold text-white mt-1 capitalize">{slug ? shown[0].name : `${category} Packages`}</h1>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shown.map((p) => (
            <div key={p.id} className="rounded-3xl bg-[#071426] border border-[#00E5FF]/25 p-6 flex flex-col justify-between space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-white">{p.name}</h2>
                <p className="font-mono-tech text-3xl font-bold text-cyanx mt-2">
                  {formatINR(p.price)}<span className="text-xs font-normal text-slate-400">/{p.billing === 'monthly' ? 'mo' : 'one-time'}</span>
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-200">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
                <p className="text-[10.5px] text-slate-400 mt-4">{p.scopeNote}</p>
              </div>
              <div className="flex gap-2">
                <Link to="/project-studio" className="flex-1 py-2.5 rounded-full bg-brand-gradient text-white text-center text-xs font-semibold">Customize</Link>
                <Link to="/contact" className="flex-1 py-2.5 rounded-full border border-white/20 text-center text-xs text-ice">Request Quote</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
