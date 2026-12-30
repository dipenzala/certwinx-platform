// ============================================================================
// CERTWINX BRANDED PDF GENERATOR (Quotations, Estimates, Proforma & Tax Invoices)
// Uses jsPDF + jspdf-autotable with embedded original CertWinX logo PNG.
// Uses ASCII-safe "INR" formatting so glyphs render crisply in every PDF viewer.
// ============================================================================

import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { SITE, formatINRForPDF, numberToIndianWords } from './constants';

let cachedLogoDataUrl = null;

async function loadLogoDataUrl() {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  try {
    const res = await fetch('/certwinx-logo-256.png');
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        cachedLogoDataUrl = reader.result;
        resolve(cachedLogoDataUrl);
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function generateBrandedDocumentPDF({
  docType = 'QUOTATION', // ESTIMATE | QUOTATION | PROFORMA INVOICE | TAX INVOICE
  docNumber = `CWX-QT-${new Date().getFullYear()}-001`,
  issueDate = new Date().toLocaleDateString('en-IN'),
  validUntil = '',
  dueDate = '',
  company = SITE,
  client = {},
  placeOfSupply = 'Gujarat',
  items = [],
  subtotal = 0,
  discount = 0,
  taxableAmount = subtotal,
  gstRate = 18,
  cgst = 0,
  sgst = 0,
  igst = 0,
  grandTotal = 0,
  notes = '',
  terms = 'All external API usage, cloud hosting, domain renewals, ad spend, paid licenses, and app store fees are billed separately according to scope.',
  bankDetails = null,
}) {
  // Block final Tax Invoice without verified GSTIN
  if (docType.toUpperCase() === 'TAX INVOICE' && !company.gstin) {
    throw new Error(
      'Cannot issue a final GST Tax Invoice without a verified GSTIN configured in Admin > Company Settings. Issue an Estimate or Proforma Invoice instead.'
    );
  }

  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;

  // Header Letterhead Band
  doc.setFillColor(3, 7, 18);
  doc.rect(0, 0, pageWidth, 108, 'F');
  doc.setFillColor(0, 140, 255);
  doc.rect(0, 108, pageWidth, 3, 'F');

  const logo = await loadLogoDataUrl();
  if (logo) {
    doc.addImage(logo, 'PNG', margin, 22, 68, 62);
  }

  const textX = logo ? margin + 84 : margin;
  doc.setTextColor(248, 250, 252);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(company.legalName || 'CertWinX Private Limited', textX, 42);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(company.address || SITE.address, textX, 58, { maxWidth: 270 });
  doc.text(`${company.phone || SITE.phone}  |  ${company.email || SITE.email}  |  ${company.domain || SITE.domain}`, textX, 82);
  if (company.gstin) {
    doc.text(`GSTIN: ${company.gstin}${company.cin ? `  |  CIN: ${company.cin}` : ''}`, textX, 95);
  }

  // Document Type & Number (Right aligned)
  doc.setTextColor(0, 229, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(docType.toUpperCase(), pageWidth - margin, 42, { align: 'right' });

  doc.setTextColor(248, 250, 252);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`No: ${docNumber}`, pageWidth - margin, 60, { align: 'right' });
  doc.text(`Date: ${issueDate}`, pageWidth - margin, 74, { align: 'right' });
  if (validUntil) doc.text(`Valid Until: ${validUntil}`, pageWidth - margin, 88, { align: 'right' });
  if (dueDate) doc.text(`Due Date: ${dueDate}`, pageWidth - margin, 88, { align: 'right' });

  // Client Details Box
  let y = 132;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 74, 6, 6, 'FD');

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('PREPARED FOR', margin + 14, y + 18);
  doc.text('PLACE OF SUPPLY', pageWidth - margin - 14, y + 18, { align: 'right' });

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(11);
  doc.text(client.name || 'Prospective Client', margin + 14, y + 34);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  if (client.company) doc.text(client.company, margin + 14, y + 48);
  doc.text([client.email, client.phone].filter(Boolean).join('  |  ') || 'Contact details pending', margin + 14, y + 61);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(placeOfSupply || 'Gujarat', pageWidth - margin - 14, y + 34, { align: 'right' });
  if (client.gstin) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(`Client GSTIN: ${client.gstin}`, pageWidth - margin - 14, y + 48, { align: 'right' });
  }

  y += 92;

  // Line Items Table
  const tableRows = items.map((it, idx) => [
    String(idx + 1),
    it.description || it.label || 'Service Item',
    it.sacCode || it.sac_code || '998314',
    String(it.quantity || 1),
    it.unitPrice === null ? 'Quote Req.' : formatINRForPDF(it.unitPrice ?? it.price ?? 0),
    it.amount === null ? 'Quote Req.' : formatINRForPDF(it.amount ?? (Number(it.unitPrice ?? it.price ?? 0) * Number(it.quantity || 1))),
  ]);

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    head: [['#', 'Description', 'SAC', 'Qty', 'Rate', 'Amount']],
    body: tableRows.length ? tableRows : [['1', 'Custom Digital Project Scope', '998314', '1', 'Quote Req.', 'Quote Req.']],
    headStyles: { fillColor: [7, 20, 38], textColor: [248, 250, 252], fontSize: 9, fontStyle: 'bold' },
    bodyStyles: { fontSize: 8.5, textColor: [15, 23, 42], cellPadding: 7 },
    alternateRowStyles: { fillColor: [244, 248, 252] },
    columnStyles: {
      0: { cellWidth: 26, halign: 'center' },
      2: { cellWidth: 56, halign: 'center' },
      3: { cellWidth: 38, halign: 'center' },
      4: { cellWidth: 92, halign: 'right' },
      5: { cellWidth: 96, halign: 'right', fontStyle: 'bold' },
    },
  });

  y = (doc.lastAutoTable?.finalY || y + 100) + 18;

  // Totals Summary Box
  const sumW = 240;
  const sumX = pageWidth - margin - sumW;
  const rows = [
    ['Subtotal', formatINRForPDF(subtotal)],
    ...(discount > 0 ? [['Discount', `- ${formatINRForPDF(discount)}`]] : []),
    ['Taxable Value', formatINRForPDF(taxableAmount)],
    ...(cgst > 0 ? [[`CGST (${gstRate / 2}%)`, formatINRForPDF(cgst)], [`SGST (${gstRate / 2}%)`, formatINRForPDF(sgst)]] : []),
    ...(igst > 0 ? [[`IGST (${gstRate}%)`, formatINRForPDF(igst)]] : []),
  ];

  doc.setFontSize(9);
  for (const [label, val] of rows) {
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(label, sumX, y);
    doc.setTextColor(15, 23, 42);
    doc.text(val, pageWidth - margin, y, { align: 'right' });
    y += 16;
  }

  doc.setFillColor(8, 26, 49);
  doc.roundedRect(sumX - 8, y - 4, sumW + 8, 26, 4, 4, 'F');
  doc.setTextColor(248, 250, 252);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('Grand Total', sumX, y + 13);
  doc.setTextColor(0, 229, 255);
  doc.text(formatINRForPDF(grandTotal), pageWidth - margin - 6, y + 13, { align: 'right' });

  // Amount in words
  y += 42;
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('AMOUNT IN WORDS', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(9);
  doc.text(numberToIndianWords(grandTotal), margin, y + 13);

  // Notes, Bank Details & Terms
  y += 34;
  if (notes) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text('SCOPE & NOTES', margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
    const lines = doc.splitTextToSize(notes, pageWidth - margin * 2);
    doc.text(lines, margin, y + 12);
    y += 16 + lines.length * 11;
  }

  if (bankDetails && bankDetails.accountNumber) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text('BANK DETAILS', margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
    doc.text(
      `${bankDetails.bankName || ''}  |  A/C: ${bankDetails.accountNumber}  |  IFSC: ${bankDetails.ifsc || ''}`,
      margin,
      y + 12
    );
    y += 30;
  }

  if (y < pageHeight - 90) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('TERMS & CONDITIONS', margin, pageHeight - 82);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    const termLines = doc.splitTextToSize(terms, pageWidth - margin * 2 - 140);
    doc.text(termLines, margin, pageHeight - 70);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(8.5);
    doc.text(`For ${company.legalName || 'CertWinX Private Limited'}`, pageWidth - margin, pageHeight - 70, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text('Authorized Signatory', pageWidth - margin, pageHeight - 40, { align: 'right' });
  }

  // Footer stripe
  doc.setFillColor(0, 140, 255);
  doc.rect(0, pageHeight - 6, pageWidth, 6, 'F');

  doc.save(`${docNumber}.pdf`);
}
