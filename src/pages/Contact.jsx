import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, MessageCircle, CheckCircle2, AlertTriangle, Send, Loader2 } from 'lucide-react';
import { SITE, getWhatsAppLink } from '../lib/constants';
import { SERVICE_CATEGORIES } from '../data/catalog';

export default function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    city: '',
    service: params.get('service') || 'Website Development',
    budgetRange: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim()) return setError('Please enter your name.');
    if (!form.phone.trim() && !form.email.trim()) return setError('Please provide a phone number or email address.');
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: window.location.pathname }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success || !data?.emailSent) {
        setError(
          data?.error ||
            `Email delivery could not be confirmed (HTTP ${res.status}). Please email ${SITE.email} directly or connect on WhatsApp.`
        );
      } else {
        setResult(data);
      }
    } catch {
      setError(`Could not reach email server. Please write directly to ${SITE.email} or WhatsApp ${SITE.phone}.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>Contact — CertWinX Private Limited</title>
        <meta name="description" content="Start your website, mobile app, 3D experience, software, AI, or marketing project with CertWinX." />
      </Helmet>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">
            DIRECT EMAIL &amp; WHATSAPP
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Start Your Project
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Enquiries dispatch directly via server-side SMTP to {SITE.email} — zero local storage, zero false confirmations.
          </p>

          <div className="space-y-3 pt-2">
            <a href={`tel:${SITE.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 p-4 rounded-2xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/40 text-sm text-white">
              <Phone size={17} className="text-cyanx" /> <span>{SITE.phone}</span>
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 p-4 rounded-2xl bg-[#071426] border border-white/10 hover:border-[#00E5FF]/40 text-sm text-white">
              <Mail size={17} className="text-cyanx" /> <span>{SITE.email}</span>
            </a>
            <a href={getWhatsAppLink('Contact Page Inquiry')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-300">
              <MessageCircle size={17} /> <span>WhatsApp: +{SITE.whatsapp}</span>
            </a>
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#071426] border border-white/10 text-xs text-slate-300">
              <MapPin size={17} className="text-cyanx shrink-0 mt-0.5" />
              <span>{SITE.address}<br />{SITE.hours}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-[#071426] border border-[#00E5FF]/25 p-6 sm:p-8">
          {result ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 size={44} className="text-emerald-400 mx-auto" />
              <h2 className="font-display text-2xl font-bold text-white">Email Enquiry Sent</h2>
              <p className="font-mono-tech text-xs text-cyanx">Reference: {result.referenceNo}</p>
              <p className="text-sm text-slate-300 max-w-md mx-auto">{result.message}</p>
              <div className="flex flex-wrap justify-center gap-3 pt-3">
                <a href={getWhatsAppLink(`Ref ${result.referenceNo} — ${form.service}`)} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-emerald-600 text-white text-xs font-semibold">
                  Follow up on WhatsApp
                </a>
                <button type="button" onClick={() => setResult(null)} className="px-6 py-3 rounded-full border border-white/20 text-xs text-white">
                  Send Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">Full Name *</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-white focus:outline-none focus:border-cyanx" />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">Phone / WhatsApp</label>
                  <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-white focus:outline-none focus:border-cyanx" />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">Email Address</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-white focus:outline-none focus:border-cyanx" />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">Company / Brand</label>
                  <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-white focus:outline-none focus:border-cyanx" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">Primary Service</label>
                  <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-white">
                    {SERVICE_CATEGORIES.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">Estimated Budget (INR)</label>
                  <select value={form.budgetRange} onChange={(e) => setForm({ ...form, budgetRange: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-white">
                    <option value="">Select range (optional)</option>
                    <option>₹10,000 – ₹25,000</option>
                    <option>₹25,000 – ₹75,000</option>
                    <option>₹75,000 – ₹2,50,000</option>
                    <option>₹2,50,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-300 block mb-1.5">Project Requirements</label>
                <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe what you want to build, timeline, and goals..." className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-white focus:outline-none focus:border-cyanx" />
              </div>

              {error && (
                <div className="p-3.5 rounded-xl border border-amber-400/40 bg-amber-500/10 text-xs text-amber-200 flex items-start gap-2">
                  <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow inline-flex items-center justify-center gap-2 disabled:opacity-50">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
                <span>{loading ? 'Sending Email...' : 'Send Email Enquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
