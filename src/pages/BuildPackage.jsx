import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Minus, Trash2, FileDown, Share2, MessageCircle, Send } from 'lucide-react';
import { BUILDER_ITEMS, calculateBuilderEstimate } from '../data/pricingEngine';
import { formatINR, getWhatsAppLink } from '../lib/constants';
import { generateBrandedDocumentPDF } from '../lib/pdfGenerator';
import { submitLead } from '../lib/supabase';
import { useProjectCart } from '../context/ProjectCartContext';

const STATES = ['Gujarat', 'Maharashtra', 'Karnataka', 'Delhi', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Other State'];

export default function BuildPackage() {
  const { builderSelections, addBuilderItem, updateBuilderQty, removeBuilderItem, clearBuilder, showToast } =
    useProjectCart();
  const [placeOfSupply, setPlaceOfSupply] = useState('Gujarat');
  const [client, setClient] = useState({ name: '', email: '', phone: '', company: '' });
  const [submitting, setSubmitting] = useState(false);
  const [serverQuote, setServerQuote] = useState(null);

  const estimate = useMemo(
    () => calculateBuilderEstimate({ selections: builderSelections, placeOfSupply }),
    [builderSelections, placeOfSupply]
  );

  const categories = useMemo(() => [...new Set(BUILDER_ITEMS.map((i) => i.category))], []);

  const verifyOnServer = async () => {
    try {
      const res = await fetch('/api/calculate-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: builderSelections, placeOfSupply }),
      });
      const data = await res.json();
      if (data.success) {
        setServerQuote(data);
        showToast('Totals recalculated authoritatively on server.', 'success');
      }
    } catch {
      showToast('Server quote endpoint unreachable; showing local estimate.', 'warning');
    }
  };

  const handleDownloadPDF = async () => {
    await generateBrandedDocumentPDF({
      docType: 'QUOTATION',
      docNumber: `CWX-CUSTOM-${Date.now().toString().slice(-6)}`,
      client,
      placeOfSupply,
      items: estimate.lines.map((l) => ({
        description: l.label,
        quantity: l.quantity,
        unitPrice: l.price,
        amount: l.amount,
      })),
      subtotal: estimate.subtotal,
      taxableAmount: estimate.taxableAmount,
      gstRate: estimate.gstRate,
      cgst: estimate.cgst,
      sgst: estimate.sgst,
      igst: estimate.igst,
      grandTotal: estimate.grandTotal,
      notes: `Estimated delivery timeline: ~${estimate.estimatedWeeks} weeks.${estimate.hasQuoteRequired ? ' Includes custom-scope items marked Quote Required.' : ''}`,
    });
    showToast('Custom package PDF exported.', 'success');
  };

  const handleShareLink = () => {
    const encoded = btoa(JSON.stringify(builderSelections));
    const url = `${window.location.origin}/quotation?cfg=${encodeURIComponent(encoded)}&state=${encodeURIComponent(placeOfSupply)}`;
    navigator.clipboard?.writeText(url);
    showToast('Shareable quotation link copied to clipboard.', 'success');
  };

  const handleSubmitQuote = async (e) => {
    e.preventDefault();
    if (!client.name.trim() || (!client.phone.trim() && !client.email.trim())) {
      showToast('Please enter your name and phone or email.', 'warning');
      return;
    }
    setSubmitting(true);
    const summary = estimate.lines
      .map((l) => `${l.label} x${l.quantity} (${l.amount === null ? 'Quote Required' : formatINR(l.amount)})`)
      .join('; ');
    const res = await submitLead({
      ...client,
      state: placeOfSupply,
      service: 'Custom Package Builder Request',
      message: `${summary} | Est. Total incl. GST: ${formatINR(estimate.grandTotal)}`,
      source: 'build-your-package',
      consent: true,
    });
    setSubmitting(false);
    if (res.success) {
      showToast(`Quote request submitted! Ref: ${res.referenceNo || 'Confirmed'}`, 'success');
    } else {
      showToast(res.error || 'Submission failed.', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>Build Your Own Package — CertWinX</title>
        <meta name="description" content="Configure websites, apps, CRM, AI, automation, marketing, SEO, branding, cloud, and maintenance with live INR + GST breakdown." />
      </Helmet>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">
            // Interactive Package Builder
          </span>
          <h1 className="font-display text-display-lg font-bold text-ice mt-2">
            Build Your Own Digital Stack
          </h1>
          <p className="text-sm text-silver mt-2">
            Mix services cleanly without double-charging. Server-side recalculation verifies totals before quotation issue.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Service Catalog Picker */}
          <div className="lg:col-span-7 space-y-5">
            {categories.map((cat) => (
              <div key={cat} className="rounded-2xl surface-metallic p-5">
                <h2 className="font-mono-tech text-[11px] uppercase tracking-widest text-cyanx mb-3">{cat}</h2>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {BUILDER_ITEMS.filter((i) => i.category === cat).map((item) => {
                    const selected = builderSelections.some((s) => s.id === item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => (selected ? removeBuilderItem(item.id) : addBuilderItem(item.id, 1))}
                        className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                          selected
                            ? 'border-cyanx bg-[#008CFF]/20 text-ice'
                            : 'border-white/10 bg-white/[0.02] text-silver hover:border-white/25'
                        }`}
                      >
                        <span className="text-xs font-semibold leading-snug">{item.label}</span>
                        <span className="font-mono-tech text-[11px] text-cyanx-soft mt-2">
                          {item.price === null
                            ? 'Quote Required'
                            : `${formatINR(item.price)}${item.cycle === 'monthly' ? '/mo' : ''}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Live Estimate Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl surface-metallic p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ice">Your Configuration</h2>
              {builderSelections.length > 0 && (
                <button onClick={clearBuilder} className="text-[11px] text-slatex hover:text-ice">
                  Clear
                </button>
              )}
            </div>

            {estimate.lines.length === 0 ? (
              <p className="text-xs text-slatex py-6 text-center">Select services from the left to build your estimate.</p>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {estimate.lines.map((l) => (
                  <div key={l.id} className="p-3 rounded-xl bg-[#030712]/60 border border-white/10 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-ice truncate">{l.label}</p>
                      <p className="text-[10px] font-mono-tech text-cyanx-soft">
                        {l.amount === null ? 'Quote Required' : `${formatINR(l.amount)}${l.cycle === 'monthly' ? '/mo' : ''}`}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateBuilderQty(l.id, l.quantity - 1)}
                        className="p-1 rounded bg-white/10 text-ice"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="text-xs w-5 text-center">{l.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateBuilderQty(l.id, l.quantity + 1)}
                        className="p-1 rounded bg-white/10 text-ice"
                        aria-label="Increase quantity"
                      >
                        <Plus size={11} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeBuilderItem(l.id)}
                        className="p-1 text-slatex hover:text-rose-400"
                        aria-label="Remove item"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div>
              <label className="text-[10px] font-mono-tech uppercase text-slatex block mb-1.5">
                Place of Supply (for GST calculation)
              </label>
              <select
                value={placeOfSupply}
                onChange={(e) => setPlaceOfSupply(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice"
              >
                {STATES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-1.5 text-xs">
              <div className="flex justify-between text-silver">
                <span>One-time subtotal</span>
                <span className="font-mono-tech">{formatINR(estimate.oneTimeSubtotal)}</span>
              </div>
              <div className="flex justify-between text-silver">
                <span>Monthly recurring</span>
                <span className="font-mono-tech">{formatINR(estimate.monthlySubtotal)}/mo</span>
              </div>
              {estimate.isIntraState ? (
                <>
                  <div className="flex justify-between text-slatex">
                    <span>CGST (9%)</span>
                    <span className="font-mono-tech">{formatINR(estimate.cgst)}</span>
                  </div>
                  <div className="flex justify-between text-slatex">
                    <span>SGST (9%)</span>
                    <span className="font-mono-tech">{formatINR(estimate.sgst)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-slatex">
                  <span>IGST (18%)</span>
                  <span className="font-mono-tech">{formatINR(estimate.igst)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-display font-bold text-ice pt-2 border-t border-white/10">
                <span>Estimated Total</span>
                <span className="text-cyanx">{formatINR(serverQuote?.grandTotal ?? estimate.grandTotal)}</span>
              </div>
              <p className="text-[10px] text-slatex">
                Est. timeline: ~{estimate.estimatedWeeks} weeks · Third-party API/hosting/ad spend excluded.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleDownloadPDF}
                className="py-2 rounded-xl border border-white/15 bg-white/5 text-[11px] font-medium text-ice inline-flex items-center justify-center gap-1"
              >
                <FileDown size={13} /> PDF
              </button>
              <button
                type="button"
                onClick={handleShareLink}
                className="py-2 rounded-xl border border-white/15 bg-white/5 text-[11px] font-medium text-ice inline-flex items-center justify-center gap-1"
              >
                <Share2 size={13} /> Share
              </button>
              <button
                type="button"
                onClick={verifyOnServer}
                className="py-2 rounded-xl border border-cyanx/40 bg-[#008CFF]/15 text-[11px] font-medium text-cyanx-soft"
              >
                Verify
              </button>
            </div>

            <form onSubmit={handleSubmitQuote} className="pt-4 border-t border-white/10 space-y-2.5">
              <p className="text-[10px] font-mono-tech uppercase text-cyanx">Request Final Commercial Quote</p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={client.name}
                  onChange={(e) => setClient({ ...client, name: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice"
                />
                <input
                  type="tel"
                  placeholder="Phone *"
                  value={client.phone}
                  onChange={(e) => setClient({ ...client, phone: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={client.email}
                  onChange={(e) => setClient({ ...client, email: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice"
                />
                <input
                  type="text"
                  placeholder="Company"
                  value={client.company}
                  onChange={(e) => setClient({ ...client, company: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <Send size={13} /> {submitting ? 'Sending...' : 'Request Quote'}
                </button>
                <a
                  href={getWhatsAppLink(`Custom Package (~${formatINR(estimate.grandTotal)} incl GST)`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 rounded-full bg-emerald-600 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle size={13} /> WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
