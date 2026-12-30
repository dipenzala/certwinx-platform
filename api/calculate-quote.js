// ============================================================================
// CERTWINX VERCEL SERVERLESS FUNCTION — AUTHORITATIVE QUOTE RECALCULATION
// Route: POST /api/calculate-quote
// Never trusts client-submitted totals. Computes totals from server pricing rules.
// ============================================================================

const BASE_PRICES = {
  website_starter: { label: 'Starter Website (up to 5 pages)', price: 9999, cycle: 'one_time', weeks: 2 },
  website_business: { label: 'Business Website (up to 10 pages)', price: 24999, cycle: 'one_time', weeks: 3 },
  website_premium: { label: 'Premium Website (up to 20 pages)', price: 49999, cycle: 'one_time', weeks: 5 },
  website_3d: { label: 'Elite 3D WebGL Experience', price: 99999, cycle: 'one_time', weeks: 7 },
  ecommerce_starter: { label: 'E-commerce Starter', price: 29999, cycle: 'one_time', weeks: 4 },
  ecommerce_business: { label: 'E-commerce Business', price: 59999, cycle: 'one_time', weeks: 6 },
  app_android: { label: 'Basic Android Application', price: 49999, cycle: 'one_time', weeks: 6 },
  app_cross: { label: 'Android & iOS Cross-Platform App', price: 149999, cycle: 'one_time', weeks: 10 },
  crm_basic: { label: 'Basic CRM Software', price: 49999, cycle: 'one_time', weeks: 5 },
  crm_advanced: { label: 'Advanced CRM Software', price: 99999, cycle: 'one_time', weeks: 8 },
  hrms: { label: 'HRMS Software', price: 79999, cycle: 'one_time', weeks: 8 },
  erp: { label: 'ERP Software', price: 249999, cycle: 'one_time', weeks: 16 },
  ai_chatbot: { label: 'AI Chatbot Development', price: 14999, cycle: 'one_time', weeks: 2 },
  whatsapp_automation: { label: 'WhatsApp Business Automation', price: 19999, cycle: 'one_time', weeks: 2 },
  ai_assistant: { label: 'AI Business Assistant', price: 39999, cycle: 'one_time', weeks: 4 },
  ai_voice: { label: 'AI Voice Agent', price: 49999, cycle: 'one_time', weeks: 4 },
  marketing_launch: { label: 'Digital Marketing — Launch', price: 9999, cycle: 'monthly', weeks: 1 },
  marketing_growth: { label: 'Digital Marketing — Growth', price: 19999, cycle: 'monthly', weeks: 1 },
  seo_local: { label: 'Local SEO', price: 7999, cycle: 'monthly', weeks: 1 },
  seo_business: { label: 'Business SEO', price: 14999, cycle: 'monthly', weeks: 1 },
  logo_design: { label: 'Logo Design', price: 2999, cycle: 'one_time', weeks: 1 },
  brand_identity: { label: 'Complete Brand Identity', price: 19999, cycle: 'one_time', weeks: 2 },
  video_reel: { label: 'Premium Edited Reel', price: 2499, cycle: 'one_time', weeks: 1 },
  cloud_setup: { label: 'Cloud & Infrastructure Setup', price: 14999, cycle: 'one_time', weeks: 2 },
  maintenance_monthly: { label: 'Annual/Monthly Technical Maintenance', price: 4999, cycle: 'monthly', weeks: 0 },
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  let body = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  } catch {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }

  const items = Array.isArray(body.items) ? body.items : [];
  const placeOfSupply = String(body.placeOfSupply || 'Gujarat');
  const gstRate = 18;

  let oneTimeSubtotal = 0;
  let monthlySubtotal = 0;
  let totalWeeks = 0;
  const lineItems = [];
  const seen = new Set();

  for (const item of items) {
    const key = String(item.id || '');
    const qty = Math.min(50, Math.max(1, parseInt(item.quantity || 1, 10) || 1));
    const catalogItem = BASE_PRICES[key];
    if (!catalogItem || seen.has(key)) continue;
    seen.add(key);

    const amount = catalogItem.price * qty;
    if (catalogItem.cycle === 'monthly') {
      monthlySubtotal += amount;
    } else {
      oneTimeSubtotal += amount;
    }
    totalWeeks = Math.max(totalWeeks, catalogItem.weeks);
    lineItems.push({
      id: key,
      label: catalogItem.label,
      quantity: qty,
      unitPrice: catalogItem.price,
      amount,
      cycle: catalogItem.cycle,
    });
  }

  const combinedSubtotal = oneTimeSubtotal + monthlySubtotal;
  const isIntraState = placeOfSupply.trim().toLowerCase() === 'gujarat';
  const totalTax = Math.round(combinedSubtotal * (gstRate / 100) * 100) / 100;
  const cgst = isIntraState ? Math.round((totalTax / 2) * 100) / 100 : 0;
  const sgst = isIntraState ? Math.round((totalTax - cgst) * 100) / 100 : 0;
  const igst = isIntraState ? 0 : totalTax;

  return res.status(200).json({
    success: true,
    authoritative: true,
    currency: 'INR',
    lineItems,
    oneTimeSubtotal,
    monthlySubtotal,
    subtotal: combinedSubtotal,
    gstRate,
    isIntraState,
    cgst,
    sgst,
    igst,
    totalTax,
    grandTotal: Math.round((combinedSubtotal + totalTax) * 100) / 100,
    estimatedWeeks: totalWeeks,
    disclaimer: 'Editable proposal estimate. Final commercial quote confirmed after scope review. Third-party API, hosting, ad spend, and licenses billed separately.',
  });
}
