import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, CheckCircle2, MessageCircle, FileDown, Scale } from 'lucide-react';
import { PACKAGES, PRICING_DISCLOSURE } from '../data/catalog';
import { formatINR, calculateGST, getWhatsAppLink } from '../lib/constants';
import { generateBrandedDocumentPDF } from '../lib/pdfGenerator';
import { useProjectCart } from '../context/ProjectCartContext';

export default function PackageDetail() {
  const { slug } = useParams();
  const { toggleCompare, showToast } = useProjectCart();
  const pkg = PACKAGES.find((p) => p.slug === slug);

  if (!pkg) {
    return (
      <div className="min-h-screen bg-[#030712] text-ice pt-36 pb-20 text-center px-6">
        <h1 className="font-display text-3xl font-bold">Package not found</h1>
        <Link to="/packages" className="inline-block mt-6 px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold">
          Browse All Packages
        </Link>
      </div>
    );
  }

  const gst = pkg.basePrice ? calculateGST({ subtotal: pkg.basePrice, gstRate: 18 }) : null;

  const handleDownloadQuote = async () => {
    try {
      await generateBrandedDocumentPDF({
        docType: 'ESTIMATE',
        docNumber: `CWX-EST-${pkg.slug.toUpperCase().slice(0, 12)}`,
        items: [{ description: `${pkg.name} — ${pkg.subtitle}`, quantity: 1, unitPrice: pkg.basePrice, amount: pkg.basePrice }],
        subtotal: gst?.subtotal || 0,
        taxableAmount: gst?.taxableAmount || 0,
        gstRate: 18,
        cgst: gst?.cgst || 0,
        sgst: gst?.sgst || 0,
        igst: gst?.igst || 0,
        grandTotal: gst?.grandTotal || 0,
        notes: pkg.features.join('\n- '),
      });
      showToast('Branded estimate PDF downloaded.', 'success');
    } catch (err) {
      showToast(err.message || 'Unable to generate PDF', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>{pkg.name} Package — CertWinX</title>
        <meta name="description" content={pkg.subtitle} />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <Link to="/packages" className="inline-flex items-center gap-1.5 text-xs text-cyanx hover:underline">
          <ArrowLeft size={14} /> All Packages
        </Link>

        <div className="rounded-3xl surface-metallic p-6 sm:p-10">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-cyanx">
            {pkg.category.replace('_', ' ')} · Editable Proposal
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-ice mt-2">{pkg.name}</h1>
          <p className="text-sm sm:text-base text-silver mt-2">{pkg.subtitle}</p>

          <div className="mt-6 p-5 rounded-2xl bg-[#030712]/70 border border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs text-slatex uppercase font-mono-tech">Starting Price</p>
              <p className="font-display text-4xl font-bold text-ice mt-1">
                {pkg.basePrice ? `${formatINR(pkg.basePrice)}${pkg.priceSuffix}` : 'Custom Quote'}
              </p>
              {gst && (
                <p className="text-xs font-mono-tech text-cyanx-soft mt-1">
                  CGST {formatINR(gst.cgst)} + SGST {formatINR(gst.sgst)} (Gujarat) = {formatINR(gst.grandTotal)}
                </p>
              )}
            </div>
            <div className="text-xs text-slatex space-y-1 sm:text-right">
              {pkg.timeline && <p>Timeline: <strong className="text-ice">{pkg.timeline}</strong></p>}
              {pkg.supportDuration && <p>Support: <strong className="text-ice">{pkg.supportDuration}</strong></p>}
            </div>
          </div>

          <h2 className="font-display text-lg font-bold text-ice mt-8 mb-4">Included Deliverables</h2>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {pkg.features.map((f) => (
              <div key={f} className="flex items-start gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-silver">
                <CheckCircle2 size={15} className="text-cyanx shrink-0 mt-0.5" />
                <span>{f}</span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[11px] text-slatex leading-relaxed">{PRICING_DISCLOSURE}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={`/contact?service=${encodeURIComponent(pkg.name)}&package=${pkg.slug}`}
              className="px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow"
            >
              Request Official Quotation
            </Link>
            <button
              type="button"
              onClick={handleDownloadQuote}
              className="px-5 py-3 rounded-full border border-white/20 bg-white/5 text-sm text-ice inline-flex items-center gap-2 hover:bg-white/10"
            >
              <FileDown size={15} /> Download Estimate PDF
            </button>
            <button
              type="button"
              onClick={() => toggleCompare(pkg.slug)}
              className="px-5 py-3 rounded-full border border-white/20 bg-white/5 text-sm text-ice inline-flex items-center gap-2"
            >
              <Scale size={15} /> Add to Compare
            </button>
            <a
              href={getWhatsAppLink(`${pkg.name} Package`)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full bg-emerald-600 text-white text-sm font-semibold inline-flex items-center gap-2"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
