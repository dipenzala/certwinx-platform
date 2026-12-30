// ============================================================================
// 15 DEDICATED AI UTILITY APPLICATIONS
// Live LLM calls route through server-side /api/winx-ai when AI_API_KEY is set.
// Transparent deterministic guided drafts work immediately without external keys.
// ============================================================================

export const AI_TOOLS = [
  {
    slug: 'ai-website-planner', name: 'AI Website Planner', category: 'Strategy', icon: 'Globe', serviceSlug: 'website-development',
    tagline: 'Generate a sitemap, page goals, and conversion layout plan from your business goal.',
    placeholder: 'e.g. Boutique dental clinic in Ahmedabad wanting online appointments and trust.',
    example: 'B2B solar EPC company targeting Gujarat factory owners for rooftop solar quotes.',
    fieldLabel: 'Describe your business and website goal',
    promptPrefix: 'Create a concise structured website sitemap, hero headline, key sections, and CTA plan for:',
  },
  {
    slug: 'ai-project-estimator', name: 'AI Project Estimator', category: 'Planning', icon: 'Calculator', serviceSlug: 'it-consulting',
    tagline: 'Break a rough idea into core modules, phases, and ballpark scope ranges.',
    placeholder: 'e.g. Online grocery delivery app with vendor panel and live order status.',
    example: 'Custom CRM for a 15-person real estate team with WhatsApp alerts and call logs.',
    fieldLabel: 'Describe what you want to build',
    promptPrefix: 'Outline MVP modules, technical architecture notes, delivery phases, and recommended package tier for:',
  },
  {
    slug: 'ai-business-name-generator', name: 'AI Business Name Generator', category: 'Branding', icon: 'Sparkles', serviceSlug: 'branding',
    tagline: 'Brainstorm crisp, memorable brand name directions and positioning angles.',
    placeholder: 'e.g. Eco-friendly cotton apparel brand for urban youth.',
    example: 'AI-powered accounting assistant software for Indian SMEs.',
    fieldLabel: 'Industry, audience & vibe',
    promptPrefix: 'Suggest 10 original brand name directions (grouped by modern, classic, and short) with positioning notes for:',
  },
  {
    slug: 'ai-slogan-generator', name: 'AI Slogan Generator', category: 'Branding', icon: 'Type', serviceSlug: 'branding',
    tagline: 'Craft sharp taglines and campaign one-liners aligned to your tone.',
    placeholder: 'e.g. Fast cold-pressed juice brand focused on freshness.',
    example: 'Premium interior design studio specializing in minimalist homes.',
    fieldLabel: 'Brand summary & desired tone',
    promptPrefix: 'Write 10 crisp, non-cliche slogans and hero taglines for:',
  },
  {
    slug: 'ai-logo-brief-generator', name: 'AI Logo Brief Generator', category: 'Design', icon: 'Palette', serviceSlug: 'branding',
    tagline: 'Turn raw ideas into a designer-ready creative brief before starting logo work.',
    placeholder: 'e.g. Logistics tech startup wanting speed, reliability, and global feel.',
    example: 'Ayurvedic skincare brand targeting premium retail buyers.',
    fieldLabel: 'Brand name, values & audience',
    promptPrefix: 'Draft a structured creative logo brief (mark style, color palette logic, typography, do/donts) for:',
  },
  {
    slug: 'ai-seo-content-planner', name: 'AI SEO Content Planner', category: 'Growth', icon: 'Search', serviceSlug: 'seo',
    tagline: 'Structure topic clusters, search intent angles, and monthly blog briefs.',
    placeholder: 'e.g. Custom ERP software for textile manufacturers in Gujarat.',
    example: 'Residential solar installation services in western India.',
    fieldLabel: 'Primary niche & target region',
    promptPrefix: 'Create a 4-pillar SEO topic cluster, 8 helpful article titles, and on-page FAQ ideas for:',
  },
  {
    slug: 'ai-social-media-generator', name: 'AI Social Media Generator', category: 'Marketing', icon: 'Share2', serviceSlug: 'digital-marketing',
    tagline: 'Draft structured weekly Instagram/LinkedIn post concepts, hooks, and captions.',
    placeholder: 'e.g. Launching a new weekend buffet at a family restaurant.',
    example: 'Announcing a new automated GST billing feature for SMEs.',
    fieldLabel: 'Campaign announcement or theme',
    promptPrefix: 'Generate a 7-day social content plan with post format, hook line, caption draft, and CTA for:',
  },
  {
    slug: 'ai-ad-copy-generator', name: 'AI Ad Copy Generator', category: 'Marketing', icon: 'Megaphone', serviceSlug: 'digital-marketing',
    tagline: 'Create split-test ready Meta & Google ad headline and primary-text variations.',
    placeholder: 'e.g. 2-day workshop on Tally & cloud accounting automation.',
    example: 'Custom D2C Shopify store redesign service for growing brands.',
    fieldLabel: 'Offer, audience & main benefit',
    promptPrefix: 'Write 5 compliant ad copy angles (hook, value, CTA) for Meta and Google Search promoting:',
  },
  {
    slug: 'ai-website-quality-auditor', name: 'AI Website Quality Auditor', category: 'Technical', icon: 'ShieldCheck', serviceSlug: 'website-development',
    tagline: 'Generate a structured pre-launch QA checklist covering UX, SEO, accessibility & speed.',
    placeholder: 'e.g. https://www.yourcompany.com — e-commerce clothing store',
    example: 'Corporate B2B engineering website with multi-page services.',
    fieldLabel: 'Public website URL & site type (checklist mode)',
    promptPrefix: 'Produce an honest, structured UX, SEO, accessibility, performance, and conversion audit checklist (no fabricated scores) for:',
  },
  {
    slug: 'ai-marketing-planner', name: 'AI Marketing Planner', category: 'Growth', icon: 'TrendingUp', serviceSlug: 'digital-marketing',
    tagline: 'Build a realistic 90-day funnel plan across organic, paid, content, and follow-up.',
    placeholder: 'e.g. Home renovation firm wanting steady qualified monthly leads.',
    example: 'New SaaS HR tool launching to 10–100 employee startups.',
    fieldLabel: 'Product, market & monthly focus',
    promptPrefix: 'Outline a 30-60-90 day digital marketing execution roadmap separating ad spend from creative/management tasks for:',
  },
  {
    slug: 'ai-app-feature-generator', name: 'AI App Feature Generator', category: 'Product', icon: 'Smartphone', serviceSlug: 'app-development',
    tagline: 'Prioritize MVP vs Phase-2 features, user roles, and notification hooks.',
    placeholder: 'e.g. Salon booking mobile app with loyalty points and stylist schedules.',
    example: 'Field sales visit tracker for pharma distributors.',
    fieldLabel: 'Mobile app concept & target users',
    promptPrefix: 'List user roles, MVP Phase-1 features, Phase-2 enhancements, and required APIs for:',
  },
  {
    slug: 'ai-automation-planner', name: 'AI Business Automation Planner', category: 'Automation', icon: 'Workflow', serviceSlug: 'business-automation',
    tagline: 'Map repetitive manual workflows into WhatsApp, CRM, n8n, and email automations.',
    placeholder: 'e.g. Leads arrive from Meta ads, copied manually to Excel, slow WhatsApp replies.',
    example: 'Monthly retainer invoices sent manually and payment reminders missed.',
    fieldLabel: 'Describe your current manual bottleneck',
    promptPrefix: 'Map trigger -> actions -> tools (WhatsApp API / n8n / CRM / Email) -> safeguards for automating:',
  },
  {
    slug: 'ai-product-description-generator', name: 'AI Product Description Generator', category: 'E-commerce', icon: 'ShoppingBag', serviceSlug: 'ecommerce-development',
    tagline: 'Draft clean product highlights, specs layout, and buyer-friendly FAQs.',
    placeholder: 'e.g. Insulated stainless steel 1L bottle, leak-proof lid, 24h cold.',
    example: 'Ergonomic mesh office chair with lumbar support and 3D armrests.',
    fieldLabel: 'Product name & factual specs',
    promptPrefix: 'Write a crisp e-commerce product title, intro, 5 factual bullet highlights, and 2 FAQs for:',
  },
  {
    slug: 'ai-proposal-generator', name: 'AI Proposal Generator', category: 'Sales', icon: 'FileText', serviceSlug: 'software-development',
    tagline: 'Structure a clean client-ready project proposal outline with milestones & scope.',
    placeholder: 'e.g. Redesigning corporate website + CRM lead integration in 6 weeks.',
    example: 'Developing a Flutter loyalty app for a retail chain.',
    fieldLabel: 'Client objective, deliverables & timeline',
    promptPrefix: 'Draft a structured executive proposal outline (objectives, scope, exclusions, milestones, assumptions) for:',
  },
  {
    slug: 'ai-technology-consultant', name: 'AI Technology Consultant', category: 'Strategy', icon: 'Cpu', serviceSlug: 'artificial-intelligence',
    tagline: 'Compare pragmatic stack choices, security trade-offs, and build-vs-buy options.',
    placeholder: 'e.g. Should we build a custom ERP or combine existing SaaS with API glue?',
    example: 'Best stack for a real-time 3D configurator connected to Shopify.',
    fieldLabel: 'Ask a technical architecture or stack question',
    promptPrefix: 'Provide a balanced, vendor-neutral technical recommendation covering options, trade-offs, and next steps for:',
  },
];

// Honest, deterministic guided fallback used when AI_API_KEY is not configured.
export function buildGuidedToolOutput(tool, input) {
  const clean = String(input || '').trim();
  const baseHeader = `[GUIDED DRAFT — Live LLM activates once AI_API_KEY is configured in server environment]\nTool: ${tool.name}\nInput: ${clean}\n`;
  switch (tool.slug) {
    case 'ai-website-planner':
      return `${baseHeader}
Suggested Sitemap:
1. Home — Clear headline, primary value statement, proof section, and Start Project CTA
2. About / Company — Legal identity, process, and capabilities
3. Services / Solutions — Structured pages with problem -> deliverable -> FAQ
4. Portfolio / Case Demos — Concept or verified work previews
5. Pricing / Estimator — Transparent baseline ranges or quote request
6. Contact — Validated inquiry form + direct WhatsApp & phone

Key Hero Direction:
• Headline: Lead directly with the outcome buyers want from "${clean.slice(0, 60)}"
• Primary Action: Request Consultation / Book Slot
• Secondary Action: Explore Services or Calculate Estimate`;
    case 'ai-website-quality-auditor':
      return `${baseHeader}
Pre-Launch Quality Audit Checklist (No fabricated scores — run Lighthouse/Playwright on live URL for metrics):
• Performance: Check hero image size (WebP/AVIF), lazy-load below-the-fold media, defer heavy scripts
• Mobile Responsiveness: Test 320px, 375px, 390px, 430px for zero horizontal overflow and tap targets >= 44px
• Accessibility: Verify text contrast >= 4.5:1, single H1, form labels, keyboard focus rings, alt text
• SEO: Unique title & meta description, canonical tag, XML sitemap, robots.txt, structured schema
• Conversion: Working contact form with server validation, clear CTA above fold, honest trust disclosures`;
    case 'ai-automation-planner':
      return `${baseHeader}
Recommended Automation Blueprint:
1. Trigger: Incoming webhook (Meta Lead Form / Website Form / WhatsApp / Email)
2. Validation: Deduplicate by phone/email and normalize country code
3. Action A (Instant): Store record in PostgreSQL CRM with timestamp & source tag
4. Action B (Instant): Send approved WhatsApp acknowledgement template
5. Action C (Internal): Assign lead to sales queue and schedule 15-min follow-up alert
6. Safeguard: Log failures to retry queue; keep human takeover always enabled`;
    default:
      return `${baseHeader}
Structured Framework for "${clean.slice(0, 90)}":
1. Core Objective: Clarify the primary audience action and measurable milestone.
2. Key Deliverables:
   • Defined requirement brief & approved structure
   • Primary creative/technical concept review
   • Production build & cross-device QA validation
   • Launch handover & post-launch tracking plan
3. Next Recommended Step: Share this draft via Request Proposal or chat with our engineering team to finalize exact commercial scope & timelines.`;
  }
}
