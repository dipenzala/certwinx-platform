/* ============================================================
   CERTWINX PRIVATE LIMITED — SINGLE SOURCE OF TRUTH CONFIG
   Verified Company Identity Only (No Fabricated GSTIN/CIN/Stats)
   ============================================================ */

export const SITE = {
  name: 'CertWinX',
  legalName: 'CertWinX Private Limited',
  fullName: 'CertWinX Private Limited',
  tagline: 'Your Vision. Our Intelligence. Infinite Possibilities.',
  altTagline: 'Engineering Intelligence. Creating Digital Excellence.',
  heroLabel: 'AI • SOFTWARE • DIGITAL EXPERIENCES',
  heroHeadlineTop: 'We Engineer',
  heroHeadlineAccent: 'Intelligence.',
  heroHeadlineBottom: 'We Build the Future.',
  heroDescription:
    'From AI-powered software and immersive websites to mobile applications and digital growth, CertWinX transforms ambitious ideas into intelligent digital experiences.',
  phone: import.meta.env.VITE_PHONE_NUMBER || '+91 81289 31029',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '918128931029',
  email: import.meta.env.VITE_EMAIL || 'info@certwinx.com',
  address:
    import.meta.env.VITE_OFFICE_ADDRESS ||
    '7-A Khodiyar Nagar, Near Shivam Gas Agency, Chandlodia, Ahmedabad – 382481, Gujarat, India',
  shortAddress: 'Chandlodia, Ahmedabad – 382481, Gujarat, India',
  city: 'Ahmedabad',
  state: 'Gujarat',
  country: 'India',
  hours: import.meta.env.VITE_WORKING_HOURS || 'Monday–Saturday, 9:00 AM–6:00 PM IST',
  website: 'https://www.certwinx.com',
  domain: 'www.certwinx.com',
  gstStatus: 'GST Registered (exact GSTIN configured by administrator via verified documents)',
  entityType: 'Private Limited Company',
  // Leave blank until verified official documents are entered via Admin Settings
  gstin: import.meta.env.VITE_COMPANY_GSTIN || '',
  cin: import.meta.env.VITE_COMPANY_CIN || '',
  defaultGstRate: 18,
};

export const getWhatsAppLink = (context = '') => {
  const msg = context
    ? `Hello CertWinX Team, I would like to discuss ${context}. Please share scope, timeline, and a tailored estimate.`
    : `Hello CertWinX Team, I would like to discuss a digital project (website, app, software, AI, or marketing). Please guide me on the next steps.`;
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
};

export const formatINR = (amount, options = {}) => {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '₹0';
  const { decimals = 0, suffix = '' } = options;
  return `₹${num.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}${suffix}`;
};

export const formatINRForPDF = (amount, decimals = 2) => {
  const num = Number(amount);
  if (!Number.isFinite(num)) return 'INR 0.00';
  return `INR ${num.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
};

export const calculateGST = ({
  subtotal = 0,
  discount = 0,
  gstRate = SITE.defaultGstRate,
  placeOfSupply = 'Gujarat',
  companyState = 'Gujarat',
}) => {
  const safeSubtotal = Math.max(0, Number(subtotal) || 0);
  const safeDiscount = Math.min(safeSubtotal, Math.max(0, Number(discount) || 0));
  const taxableAmount = safeSubtotal - safeDiscount;
  const rate = Math.max(0, Number(gstRate) || 0);
  const isIntraState =
    String(placeOfSupply || '').trim().toLowerCase() ===
    String(companyState || '').trim().toLowerCase();

  const totalTax = Math.round(((taxableAmount * rate) / 100) * 100) / 100;
  const cgst = isIntraState ? Math.round((totalTax / 2) * 100) / 100 : 0;
  const sgst = isIntraState ? Math.round((totalTax - cgst) * 100) / 100 : 0;
  const igst = isIntraState ? 0 : totalTax;
  const grandTotal = Math.round((taxableAmount + totalTax) * 100) / 100;

  return {
    subtotal: safeSubtotal,
    discount: safeDiscount,
    taxableAmount,
    gstRate: rate,
    isIntraState,
    cgst,
    sgst,
    igst,
    totalTax,
    grandTotal,
  };
};

export const numberToIndianWords = (amount) => {
  const num = Math.floor(Math.max(0, Number(amount) || 0));
  if (num === 0) return 'Rupees Zero Only';
  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen',
  ];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const twoDigits = (n) =>
    n < 20 ? ones[n] : `${tens[Math.floor(n / 10)]}${n % 10 ? ` ${ones[n % 10]}` : ''}`;

  const threeDigits = (n) => {
    const h = Math.floor(n / 100);
    const r = n % 100;
    return `${h ? `${ones[h]} Hundred${r ? ' ' : ''}` : ''}${r ? twoDigits(r) : ''}`;
  };

  let rem = num;
  const crore = Math.floor(rem / 10000000);
  rem %= 10000000;
  const lakh = Math.floor(rem / 100000);
  rem %= 100000;
  const thousand = Math.floor(rem / 1000);
  rem %= 1000;

  const parts = [];
  if (crore) parts.push(`${twoDigits(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (rem) parts.push(threeDigits(rem));

  return `Rupees ${parts.join(' ').trim()} Only`;
};

export const WHATSAPP_NUMBER = SITE.whatsapp;
export const PHONE_NUMBER = SITE.phone;
export const EMAIL = SITE.email;
export const OFFICE_ADDRESS = SITE.address;
export const WORKING_HOURS = SITE.hours;
export const WEBSITE = SITE.domain;
