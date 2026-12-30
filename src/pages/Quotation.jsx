import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FileDown } from 'lucide-react';
import { calculateBuilderEstimate } from '../data/pricingEngine';
import { formatINR, SITE } from '../lib/constants';
import { generateBrandedDocumentPDF } from '../lib/pdfGenerator';

export default function Quotation() {
  const [params] = useSearchParams();
  const cfg = params.get('cfg');
  const placeOfSupply = params.get('state') || 'Gujarat';

  const selections = useMemo(() => {
    if (!cfg) return [];
    try {
      const decoded = JSON.parse(atob(decodeURIComponent(cfg)));
      return Array.isArray(decoded) ? decoded : [];
    } catch {
      return [];
    }
  }, [cfg]);

  const estimate = useMemo(
    () => calculateBuilderEstimate({ selections, placeOfSupply }),
    [selections, placeOfSupply]
  );

  const handlePdf = () =>
    generateBrandedDocumentPDF({
      docType: 'QUOTATION',
      docNumber: `CWX-SHARED-${new Date().getFullYear()}`,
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
    });

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>Quotation Preview — CertWinX</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl surface-metallic p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="font-mono-tech text-[10px] uppercase text-cyanx">Shareable Quotation Estimate</p>
              <h1 className="font-display text-2xl font-bold text-ice mt-1">{SITE.legalName}</h1>
              <p className="text-xs text-slatex mt-1">Place of Supply: {placeOfSupply}</p>
            </div>
            {estimate.lines.length > 0 && (
              <button
                onClick={handlePdf}
                className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <FileDown size={14} /> Download PDF
              </button>
            )}
          </div>

          {estimate.lines.length === 0 ? (
            <div className="text-center py-8 space-y-4">
              <p className="text-sm text-silver">Build a custom package or use our cost calculator to generate a shareable quotation.</p>
              <div className="flex justify-center gap-3">
                <Link to="/build-your-package" className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold">Build Package</Link>
                <Link to="/cost-calculator" className="px-5 py-2.5 rounded-full border border-white/20 text-xs text-ice">Cost Calculator</Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {estimate.lines.map((l) => (
                <div key={l.id} className="flex justify-between text-sm border-b border-white/5 pb-2.5">
                  <span className="text-silver">{l.label} × {l.quantity}</span>
                  <span className="font-mono-tech text-ice">
                    {l.amount === null ? 'Quote Required' : formatINR(l.amount)}
                  </span>
                </div>
              ))}
              <div className="pt-2 space-y-1 text-xs text-slatex">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatINR(estimate.subtotal)}</span></div>
                <div className="flex justify-between"><span>GST (18%)</span><span>{formatINR(estimate.totalTax)}</span></div>
                <div className="flex justify-between font-display text-lg font-bold text-cyanx pt-2">
                  <span>Estimated Total</span><span>{formatINR(estimate.grandTotal)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
