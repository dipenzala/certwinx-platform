import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Calendar, CheckCircle2, Send, Loader2 } from 'lucide-react';
import { SITE } from '../lib/constants';
import { SERVICE_CATEGORIES } from '../data/catalog';
import { submitLead } from '../lib/supabase';

export default function Consultation() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: 'AI Solutions', date: '', notes: '', consent: true });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || (!form.email.trim() && !form.phone.trim())) {
      return setError('Name and phone/email are required.');
    }
    setLoading(true);
    const res = await submitLead({
      name: form.name,
      email: form.email,
      phone: form.phone,
      service: `Consultation: ${form.service}`,
      message: `Preferred date: ${form.date || 'Flexible'} | Notes: ${form.notes}`,
      source: 'consultation',
      consent: form.consent,
    });
    setLoading(false);
    if (!res.success) return setError(res.error || 'Failed to schedule.');
    setDone(res);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet><title>Book a Technical Consultation — CertWinX</title></Helmet>
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl surface-metallic p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <Calendar className="text-cyanx" size={24} />
            <div>
              <p className="font-mono-tech text-[10px] uppercase text-cyanx">Discovery Session</p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-ice">Book a Consultation</h1>
            </div>
          </div>
          {done ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 size={40} className="text-emerald-400 mx-auto" />
              <h2 className="font-display text-xl font-bold text-ice">Request Submitted</h2>
              <p className="font-mono-tech text-xs text-cyanx">Ref: {done.referenceNo}</p>
              <p className="text-xs text-slatex">{SITE.hours}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice" />
                <input type="tel" placeholder="Phone / WhatsApp" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice" />
                <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice" />
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice" />
              </div>
              <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice">
                {SERVICE_CATEGORIES.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
              </select>
              <textarea rows={3} placeholder="Brief project overview..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-sm text-ice" />
              {error && <p className="text-xs text-rose-400">{error}</p>}
              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold inline-flex items-center justify-center gap-2">
                {loading ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
                <span>Request Consultation Slot</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
