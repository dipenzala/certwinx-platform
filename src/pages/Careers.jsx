import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, MessageCircle } from 'lucide-react';
import { SITE, getWhatsAppLink } from '../lib/constants';

export default function Careers() {
  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet><title>Careers — CertWinX</title></Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">// Careers</span>
        <h1 className="font-display text-display-lg font-bold text-ice">Build With CertWinX</h1>
        <div className="rounded-3xl surface-metallic p-8 space-y-4">
          <p className="text-sm text-silver leading-relaxed">
            No public openings are currently active. We welcome open portfolios from engineers, 3D/WebGL designers, Flutter developers, AI builders, and performance marketers via email.
          </p>
          <a href={`mailto:${SITE.email}?subject=Career%20Portfolio%20—%20CertWinX`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold">
            <Mail size={15} /> Send Portfolio to {SITE.email}
          </a>
        </div>
      </div>
    </div>
  );
}
