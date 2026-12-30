import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Archive } from 'lucide-react';

export default function RetiredRoute({ serviceName = 'This legacy advisory page' }) {
  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-36 pb-20 px-6">
      <Helmet>
        <title>Service Retired — CertWinX</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="max-w-xl mx-auto rounded-3xl surface-metallic p-8 sm:p-10 text-center space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center mx-auto text-amber-300">
          <Archive size={22} />
        </div>
        <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-amber-300">
          Discontinued Legacy URL (410 / Retired)
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ice">
          {serviceName} has been retired.
        </h1>
        <p className="text-sm text-silver leading-relaxed">
          CertWinX Private Limited now operates as an AI-powered IT solutions, software development, website & mobile app engineering, automation, and digital growth company. Legacy startup/certification advisory services are no longer offered on this platform.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to="/services" className="px-6 py-3 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">
            Explore IT Services <ArrowUpRight size={14} />
          </Link>
          <Link to="/contact" className="px-6 py-3 rounded-full border border-white/20 text-xs text-ice">
            Contact Team
          </Link>
        </div>
      </div>
    </div>
  );
}
