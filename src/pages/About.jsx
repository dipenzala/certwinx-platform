import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MapPin, Mail, Phone, ShieldCheck, ArrowUpRight } from 'lucide-react';
import Logo from '../components/ui/Logo';
import { SITE } from '../lib/constants';
import { DEVELOPMENT_PROCESS } from '../data/content';

export default function About() {
  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>About CertWinX Private Limited — AI & Digital Engineering</title>
        <meta name="description" content="CertWinX Private Limited is a registered Private Limited IT solutions company in Ahmedabad, Gujarat delivering AI, software, web, app, and digital growth services." />
      </Helmet>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">
              // Company Profile
            </span>
            <h1 className="font-display text-display-lg font-bold text-ice">
              {SITE.altTagline}
            </h1>
            <p className="text-sm sm:text-base text-silver leading-relaxed">
              {SITE.legalName} is a registered Private Limited Company based in Ahmedabad, Gujarat, India. We build practical, high-craft digital products: AI-powered software, interactive websites, cross-platform mobile applications, workflow automations, creative assets, and transparent digital marketing.
            </p>
            <p className="text-sm text-cyanx-soft font-medium">{SITE.tagline}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/services" className="px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold inline-flex items-center gap-1.5">
                Explore Services <ArrowUpRight size={15} />
              </Link>
              <Link to="/contact" className="px-6 py-3 rounded-full border border-white/20 text-sm text-ice">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl surface-metallic p-7 space-y-5">
            <Logo size="lg" />
            <div className="space-y-3 text-xs text-silver pt-3 border-t border-white/10">
              <p><strong className="text-ice">Legal Name:</strong> {SITE.legalName}</p>
              <p><strong className="text-ice">Entity Type:</strong> {SITE.entityType}</p>
              <p className="flex items-start gap-2"><ShieldCheck size={14} className="text-cyanx shrink-0 mt-0.5" /> <span>GST Registered (official GSTIN configured in Admin once verified document is uploaded)</span></p>
              <p className="flex items-start gap-2"><MapPin size={14} className="text-cyanx shrink-0 mt-0.5" /> <span>{SITE.address}</span></p>
              <p className="flex items-center gap-2"><Phone size={14} className="text-cyanx" /> {SITE.phone}</p>
              <p className="flex items-center gap-2"><Mail size={14} className="text-cyanx" /> {SITE.email}</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-ice mb-6">How We Work</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DEVELOPMENT_PROCESS.map((s) => (
              <div key={s.step} className="p-5 rounded-2xl surface-metallic">
                <span className="font-mono-tech text-xs text-cyanx">{s.step}</span>
                <h3 className="font-display text-base font-bold text-ice mt-1.5">{s.title}</h3>
                <p className="text-xs text-slatex mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
