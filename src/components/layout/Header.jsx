import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu, X, ChevronDown, ArrowUpRight, Search, Globe, Smartphone,
  Code2, Cpu, Workflow, TrendingUp, Palette, Video, Cloud,
  ShieldCheck, Compass, User, MessageCircle, Volume2, VolumeX,
} from 'lucide-react';
import Logo from '../ui/Logo';
import GlobalSearchModal from './GlobalSearchModal';
import { SERVICE_CATEGORIES } from '../../data/catalog';
import { getWhatsAppLink } from '../../lib/constants';
import { useExperience } from '../../experience/core/ExperienceContext';
import { useMotion } from '../../context/ThemeMotionContext';
import { SUPPORTED_LANGUAGES } from '../../data/i18n';

const ICON_MAP = {
  Globe, Smartphone, Code2, Cpu, Workflow, TrendingUp,
  Search, Palette, Video, Cloud, ShieldCheck, Compass,
};

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', mega: true },
  { label: 'Planet', to: '/experience/planet' },
  { label: '3D City', to: '/experience/city' },
  { label: 'Lab', to: '/lab' },
  { label: 'Demos', to: '/demos' },
  { label: 'AI Tools', to: '/ai-tools' },
  { label: 'Packages', to: '/packages' },
  { label: 'Directory', to: '/directory' },
];

export default function Header({ onMenuToggle }) {
  const { soundEnabled, toggleSound } = useExperience();
  const { language, setLanguage } = useMotion();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCatIdx, setActiveCatIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const megaTimer = useRef(null);

  useEffect(() => {
    onMenuToggle?.(mobileOpen);
  }, [mobileOpen, onMenuToggle]);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((p) => !p);
      }
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openMega = () => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    setMegaOpen(true);
  };
  const closeMegaDelayed = () => {
    megaTimer.current = setTimeout(() => setMegaOpen(false), 180);
  };

  const activeCategory = SERVICE_CATEGORIES[activeCatIdx] || SERVICE_CATEGORIES[0];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[500] px-3 sm:px-5 pt-2.5 sm:pt-3.5 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-[1440px] mx-auto rounded-2xl transition-all duration-300 border ${
            scrolled
              ? 'bg-[#030712]/90 backdrop-blur-2xl border-white/15 shadow-[0_18px_50px_-16px_rgba(0,0,0,0.85)]'
              : 'bg-[#071426]/70 backdrop-blur-xl border-white/10'
          }`}
        >
          <div className="px-3 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-3">
            {/* Brand Logo */}
            <Link to="/" className="shrink-0 flex items-center" aria-label="CertWinX Home">
              <Logo size="sm" />
            </Link>

            {/* Desktop Primary Navigation */}
            <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary Navigation">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);

                if (item.mega) {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={openMega}
                      onMouseLeave={closeMegaDelayed}
                    >
                      <button
                        type="button"
                        onClick={() => setMegaOpen((o) => !o)}
                        aria-expanded={megaOpen}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                          isActive || megaOpen
                            ? 'text-cyanx bg-white/10'
                            : 'text-silver hover:text-ice hover:bg-white/5'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {megaOpen && (
                        <div
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[880px] z-[600]"
                          onMouseEnter={openMega}
                          onMouseLeave={closeMegaDelayed}
                        >
                          <div className="rounded-3xl bg-[#071426]/95 backdrop-blur-2xl border border-white/15 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.9)] overflow-hidden grid grid-cols-12">
                            {/* Left: 12 Categories */}
                            <div className="col-span-5 bg-[#030712]/70 p-3 border-r border-white/10 max-h-[460px] overflow-y-auto no-scrollbar">
                              <p className="font-mono-tech text-[9px] tracking-[0.2em] uppercase text-slatex px-3 py-1.5">
                                12 Solution Categories
                              </p>
                              <div className="space-y-0.5">
                                {SERVICE_CATEGORIES.map((cat, idx) => {
                                  const CatIcon = ICON_MAP[cat.icon] || Globe;
                                  const active = activeCatIdx === idx;
                                  return (
                                    <button
                                      key={cat.slug}
                                      type="button"
                                      onMouseEnter={() => setActiveCatIdx(idx)}
                                      onClick={() => setActiveCatIdx(idx)}
                                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-medium transition-all ${
                                        active
                                          ? 'bg-[#008CFF]/20 text-ice border border-[#00E5FF]/35'
                                          : 'text-silver hover:bg-white/5 hover:text-ice border border-transparent'
                                      }`}
                                    >
                                      <CatIcon size={14} className={active ? 'text-cyanx' : 'text-slatex'} />
                                      <span className="truncate">{cat.name}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Right: Interactive Preview */}
                            <div className="col-span-7 p-6 flex flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-4 mb-4">
                                  <div>
                                    <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyanx">
                                      Category Overview
                                    </span>
                                    <h3 className="font-display text-xl font-bold text-ice mt-1">
                                      {activeCategory.name}
                                    </h3>
                                  </div>
                                  <Link
                                    to={activeCategory.route}
                                    onClick={() => setMegaOpen(false)}
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-cyanx hover:underline shrink-0"
                                  >
                                    <span>Explore</span>
                                    <ArrowUpRight size={13} />
                                  </Link>
                                </div>
                                <p className="text-xs text-slatex leading-relaxed mb-4">
                                  {activeCategory.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {activeCategory.items.slice(0, 12).map((sub) => (
                                    <span
                                      key={sub}
                                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] text-silver"
                                    >
                                      {sub}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                                <Link
                                  to="/build-your-package"
                                  onClick={() => setMegaOpen(false)}
                                  className="text-silver hover:text-ice"
                                >
                                  Build a Custom Package →
                                </Link>
                                <Link
                                  to="/services"
                                  onClick={() => setMegaOpen(false)}
                                  className="font-semibold text-cyanx hover:underline"
                                >
                                  View All Services
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={`px-2.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-cyanx bg-white/10'
                        : 'text-silver hover:text-ice hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div className="hidden md:flex items-center rounded-full border border-white/10 bg-white/5 p-0.5 text-[10px] font-mono-tech">
                {SUPPORTED_LANGUAGES.map((lng) => (
                  <button
                    key={lng.code}
                    type="button"
                    onClick={() => setLanguage(lng.code)}
                    aria-label={`Switch language to ${lng.nativeName}`}
                    className={`px-2 py-1 rounded-full transition-colors ${
                      language === lng.code ? 'bg-[#005FFF] text-white' : 'text-silver hover:text-ice'
                    }`}
                  >
                    {lng.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundEnabled ? 'Mute interface sound' : 'Enable interface sound'}
                title={soundEnabled ? 'Sound On' : 'Sound Off (optional)'}
                className={`p-2 rounded-full border transition-colors ${
                  soundEnabled
                    ? 'border-[#00E5FF]/60 bg-[#005FFF]/25 text-[#00E5FF]'
                    : 'border-white/10 bg-white/5 text-silver hover:text-ice'
                }`}
              >
                {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search CertWinX"
                className="p-2 rounded-full border border-white/10 bg-white/5 text-silver hover:text-ice hover:border-cyanx/40 transition-colors"
              >
                <Search size={15} />
              </button>

              <Link
                to="/client/login"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-xs font-medium text-silver hover:text-ice hover:border-white/30 transition-colors whitespace-nowrap"
              >
                <User size={13} />
                <span>Client Login</span>
              </Link>

              <Link
                to="/contact"
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold shadow-glow hover:opacity-95 transition-opacity whitespace-nowrap"
              >
                <span>Let's Build</span>
                <ArrowUpRight size={13} />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="xl:hidden p-2 rounded-xl border border-white/15 bg-white/5 text-ice hover:bg-white/10"
              >
                <Menu size={19} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Global Search Modal */}
      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile Full-Screen Navigation */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[700] xl:hidden bg-[#030712]/95 backdrop-blur-2xl flex flex-col">
          <div className="px-5 h-16 border-b border-white/10 flex items-center justify-between shrink-0">
            <Logo size="sm" showWordmark />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 rounded-full border border-white/15 bg-white/5 text-ice"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6 space-y-2">
            {NAV_LINKS.map((item) =>
              item.mega ? (
                <div key={item.label} className="border-b border-white/10 pb-2">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    className="w-full flex items-center justify-between py-2.5 text-lg font-display font-semibold text-ice"
                  >
                    <span>Services (12 Categories)</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${mobileServicesOpen ? 'rotate-180 text-cyanx' : ''}`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="grid grid-cols-1 gap-1.5 pb-3 pl-2">
                      {SERVICE_CATEGORIES.map((c) => (
                        <Link
                          key={c.slug}
                          to={c.route}
                          onClick={() => setMobileOpen(false)}
                          className="py-1.5 text-sm text-silver hover:text-cyanx"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 border-b border-white/10 text-lg font-display font-semibold text-ice hover:text-cyanx"
                >
                  {item.label}
                </Link>
              )
            )}

            <div className="pt-4 grid grid-cols-2 gap-3">
              <Link
                to="/cost-calculator"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-2xl border border-white/15 bg-white/5 text-xs font-semibold text-ice text-center"
              >
                Cost Calculator
              </Link>
              <Link
                to="/build-your-package"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-2xl border border-white/15 bg-white/5 text-xs font-semibold text-ice text-center"
              >
                Build Package
              </Link>
            </div>
          </div>

          <div className="p-5 border-t border-white/10 bg-[#071426] space-y-2.5 shrink-0">
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/client/login"
                onClick={() => setMobileOpen(false)}
                className="py-3 rounded-full border border-white/20 text-xs font-semibold text-ice text-center"
              >
                Client Login
              </Link>
              <a
                href={getWhatsAppLink('Mobile Menu Inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 rounded-full bg-emerald-600 text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5"
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
            </div>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-glow"
            >
              <span>Let's Build Your Project</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
