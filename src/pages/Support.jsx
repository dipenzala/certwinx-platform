import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MessageCircle, LifeBuoy } from 'lucide-react';
import { SITE, getWhatsAppLink } from '../lib/constants';

export default function Support() {
  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet><title>Client Support — CertWinX</title></Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">// Support Desk</span>
        <h1 className="font-display text-display-lg font-bold text-ice">Technical Support</h1>
        <p className="text-sm text-silver">Existing clients can track tickets, deliverables, and maintenance renewals inside the secure Client Portal.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Link to="/client/login" className="p-6 rounded-3xl surface-metallic hover:border-cyanx/40 space-y-2">
            <LifeBuoy size={22} className="text-cyanx" />
            <h2 className="font-display text-lg font-bold text-ice">Open Support Ticket</h2>
            <p className="text-xs text-slatex">Sign in to your Client Portal to submit and track tickets.</p>
          </Link>
          <a href={getWhatsAppLink('Technical Support Request')} target="_blank" rel="noopener noreferrer" className="p-6 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 space-y-2">
            <MessageCircle size={22} className="text-emerald-400" />
            <h2 className="font-display text-lg font-bold text-ice">WhatsApp Support</h2>
            <p className="text-xs text-emerald-200">{SITE.hours}</p>
          </a>
        </div>
        <div className="rounded-2xl surface-metallic p-5 flex flex-wrap gap-6 text-xs text-silver">
          <span className="inline-flex items-center gap-2"><Phone size={14} className="text-cyanx" /> {SITE.phone}</span>
          <span className="inline-flex items-center gap-2"><Mail size={14} className="text-cyanx" /> {SITE.email}</span>
        </div>
      </div>
    </div>
  );
}
