import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function LegalShell({ title, children }) {
  return (
    <section className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>{title} — CertWinX Private Limited</title>
      </Helmet>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-cyanx uppercase">Legal Documentation</span>
        <h1 className="mt-3 font-display text-display-md font-bold text-ice mb-2">{title}</h1>
        <p className="text-xs text-slatex mb-10">Template policy — review with qualified legal counsel prior to final commercial publication.</p>
        <div className="rounded-3xl surface-metallic p-6 sm:p-10 space-y-5 text-sm text-silver leading-relaxed [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ice [&_h2]:pt-3">
          {children}
        </div>
      </div>
    </section>
  );
}
