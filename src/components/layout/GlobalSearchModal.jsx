import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowUpRight, Layers, Package, BookOpen, Briefcase } from 'lucide-react';
import { SERVICE_CATEGORIES, PACKAGES } from '../../data/catalog';
import { BLOG_POSTS, CONCEPT_PORTFOLIO } from '../../data/content';
import { formatINR } from '../../lib/constants';

export default function GlobalSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        services: SERVICE_CATEGORIES.slice(0, 6),
        packages: PACKAGES.filter((p) => p.isPopular).slice(0, 4),
        projects: CONCEPT_PORTFOLIO.slice(0, 2),
        articles: BLOG_POSTS.slice(0, 2),
      };
    }
    return {
      services: SERVICE_CATEGORIES.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.items.some((i) => i.toLowerCase().includes(q))
      ),
      packages: PACKAGES.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      ),
      projects: CONCEPT_PORTFOLIO.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.industry.toLowerCase().includes(q)
      ),
      articles: BLOG_POSTS.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[900] flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
    >
      <div className="fixed inset-0 bg-[#030712]/85 backdrop-blur-md" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-[#071426] border border-white/15 shadow-glow-lg overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search size={18} className="text-cyanx shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI, websites, apps, CRM, packages, articles..."
            className="flex-1 bg-transparent text-ice placeholder:text-slatex text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-full text-slatex hover:text-ice hover:bg-white/10"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          {results.services.length > 0 && (
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyanx mb-2.5 flex items-center gap-1.5">
                <Layers size={12} /> Services
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {results.services.map((s) => (
                  <Link
                    key={s.slug}
                    to={s.route}
                    onClick={onClose}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyanx/40 text-sm text-ice"
                  >
                    <span className="truncate">{s.name}</span>
                    <ArrowUpRight size={14} className="text-slatex shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.packages.length > 0 && (
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyanx mb-2.5 flex items-center gap-1.5">
                <Package size={12} /> Packages
              </p>
              <div className="space-y-1.5">
                {results.packages.slice(0, 6).map((p) => (
                  <Link
                    key={p.slug}
                    to={`/packages/${p.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyanx/40 text-sm"
                  >
                    <span className="text-ice font-medium">{p.name}</span>
                    <span className="font-mono-tech text-xs text-cyanx-soft">
                      {p.basePrice ? `${formatINR(p.basePrice)}${p.priceSuffix}` : 'Custom Quote'}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.projects.length > 0 && (
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyanx mb-2.5 flex items-center gap-1.5">
                <Briefcase size={12} /> Showcase (Concept)
              </p>
              <div className="space-y-1.5">
                {results.projects.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/portfolio/${p.slug}`}
                    onClick={onClose}
                    className="block p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyanx/40 text-sm text-ice"
                  >
                    {p.title}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.articles.length > 0 && (
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyanx mb-2.5 flex items-center gap-1.5">
                <BookOpen size={12} /> Insights
              </p>
              <div className="space-y-1.5">
                {results.articles.map((a) => (
                  <Link
                    key={a.slug}
                    to={`/blog/${a.slug}`}
                    onClick={onClose}
                    className="block p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyanx/40 text-sm text-ice"
                  >
                    {a.title}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {!results.services.length &&
            !results.packages.length &&
            !results.projects.length &&
            !results.articles.length && (
              <p className="text-center text-sm text-slatex py-8">
                No matches found for "{query}". Try searching "AI", "website", "CRM", or "app".
              </p>
            )}
        </div>
      </div>
    </div>
  );
}
