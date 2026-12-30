import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, ArrowUp, ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { SITE, getWhatsAppLink } from '../../lib/constants';
import Logo from '../../components/ui/Logo';

export default function FinalSupernova() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-[#020308] text-white overflow-hidden border-t border-[#00E5FF]/25">
      {/* Supernova Radiant Burst Backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(0,229,255,0.24),rgba(0,95,255,0.14)_28%,rgba(2,3,8,1)_68%)]" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[2px] bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent" />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 space-y-16">
        {/* Cinematic Closing Statement */}
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <div className="flex justify-center">
            <img
              src="/certwinx-logo-512.webp"
              onError={(e) => { e.currentTarget.src = '/certwinx-logo.png'; }}
              alt="CertWinX"
              className="h-20 sm:h-28 w-auto object-contain drop-shadow-[0_0_40px_rgba(0,229,255,0.55)]"
            />
          </div>
          <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.28em] text-[#00E5FF]">
            DIGITAL SUPERNOVA · FINAL FRAME
          </p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.94] uppercase">
            HAVE AN IDEA<br />
            THAT DESERVES<br />
            <span className="text-gradient-electric">MORE?</span>
          </h2>
          <p className="font-display text-lg sm:text-2xl font-semibold tracking-wide text-slate-200">
            LET&apos;S BUILD IT.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/contact"
              className="px-8 py-4 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow inline-flex items-center gap-2 hover:opacity-95 transition-opacity"
            >
              <span>Start Your Project</span>
              <ArrowUpRight size={16} />
            </Link>
            <a
              href={getWhatsAppLink('Digital Supernova Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-full border border-emerald-400/50 bg-emerald-500/10 text-emerald-300 text-sm font-semibold inline-flex items-center gap-2 hover:bg-emerald-500/20"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>

        {/* Clean Essential Contact & Navigation Grid (Zero Admin / CRM Clutter) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pt-12 border-t border-white/10 text-xs text-slate-300">
          <div className="lg:col-span-5 space-y-3">
            <Logo size="md" />
            <p className="text-sm font-semibold text-white">{SITE.tagline}</p>
            <div className="space-y-2 pt-1">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-[#00E5FF]">
                <Mail size={14} className="text-[#00E5FF]" /> {SITE.email}
              </a>
              <a href={`tel:${SITE.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:text-[#00E5FF]">
                <Phone size={14} className="text-[#00E5FF]" /> {SITE.phone}
              </a>
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin size={14} className="text-[#00E5FF] shrink-0 mt-0.5" />
                <span>{SITE.address}</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 pt-2">
              <a href="https://www.instagram.com/certwinx/" target="_blank" rel="noopener noreferrer" aria-label="CertWinX Instagram" className="p-2 rounded-full border border-white/15 hover:border-[#00E5FF] hover:text-[#00E5FF]">
                <Instagram size={15} />
              </a>
              <a href="https://www.linkedin.com/company/certwinx/" target="_blank" rel="noopener noreferrer" aria-label="CertWinX LinkedIn" className="p-2 rounded-full border border-white/15 hover:border-[#00E5FF] hover:text-[#00E5FF]">
                <Linkedin size={15} />
              </a>
              <a href={getWhatsAppLink('Footer')} target="_blank" rel="noopener noreferrer" aria-label="CertWinX WhatsApp" className="p-2 rounded-full border border-emerald-400/35 text-emerald-300 hover:bg-emerald-500/15">
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#00E5FF] mb-3">Experiences</h3>
            <ul className="space-y-2">
              <li><Link to="/experience/planet" className="hover:text-white">3D Digital Planet</Link></li>
              <li><Link to="/experience/city" className="hover:text-white">CertWinX 3D City</Link></li>
              <li><Link to="/experience/robot" className="hover:text-white">WINX Robot Studio</Link></li>
              <li><Link to="/lab" className="hover:text-white">Creative Tech Lab (20)</Link></li>
              <li><Link to="/portfolio" className="hover:text-white">Portfolio Exhibition</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#00E5FF] mb-3">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/website-development" className="hover:text-white">Websites &amp; 3D</Link></li>
              <li><Link to="/app-development" className="hover:text-white">Mobile Apps</Link></li>
              <li><Link to="/software-development" className="hover:text-white">Custom Software</Link></li>
              <li><Link to="/artificial-intelligence" className="hover:text-white">AI Solutions</Link></li>
              <li><Link to="/branding" className="hover:text-white">Branding &amp; Lab</Link></li>
              <li><Link to="/digital-marketing" className="hover:text-white">Digital Marketing</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#00E5FF] mb-3">Legal</h3>
            <ul className="space-y-2">
              <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white">Terms of Service</Link></li>
              <li><Link to="/refund-policy" className="hover:text-white">Refund Policy</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-white">Cookie Policy</Link></li>
              <li><Link to="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} {SITE.legalName}. Ahmedabad, Gujarat, India.</p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 hover:border-[#00E5FF] hover:text-white transition-colors"
          >
            <ArrowUp size={13} /> Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
