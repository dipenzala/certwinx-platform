import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight, Sparkles } from 'lucide-react';
import Logo from '../ui/Logo';
import { SITE, getWhatsAppLink } from '../../lib/constants';
import { useMotion } from '../../context/ThemeMotionContext';

export default function Footer() {
  const { experienceMode, setExperienceMode, language, setLanguage } = useMotion();

  return (
    <footer className="relative bg-[#030712] border-t border-white/10 text-silver overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[240px] rounded-full bg-[#008CFF]/12 blur-[120px]" />

      <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Logo size="lg" />
            <p className="font-display text-sm font-semibold text-ice tracking-wide">
              {SITE.tagline}
            </p>
            <p className="text-xs text-slatex leading-relaxed max-w-sm">
              {SITE.legalName} engineers AI-powered software, immersive 3D websites, mobile
              applications, automation pipelines, and digital growth systems.
            </p>
            <div className="space-y-2 pt-2 text-xs text-silver">
              <a href={`tel:${SITE.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:text-cyanx">
                <Phone size={13} className="text-cyanx shrink-0" />
                <span>{SITE.phone}</span>
              </a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-cyanx">
                <Mail size={13} className="text-cyanx shrink-0" />
                <span>{SITE.email}</span>
              </a>
              <div className="flex items-start gap-2 text-slatex">
                <MapPin size={13} className="text-cyanx shrink-0 mt-0.5" />
                <span>{SITE.address}</span>
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-2">
            <h4 className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyanx mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/website-development" className="hover:text-ice">Websites & 3D</Link></li>
              <li><Link to="/app-development" className="hover:text-ice">Mobile Apps</Link></li>
              <li><Link to="/software-development" className="hover:text-ice">Custom Software</Link></li>
              <li><Link to="/ai-solutions" className="hover:text-ice">AI Solutions</Link></li>
              <li><Link to="/automation" className="hover:text-ice">Automation</Link></li>
              <li><Link to="/digital-marketing" className="hover:text-ice">Digital Marketing</Link></li>
            </ul>
          </div>

          {/* Pricing & Tools */}
          <div className="lg:col-span-3">
            <h4 className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyanx mb-4">
              Plan & Estimate
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/packages" className="hover:text-ice">All Packages</Link></li>
              <li><Link to="/compare-packages" className="hover:text-ice">Compare Packages</Link></li>
              <li><Link to="/build-your-package" className="hover:text-ice">Build Your Own Package</Link></li>
              <li><Link to="/cost-calculator" className="hover:text-ice">Smart Project Cost Calculator</Link></li>
              <li><Link to="/portfolio" className="hover:text-ice">Concept Portfolio</Link></li>
              <li><Link to="/industries" className="hover:text-ice">Industries Served</Link></li>
            </ul>
          </div>

          {/* Company & Experience Switcher */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h4 className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyanx mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li><Link to="/about" className="hover:text-ice">About CertWinX</Link></li>
                <li><Link to="/blog" className="hover:text-ice">Insights & Guides</Link></li>
                <li><Link to="/careers" className="hover:text-ice">Careers</Link></li>
                <li><Link to="/support" className="hover:text-ice">Support</Link></li>
                <li><Link to="/client/login" className="hover:text-ice">Client Portal</Link></li>
                <li><Link to="/admin/login" className="hover:text-ice text-slatex">Staff / Admin Login</Link></li>
              </ul>
            </div>

            <div className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.03] space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase text-cyanx">
                <span className="inline-flex items-center gap-1"><Sparkles size={11} /> Experience Mode</span>
                <button
                  onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                  className="text-silver hover:text-ice underline"
                >
                  {language === 'en' ? 'HI Ready' : 'EN'}
                </button>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { id: 'standard', label: 'Standard' },
                  { id: 'immersive', label: 'Immersive' },
                  { id: 'reduced', label: 'Reduced' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setExperienceMode(m.id)}
                    className={`py-1.5 rounded-lg text-[10px] font-medium transition-colors ${
                      experienceMode === m.id
                        ? 'bg-[#008CFF] text-white'
                        : 'bg-white/5 text-slatex hover:text-ice'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Actions */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slatex">
          <div className="text-center md:text-left">
            <p>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
            <p className="mt-1">GST Registered · Ahmedabad, Gujarat, India · {SITE.hours}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/privacy-policy" className="hover:text-ice">Privacy</Link>
            <Link to="/terms" className="hover:text-ice">Terms</Link>
            <Link to="/refund-policy" className="hover:text-ice">Refunds</Link>
            <Link to="/cookie-policy" className="hover:text-ice">Cookies</Link>
            <Link to="/disclaimer" className="hover:text-ice">Disclaimer</Link>
            <a
              href={getWhatsAppLink('Footer Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:underline"
            >
              <MessageCircle size={12} /> WhatsApp <ArrowUpRight size={11} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
