import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Search, ArrowUpRight, Map } from 'lucide-react';
import { PAGE_REGISTRY, PAGE_REGISTRY_COUNTS } from '../data/pageRegistry';

export default function Directory() {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const types = useMemo(() => ['All', ...new Set(PAGE_REGISTRY.map((p) => p.type))], []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PAGE_REGISTRY.filter((p) => {
      const okType = typeFilter === 'All' || p.type === typeFilter;
      const okQ = !q || p.title.toLowerCase().includes(q) || p.url.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return okType && okQ;
    });
  }, [query, typeFilter]);

  return (
    <div className="min-h-screen bg-[#020305] text-ice pt-24 sm:pt-28 pb-20">
      <Helmet>
        <title>{`Complete Website Directory (${PAGE_REGISTRY_COUNTS.total} Routes) — CertWinX`}</title>
        <meta name="description" content="Search every published CertWinX service, industry, AI tool, software demo, lab experiment, package, and resource page." />
      </Helmet>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx flex items-center gap-2"><Map size={13} /> Central Page Registry</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">Website Directory ({PAGE_REGISTRY_COUNTS.total} Pages)</h1>
          <div className="flex flex-wrap gap-2 text-[11px] font-mono-tech">
            <span className="px-3 py-1 rounded-full bg-[#071426] border border-white/10 text-cyanx">{PAGE_REGISTRY_COUNTS.categories} Categories</span>
            <span className="px-3 py-1 rounded-full bg-[#071426] border border-white/10 text-cyanx">{PAGE_REGISTRY_COUNTS.services} Services</span>
            <span className="px-3 py-1 rounded-full bg-[#071426] border border-white/10 text-cyanx">{PAGE_REGISTRY_COUNTS.industries} Industries</span>
            <span className="px-3 py-1 rounded-full bg-[#071426] border border-white/10 text-cyanx">{PAGE_REGISTRY_COUNTS.labExperiments} Lab Experiments</span>
            <span className="px-3 py-1 rounded-full bg-[#071426] border border-white/10 text-cyanx">{PAGE_REGISTRY_COUNTS.aiTools} AI Tools</span>
            <span className="px-3 py-1 rounded-full bg-[#071426] border border-white/10 text-cyanx">{PAGE_REGISTRY_COUNTS.demos} Demos</span>
            <span className="px-3 py-1 rounded-full bg-[#071426] border border-white/10 text-cyanx">{PAGE_REGISTRY_COUNTS.packages} Packages</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search URL, title, or category..." className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#071426] border border-white/15 text-sm text-white" />
          </div>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-3 rounded-2xl bg-[#071426] border border-white/15 text-sm text-white">
            {types.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <p className="text-xs text-slate-400">Showing {filtered.length} published pages</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((p) => (
            <Link key={p.url} to={p.url} className="rounded-2xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/50 p-4 flex items-start justify-between gap-2 transition-colors">
              <div className="min-w-0">
                <span className="font-mono-tech text-[9.5px] uppercase tracking-wider text-cyanx">{p.type} · {p.category}</span>
                <p className="text-sm font-semibold text-white truncate mt-0.5">{p.title}</p>
                <p className="text-[11px] font-mono-tech text-slate-400 truncate mt-0.5">{p.url}</p>
              </div>
              <ArrowUpRight size={14} className="text-slate-400 shrink-0 mt-1" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
