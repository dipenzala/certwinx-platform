import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, MessageCircle, CheckCircle2, Send, Loader2 } from 'lucide-react';
import { SITE, getWhatsAppLink } from '../lib/constants';
import { SERVICE_CATEGORIES } from '../data/catalog';
import { submitLead } from '../lib/supabase';

export default function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    city: '',
    service: params.get('service') || 'Website Development',
    packageSlug: params.get('package') || '',
    budgetRange: '',
    message: '',
    consent: true,
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim()) return setError('Please enter your name.');
    if (!form.phone.trim() && !form.email.trim()) return setError('Please provide a phone number or email address.');
    if (!form.consent) return setError('Please provide consent so we can respond to your inquiry.');
    setLoading(true);
    const res = await submitLead({
      ...form,
      source: window.location.pathname,
      utm_source: params.get('utm_source'),
      utm_medium: params.get('utm_medium'),
      utm_campaign: params.get('utm_campaign'),
    });
    setLoading(false);
    if (!res.success) return setError(res.error || 'Could not submit inquiry.');
    setResult(res);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>Contact & Project Inquiry — CertWinX</title>
        <meta name="description" content="Start your website, mobile app, custom software, AI, or digital marketing project with CertWinX Private Limited in Ahmedabad, Gujarat." />
      </Helmet>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">
            // Let's Build
          </span>
          <h1 className="font-display text-display-md font-bold text-ice">
            Start a Project With CertWinX
          </h1>
          <p className="text-sm text-silver leading-relaxed">
            Share your goals and timeline. Every inquiry creates a tracked reference number and routes directly to our team at {SITE.email}.
          </p>

          <div className="space-y-3 pt-2">
            <a href={`tel:${SITE.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 p-4 rounded-2xl surface-metallic hover:border-cyanx/40 text-sm text-ice">
              <Phone size={17} className="text-cyanx" /> <span>{SITE.phone}</span>
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 p-4 rounded-2xl surface-metallic hover:border-cyanx/40 text-sm text-ice">
              <Mail size={17} className="text-cyanx" /> <span>{SITE.email}</span>
            </a>
            <a href={getWhatsAppLink('Contact Page Inquiry')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-300">
              <MessageCircle size={17} /> <span>WhatsApp: +{SITE.whatsapp}</span>
            </a>
            <div className="flex items-start gap-3 p-4 rounded-2xl surface-metallic text-xs text-silver">
              <MapPin size={17} className="text-cyanx shrink-0 mt-0.5" />
              <span>{SITE.address}<br />{SITE.hours}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl surface-metallic p-6 sm:p-8">
          {result ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 size={44} className="text-emerald-400 mx-auto" />
              <h2 className="font-display text-2xl font-bold text-ice">Inquiry Received</h2>
              {result.referenceNo && (
                <p className="font-mono-tech text-xs text-cyanx">Reference: {result.referenceNo}</p>
              )}
              <p className="text-sm text-silver max-w-md mx-auto">{result.message}</p>
              <p className="text-[11px] text-slatex">
                DB saved: {result.databaseSaved ? 'Yes' : 'Pending Supabase config'} · Email dispatched: {result.emailSent ? 'Yes' : 'Pending SMTP config'}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-3">
                <a href={getWhatsAppLink(`Ref ${result.referenceNo || ''} — ${form.service}`)} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-emerald-600 text-white text-xs font-semibold">
                  Follow up on WhatsApp
                </a>
                <button onClick={() => setResult(null)} className="px-6 py-3 rounded-full border border-white/20 text-xs text-ice">
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-silver block mb-1.5">Full Name *</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice focus:outline-none focus:border-cyanx" />
                </div>
                <div>
                  <label className="text-xs text-silver block mb-1.5">Phone / WhatsApp</label>
                  <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice focus:outline-none focus:border-cyanx" />
                </div>
                <div>
                  <label className="text-xs text-silver block mb-1.5">Email Address</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice focus:outline-none focus:border-cyanx" />
                </div>
                <div>
                  <label className="text-xs text-silver block mb-1.5">Company / Brand</label>
                  <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice focus:outline-none focus:border-cyanx" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-silver block mb-1.5">Primary Service</label>
                  <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice">
                    {SERVICE_CATEGORIES.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
                    <option value={form.service}>{form.service}</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-silver block mb-1.5">Estimated Budget (INR)</label>
                  <select value={form.budgetRange} onChange={(e) => setForm({ ...form, budgetRange: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice">
                    <option value="">Select range (optional)</option>
                    <option>₹10,000 – ₹25,000</option>
                    <option>₹25,000 – ₹75,000</option>
                    <option>₹75,000 – ₹2,50,000</option>
                    <option>₹2,50,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-silver block mb-1.5">Project Requirements</label>
                <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us what you want to build, timeline, and any references..." className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice focus:outline-none focus:border-cyanx" />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slatex cursor-pointer">
                <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-0.5" />
                <span>I consent to CertWinX Private Limited storing this inquiry to respond regarding my project.</span>
              </label>

              {error && <p className="text-xs text-rose-400">{error}</p>}

              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow inline-flex items-center justify-center gap-2 disabled:opacity-50">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
                <span>{loading ? 'Submitting...' : 'Submit Project Inquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
