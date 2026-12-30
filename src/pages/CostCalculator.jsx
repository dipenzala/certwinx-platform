import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, FileDown, MessageCircle, Send } from 'lucide-react';
import { CALCULATOR_RULES, calculateProjectEstimate } from '../data/pricingEngine';
import { INDUSTRIES } from '../data/industries';
import { formatINR, getWhatsAppLink } from '../lib/constants';
import { generateBrandedDocumentPDF } from '../lib/pdfGenerator';
import { submitLead } from '../lib/supabase';
import { useProjectCart } from '../context/ProjectCartContext';

const STEPS = [
  'Project Type',
  'Industry',
  'Scope / Screens',
  'Design Complexity',
  'Features',
  'Timeline',
  'Support Plan',
  'Your Estimate',
];

export default function CostCalculator() {
  const { showToast } = useProjectCart();
  const [step, setStep] = useState(0);
  const [projectTypeId, setProjectTypeId] = useState('website');
  const [industry, setIndustry] = useState('startups');
  const [sizeCount, setSizeCount] = useState(8);
  const [complexityId, setComplexityId] = useState('premium');
  const [featureIds, setFeatureIds] = useState(['admin', 'whatsapp']);
  const [timelineId, setTimelineId] = useState('standard');
  const [supportId, setSupportId] = useState('basic');
  const [contact, setContact] = useState({ name: '', email: '', phone: '' });
  const [sending, setSending] = useState(false);

  const estimate = useMemo(
    () =>
      calculateProjectEstimate({
        projectTypeId,
        sizeCount,
        complexityId,
        featureIds,
        timelineId,
        supportId,
      }),
    [projectTypeId, sizeCount, complexityId, featureIds, timelineId, supportId]
  );

  const toggleFeature = (id) => {
    setFeatureIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const downloadPDF = async () => {
    await generateBrandedDocumentPDF({
      docType: 'ESTIMATE',
      docNumber: `CWX-CALC-${Date.now().toString().slice(-6)}`,
      client: contact,
      items: [
        { description: `${estimate.projectType.label} (${estimate.sizeCount} pages/screens)`, quantity: 1, unitPrice: estimate.baseCost + estimate.sizeCost, amount: estimate.baseCost + estimate.sizeCost },
        { description: `Design Complexity: ${estimate.complexity.label}`, quantity: 1, unitPrice: estimate.complexityUplift, amount: estimate.complexityUplift },
        ...estimate.featureItems.map((f) => ({ description: `Feature: ${f.label}`, quantity: 1, unitPrice: f.price, amount: f.price })),
      ],
      subtotal: estimate.subtotal,
      taxableAmount: estimate.taxableAmount,
      gstRate: estimate.gstRate,
      cgst: estimate.cgst,
      sgst: estimate.sgst,
      igst: estimate.igst,
      grandTotal: estimate.grandTotal,
      notes: `Industry: ${industry}. Timeline: ~${estimate.estimatedWeeks} weeks. Recommended package: ${estimate.recommendedPackage.name}.`,
    });
    showToast('Project estimate PDF downloaded.', 'success');
  };

  const sendEstimateLead = async (e) => {
    e.preventDefault();
    if (!contact.name.trim() || (!contact.email.trim() && !contact.phone.trim())) {
      showToast('Enter name and email or phone to receive this estimate.', 'warning');
      return;
    }
    setSending(true);
    const res = await submitLead({
      ...contact,
      service: `Calculator Estimate — ${estimate.projectType.label}`,
      packageSlug: estimate.recommendedPackage.slug,
      budgetRange: formatINR(estimate.grandTotal),
      message: `Industry: ${industry}, Screens/Pages: ${sizeCount}, Complexity: ${estimate.complexity.label}, Features: ${estimate.featureItems.map((f) => f.label).join(', ')}, Est. Total incl. GST: ${formatINR(estimate.grandTotal)}, Est. Weeks: ${estimate.estimatedWeeks}`,
      source: 'cost-calculator',
      consent: true,
    });
    setSending(false);
    if (res.success) showToast(`Estimate sent! Ref: ${res.referenceNo}`, 'success');
    else showToast(res.error || 'Could not send estimate.', 'error');
  };

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>Smart Project Cost Calculator — CertWinX</title>
        <meta name="description" content="Transparent 8-step INR project cost estimator for websites, mobile apps, CRM/ERP software, AI agents, and digital transformation." />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">
          // Step {step + 1} of {STEPS.length} — {STEPS[step]}
        </span>
        <h1 className="font-display text-display-md font-bold text-ice mt-2 mb-6">
          Smart Project Cost Calculator
        </h1>

        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-8">
          <div
            className="h-full bg-brand-gradient transition-all duration-300"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>

        <div className="rounded-3xl surface-metallic p-6 sm:p-8 min-h-[320px] flex flex-col justify-between">
          <div>
            {step === 0 && (
              <div className="grid sm:grid-cols-2 gap-3">
                {CALCULATOR_RULES.projectTypes.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProjectTypeId(p.id)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      projectTypeId === p.id ? 'border-cyanx bg-[#008CFF]/20' : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <p className="font-display font-bold text-ice text-sm">{p.label}</p>
                    <p className="font-mono-tech text-xs text-cyanx-soft mt-1">Base {formatINR(p.basePrice)}</p>
                  </button>
                ))}
              </div>
            )}

            {step === 1 && (
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => (
                  <button
                    key={ind.slug}
                    type="button"
                    onClick={() => setIndustry(ind.slug)}
                    className={`px-4 py-2 rounded-full border text-xs font-medium ${
                      industry === ind.slug ? 'border-cyanx bg-[#008CFF]/25 text-ice' : 'border-white/10 bg-white/[0.03] text-silver'
                    }`}
                  >
                    {ind.name}
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <p className="text-sm text-silver">
                  Estimated number of pages or application screens:{' '}
                  <strong className="font-display text-2xl text-cyanx ml-2">{sizeCount}</strong>
                </p>
                <input
                  type="range"
                  min={3}
                  max={40}
                  value={sizeCount}
                  onChange={(e) => setSizeCount(Number(e.target.value))}
                  className="w-full accent-[#008CFF]"
                />
                <p className="text-xs text-slatex">First 5 included in base scope; additional units scale transparently.</p>
              </div>
            )}

            {step === 3 && (
              <div className="grid sm:grid-cols-2 gap-3">
                {CALCULATOR_RULES.complexities.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setComplexityId(c.id)}
                    className={`p-4 rounded-2xl border text-left ${
                      complexityId === c.id ? 'border-cyanx bg-[#008CFF]/20' : 'border-white/10 bg-white/[0.02]'
                    }`}
                  >
                    <p className="font-display text-sm font-bold text-ice">{c.label} ({c.multiplier}x)</p>
                    <p className="text-xs text-slatex mt-1">{c.note}</p>
                  </button>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {CALCULATOR_RULES.features.map((f) => {
                  const active = featureIds.includes(f.id);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => toggleFeature(f.id)}
                      className={`p-3 rounded-xl border text-left text-xs ${
                        active ? 'border-cyanx bg-[#008CFF]/20 text-ice' : 'border-white/10 bg-white/[0.02] text-silver'
                      }`}
                    >
                      <span className="font-semibold block">{f.label}</span>
                      <span className="font-mono-tech text-[10px] text-cyanx-soft">+ {formatINR(f.price)}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {step === 5 && (
              <div className="grid sm:grid-cols-3 gap-3">
                {CALCULATOR_RULES.timelines.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTimelineId(t.id)}
                    className={`p-4 rounded-2xl border text-left ${
                      timelineId === t.id ? 'border-cyanx bg-[#008CFF]/20' : 'border-white/10 bg-white/[0.02]'
                    }`}
                  >
                    <p className="font-display text-sm font-bold text-ice">{t.label}</p>
                    <p className="text-xs text-slatex mt-1">{t.note}</p>
                  </button>
                ))}
              </div>
            )}

            {step === 6 && (
              <div className="grid sm:grid-cols-3 gap-3">
                {CALCULATOR_RULES.supports.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSupportId(s.id)}
                    className={`p-4 rounded-2xl border text-left ${
                      supportId === s.id ? 'border-cyanx bg-[#008CFF]/20' : 'border-white/10 bg-white/[0.02]'
                    }`}
                  >
                    <p className="font-display text-sm font-bold text-ice">{s.label}</p>
                    <p className="font-mono-tech text-xs text-cyanx-soft mt-1">
                      {s.monthlyFee ? `${formatINR(s.monthlyFee)}/mo` : 'Included'}
                    </p>
                  </button>
                ))}
              </div>
            )}

            {step === 7 && (
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-[#030712]/70 border border-white/10 space-y-2 text-xs">
                    <div className="flex justify-between text-silver"><span>Base Scope</span><span>{formatINR(estimate.baseCost)}</span></div>
                    <div className="flex justify-between text-silver"><span>Pages / Screens</span><span>{formatINR(estimate.sizeCost)}</span></div>
                    <div className="flex justify-between text-silver"><span>Design Complexity ({estimate.complexity.label})</span><span>{formatINR(estimate.complexityUplift)}</span></div>
                    <div className="flex justify-between text-silver"><span>Selected Features ({estimate.featureItems.length})</span><span>{formatINR(estimate.featuresCost)}</span></div>
                    <div className="flex justify-between text-slatex"><span>GST (18%)</span><span>{formatINR(estimate.totalTax)}</span></div>
                    <div className="flex justify-between font-display text-lg font-bold text-ice pt-2 border-t border-white/10">
                      <span>Estimated Total</span>
                      <span className="text-cyanx">{formatINR(estimate.grandTotal)}</span>
                    </div>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#030712]/70 border border-cyanx/30 space-y-3">
                    <p className="font-mono-tech text-[10px] uppercase text-cyanx">Estimated Timeline</p>
                    <p className="font-display text-3xl font-bold text-ice">~{estimate.estimatedWeeks} Weeks</p>
                    {estimate.monthlyRecurring > 0 && (
                      <p className="text-xs text-silver">Support Plan: {formatINR(estimate.monthlyRecurring)}/month</p>
                    )}
                    <p className="text-xs text-slatex">
                      Recommended Package:{' '}
                      <Link to={`/packages/${estimate.recommendedPackage.slug}`} className="text-cyanx-soft underline">
                        {estimate.recommendedPackage.name}
                      </Link>
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <button onClick={downloadPDF} className="px-4 py-2 rounded-full bg-white/10 text-xs font-semibold text-ice inline-flex items-center gap-1.5">
                        <FileDown size={13} /> PDF
                      </button>
                      <a
                        href={getWhatsAppLink(`Calculator Estimate: ${estimate.projectType.label} (~${formatINR(estimate.grandTotal)})`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-full bg-emerald-600 text-xs font-semibold text-white inline-flex items-center gap-1.5"
                      >
                        <MessageCircle size={13} /> WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <form onSubmit={sendEstimateLead} className="pt-4 border-t border-white/10 grid sm:grid-cols-4 gap-2.5">
                  <input type="text" placeholder="Your Name *" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className="px-3 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice" />
                  <input type="email" placeholder="Email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className="px-3 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice" />
                  <input type="tel" placeholder="Phone" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className="px-3 py-2.5 rounded-xl bg-[#030712] border border-white/15 text-xs text-ice" />
                  <button type="submit" disabled={sending} className="px-4 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5">
                    <Send size={13} /> {sending ? 'Sending...' : 'Email Estimate'}
                  </button>
                </form>
              </div>
            )}
          </div>

          <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="px-5 py-2.5 rounded-full border border-white/15 text-xs font-semibold text-silver disabled:opacity-30 inline-flex items-center gap-1.5"
            >
              <ArrowLeft size={14} /> Previous
            </button>
            {step < STEPS.length - 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                className="px-6 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-glow"
              >
                Next <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
