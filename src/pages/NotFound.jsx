import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#030712] text-ice flex items-center justify-center px-6 pt-24 pb-20">
      <Helmet>
        <title>404 — Page Not Found | CertWinX</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="text-center max-w-md space-y-5">
        <p className="font-mono-tech text-xs tracking-[0.25em] uppercase text-cyanx">Error 404</p>
        <h1 className="font-display text-5xl sm:text-6xl font-bold text-gradient-electric">Lost in Orbit</h1>
        <p className="text-sm text-silver">
          The page you requested does not exist or has moved to a new location.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to="/" className="px-6 py-3 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">
            Back Home <ArrowUpRight size={14} />
          </Link>
          <Link to="/services" className="px-6 py-3 rounded-full border border-white/20 text-xs text-ice">
            Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
}
