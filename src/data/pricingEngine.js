// ============================================================================
// CERTWINX SINGLE PRICING ENGINE (Shared by Builder, Calculator & Quotes)
// Matches server recalculation rules in api/calculate-quote.js
// ============================================================================

import { calculateGST } from '../lib/constants';

export const BUILDER_ITEMS = [
  { id: 'website_starter', category: 'Website', label: 'Starter Website (up to 5 pages)', price: 9999, cycle: 'one_time', weeks: 2 },
  { id: 'website_business', category: 'Website', label: 'Business Website (up to 10 pages)', price: 24999, cycle: 'one_time', weeks: 3 },
  { id: 'website_premium', category: 'Website', label: 'Premium Website (up to 20 pages)', price: 49999, cycle: 'one_time', weeks: 5 },
  { id: 'website_3d', category: 'Website', label: 'Elite 3D WebGL Experience', price: 99999, cycle: 'one_time', weeks: 7 },
  { id: 'ecommerce_starter', category: 'Website', label: 'E-commerce Starter', price: 29999, cycle: 'one_time', weeks: 4 },
  { id: 'ecommerce_business', category: 'Website', label: 'E-commerce Business', price: 59999, cycle: 'one_time', weeks: 6 },
  { id: 'app_android', category: 'Application', label: 'Basic Android Application', price: 49999, cycle: 'one_time', weeks: 6 },
  { id: 'app_cross', category: 'Application', label: 'Android & iOS Cross-Platform App', price: 149999, cycle: 'one_time', weeks: 10 },
  { id: 'crm_basic', category: 'CRM', label: 'Basic CRM Software', price: 49999, cycle: 'one_time', weeks: 5 },
  { id: 'crm_advanced', category: 'CRM', label: 'Advanced CRM Software', price: 99999, cycle: 'one_time', weeks: 8 },
  { id: 'hrms', category: 'ERP', label: 'HRMS Software', price: 79999, cycle: 'one_time', weeks: 8 },
  { id: 'erp', category: 'ERP', label: 'ERP Software', price: 249999, cycle: 'one_time', weeks: 16 },
  { id: 'ai_chatbot', category: 'AI', label: 'AI Chatbot Development', price: 14999, cycle: 'one_time', weeks: 2 },
  { id: 'whatsapp_automation', category: 'Automation', label: 'WhatsApp Business Automation', price: 19999, cycle: 'one_time', weeks: 2 },
  { id: 'ai_assistant', category: 'AI', label: 'AI Business Assistant', price: 39999, cycle: 'one_time', weeks: 4 },
  { id: 'ai_voice', category: 'AI', label: 'AI Voice Agent', price: 49999, cycle: 'one_time', weeks: 4 },
  { id: 'marketing_launch', category: 'Marketing', label: 'Digital Marketing — Launch', price: 9999, cycle: 'monthly', weeks: 1 },
  { id: 'marketing_growth', category: 'Marketing', label: 'Digital Marketing — Growth', price: 19999, cycle: 'monthly', weeks: 1 },
  { id: 'seo_local', category: 'SEO', label: 'Local SEO', price: 7999, cycle: 'monthly', weeks: 1 },
  { id: 'seo_business', category: 'SEO', label: 'Business SEO', price: 14999, cycle: 'monthly', weeks: 1 },
  { id: 'logo_design', category: 'Branding', label: 'Logo Design', price: 2999, cycle: 'one_time', weeks: 1 },
  { id: 'brand_identity', category: 'Branding', label: 'Complete Brand Identity', price: 19999, cycle: 'one_time', weeks: 2 },
  { id: 'video_reel', category: 'Video Editing', label: 'Premium Edited Reel', price: 2499, cycle: 'one_time', weeks: 1 },
  { id: 'cloud_setup', category: 'Cloud', label: 'Cloud & Infrastructure Setup', price: 14999, cycle: 'one_time', weeks: 2 },
  { id: 'maintenance_monthly', category: 'Maintenance', label: 'Technical Maintenance Retainer', price: 4999, cycle: 'monthly', weeks: 0 },
  { id: 'custom_enterprise', category: 'Custom Scope', label: 'Custom Enterprise / AI Architecture', price: null, cycle: 'custom', weeks: 0 },
];

export const CALCULATOR_RULES = {
  projectTypes: [
    { id: 'website', label: 'Business Website', basePrice: 12000, baseWeeks: 2 },
    { id: 'ecommerce', label: 'E-Commerce Platform', basePrice: 29999, baseWeeks: 4 },
    { id: 'mobile_app', label: 'Mobile Application (Android/iOS)', basePrice: 49999, baseWeeks: 6 },
    { id: 'web_app', label: 'Custom Software / CRM / ERP', basePrice: 49999, baseWeeks: 6 },
    { id: 'ai_system', label: 'AI Agent & Automation System', basePrice: 24999, baseWeeks: 3 },
    { id: 'all_in_one', label: 'Complete Digital Bundle', basePrice: 74999, baseWeeks: 7 },
  ],
  complexities: [
    { id: 'standard', label: 'Standard', multiplier: 1.0, note: 'Clean responsive UI with proven patterns' },
    { id: 'premium', label: 'Premium', multiplier: 1.35, note: 'Bespoke design system & polished micro-interactions' },
    { id: 'luxury', label: 'Luxury', multiplier: 1.65, note: 'Editorial art direction & bespoke animations' },
    { id: 'interactive_3d', label: 'Interactive 3D', multiplier: 2.1, note: 'Three.js hero scene & scroll choreography' },
    { id: 'advanced_webgl', label: 'Advanced WebGL', multiplier: 2.75, note: 'Full multi-scene WebGL storytelling experience' },
  ],
  features: [
    { id: 'admin', label: 'Admin Dashboard', price: 12000, weeks: 1 },
    { id: 'auth', label: 'Customer Login / Portal', price: 10000, weeks: 1 },
    { id: 'payments', label: 'Payment Gateway (Razorpay)', price: 8000, weeks: 1 },
    { id: 'crm', label: 'CRM Pipeline Module', price: 18000, weeks: 2 },
    { id: 'ai_bot', label: 'AI Chatbot Integration', price: 14999, weeks: 1 },
    { id: 'booking', label: 'Booking & Scheduling System', price: 12000, weeks: 1 },
    { id: 'ecommerce', label: 'Cart, Orders & Inventory', price: 16000, weeks: 2 },
    { id: 'mobile', label: 'Mobile Companion App', price: 55000, weeks: 5 },
    { id: 'apis', label: 'Custom API Integrations', price: 10000, weeks: 1 },
    { id: 'whatsapp', label: 'WhatsApp Business Integration', price: 9999, weeks: 1 },
    { id: 'multilang', label: 'Multi-language (EN / HI)', price: 8000, weeks: 1 },
    { id: 'reports', label: 'Analytics & PDF Reports', price: 10000, weeks: 1 },
  ],
  timelines: [
    { id: 'standard', label: 'Standard Pace', multiplier: 1.0, note: 'Recommended quality timeline' },
    { id: 'accelerated', label: 'Accelerated (+20%)', multiplier: 1.2, note: 'Priority sprint scheduling' },
    { id: 'flexible', label: 'Flexible (-5%)', multiplier: 0.95, note: 'Phased milestone delivery' },
  ],
  supports: [
    { id: 'basic', label: 'Standard Launch Support (30 days)', monthlyFee: 0 },
    { id: 'care', label: 'Care Plan (updates & backups)', monthlyFee: 4999 },
    { id: 'growth', label: 'Priority Growth Support & SLA', monthlyFee: 11999 },
  ],
};

export function calculateBuilderEstimate({ selections = [], placeOfSupply = 'Gujarat', gstRate = 18, discountPercent = 0 }) {
  const uniqueMap = new Map();
  for (const s of selections) {
    const item = BUILDER_ITEMS.find((b) => b.id === s.id);
    if (!item) continue;
    const qty = Math.min(50, Math.max(1, Number(s.quantity) || 1));
    uniqueMap.set(item.id, { ...item, quantity: qty });
  }

  let oneTimeSubtotal = 0;
  let monthlySubtotal = 0;
  let maxWeeks = 0;
  let hasQuoteRequired = false;
  const lines = [];

  for (const item of uniqueMap.values()) {
    if (item.price === null) {
      hasQuoteRequired = true;
      lines.push({ ...item, amount: null });
      continue;
    }
    const amount = item.price * item.quantity;
    if (item.cycle === 'monthly') monthlySubtotal += amount;
    else oneTimeSubtotal += amount;
    maxWeeks = Math.max(maxWeeks, item.weeks || 0);
    lines.push({ ...item, amount });
  }

  const combinedSubtotal = oneTimeSubtotal + monthlySubtotal;
  const discountAmount = Math.round(combinedSubtotal * (Math.min(30, Math.max(0, discountPercent)) / 100));
  const gst = calculateGST({ subtotal: combinedSubtotal, discount: discountAmount, gstRate, placeOfSupply });

  return {
    lines,
    oneTimeSubtotal,
    monthlySubtotal,
    hasQuoteRequired,
    estimatedWeeks: maxWeeks || (lines.length ? 2 : 0),
    ...gst,
  };
}

export function calculateProjectEstimate({
  projectTypeId = 'website',
  sizeCount = 8,
  complexityId = 'premium',
  featureIds = [],
  timelineId = 'standard',
  supportId = 'basic',
  placeOfSupply = 'Gujarat',
  gstRate = 18,
}) {
  const pType = CALCULATOR_RULES.projectTypes.find((p) => p.id === projectTypeId) || CALCULATOR_RULES.projectTypes[0];
  const comp = CALCULATOR_RULES.complexities.find((c) => c.id === complexityId) || CALCULATOR_RULES.complexities[0];
  const time = CALCULATOR_RULES.timelines.find((t) => t.id === timelineId) || CALCULATOR_RULES.timelines[0];
  const supp = CALCULATOR_RULES.supports.find((s) => s.id === supportId) || CALCULATOR_RULES.supports[0];

  const extraScreens = Math.max(0, Number(sizeCount || 5) - 5);
  const perScreenRate = pType.id === 'mobile_app' ? 3500 : 1800;
  const sizeCost = extraScreens * perScreenRate;
  const baseWithSize = pType.basePrice + sizeCost;
  const complexityUplift = Math.round(baseWithSize * (comp.multiplier - 1));
  const featureItems = CALCULATOR_RULES.features.filter((f) => featureIds.includes(f.id));
  const featuresCost = featureItems.reduce((sum, f) => sum + f.price, 0);
  const preTimelineSubtotal = baseWithSize + complexityUplift + featuresCost;
  const timelineAdjustment = Math.round(preTimelineSubtotal * (time.multiplier - 1));
  const oneTimeSubtotal = Math.max(0, preTimelineSubtotal + timelineAdjustment);
  const monthlyRecurring = supp.monthlyFee;

  const estimatedWeeks = Math.max(
    1,
    Math.round((pType.baseWeeks + extraScreens * 0.15 + featureItems.reduce((s, f) => s + f.weeks, 0)) / (time.id === 'accelerated' ? 1.25 : 1))
  );

  const gst = calculateGST({ subtotal: oneTimeSubtotal, discount: 0, gstRate, placeOfSupply });

  let recommendedPackage = { slug: 'business-website', name: 'Business Website' };
  if (pType.id === 'mobile_app') recommendedPackage = { slug: 'app-android-ios', name: 'Android & iOS Application' };
  else if (pType.id === 'ecommerce') recommendedPackage = { slug: 'ecommerce-business', name: 'E-commerce Business' };
  else if (pType.id === 'web_app') recommendedPackage = { slug: 'advanced-crm', name: 'Advanced CRM / Custom Software' };
  else if (pType.id === 'ai_system') recommendedPackage = { slug: 'ai-business-assistant', name: 'AI Business Assistant' };
  else if (pType.id === 'all_in_one') recommendedPackage = { slug: 'business-growth-bundle', name: 'Business Growth Bundle' };
  else if (comp.id === 'interactive_3d' || comp.id === 'advanced_webgl') recommendedPackage = { slug: 'elite-3d-experience', name: 'Elite 3D Experience' };

  return {
    projectType: pType,
    complexity: comp,
    timeline: time,
    support: supp,
    sizeCount,
    baseCost: pType.basePrice,
    sizeCost,
    complexityUplift,
    featureItems,
    featuresCost,
    timelineAdjustment,
    oneTimeSubtotal,
    monthlyRecurring,
    estimatedWeeks,
    recommendedPackage,
    ...gst,
  };
}
