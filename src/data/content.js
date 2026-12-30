// ============================================================================
// CERTWINX EDITORIAL CONTENT — ZERO FABRICATED REVIEWS, CLIENTS OR STATS
// All demonstration showcase projects are explicitly labeled `isConcept: true`.
// ============================================================================

export const CONCEPT_PORTFOLIO = [
  {
    slug: 'nova-commerce-3d-concept',
    title: 'Aether Audio — 3D Product Launch Experience',
    industry: 'E-commerce',
    category: '3D Website & E-commerce',
    clientLabel: 'Concept Demonstration',
    isConcept: true,
    status: 'concept',
    accent: '#008CFF',
    challenge:
      'Demonstrating how flagship hardware brands can move beyond flat photo grids to an interactive spatial product reveal that keeps checkout simple.',
    solution:
      'A WebGL hero stage paired with instant variant switching, crisp performance-tuned imagery, and a streamlined checkout flow.',
    techStack: ['React', 'Three.js', 'GSAP', 'Tailwind CSS', 'Razorpay Ready'],
    scope: ['3D Hero Storytelling', 'Storefront UI System', 'Mobile Responsive Layout', 'Checkout UX'],
    verifiedResults: 'Concept prototype built for capability demonstration (not a live client claim).',
    highlights: ['Spatial hero interaction', 'Sub-second UI state changes', 'Adaptive mobile tier'],
  },
  {
    slug: 'pulse-crm-os-concept',
    title: 'PulseOS — Multi-Role Revenue CRM & Billing',
    industry: 'Professional Services',
    category: 'Custom Software',
    clientLabel: 'Concept Demonstration',
    isConcept: true,
    status: 'concept',
    accent: '#174BFF',
    challenge:
      'Replacing scattered lead sheets, manual Word quotations, and email follow-ups with one connected operational dashboard.',
    solution:
      'PostgreSQL-backed lead pipeline with RBAC, automated GST quotation PDF generation, follow-up timelines, and client approval workflows.',
    techStack: ['React', 'PostgreSQL', 'Supabase RLS', 'Node.js', 'jsPDF'],
    scope: ['9-Stage Lead Pipeline', 'GST Quotation Engine', 'Client Portal', 'Audit Logging'],
    verifiedResults: 'Concept demonstration architecture — mirrors the live CertWinX internal OS.',
    highlights: ['Row-level security', 'Financial-year invoice numbering', 'CSV & PDF exports'],
  },
  {
    slug: 'dineflow-ordering-concept',
    title: 'DineFlow — Commission-Free Restaurant Ordering',
    industry: 'Restaurants',
    category: 'Mobile App & Automation',
    clientLabel: 'Concept Demonstration',
    isConcept: true,
    status: 'concept',
    accent: '#00E5FF',
    challenge:
      'Helping independent restaurants own customer relationships and accept direct orders without heavy third-party aggregator friction.',
    solution:
      'Cross-platform mobile ordering interface paired with live order status updates, WhatsApp receipts, and local search optimization.',
    techStack: ['Flutter', 'WhatsApp API', 'Node.js', 'PostgreSQL'],
    scope: ['Ordering Mobile UI', 'Menu & Variant Manager', 'WhatsApp Alerts', 'Local SEO Blueprint'],
    verifiedResults: 'Concept demonstration illustrating CertWinX restaurant solution architecture.',
    highlights: ['One-tap reorder flow', 'Instant WhatsApp confirmation', 'Admin kitchen queue'],
  },
  {
    slug: 'orbit-ai-desk-concept',
    title: 'OrbitDesk — Grounded AI Customer Assistant',
    industry: 'Healthcare',
    category: 'AI Solutions',
    clientLabel: 'Concept Demonstration',
    isConcept: true,
    status: 'concept',
    accent: '#64D8FF',
    challenge:
      'Answering repetitive appointment, hours, and service queries accurately while preventing AI hallucinations and protecting patient privacy.',
    solution:
      'Server-side LLM proxy restricted strictly to an admin-approved knowledge base, with explicit consent checks and human escalation.',
    techStack: ['Node.js Serverless', 'LLM APIs', 'Knowledge Retrieval', 'React'],
    scope: ['Knowledge Base Engine', 'Consent & Rate Limiting', 'Guided Fallback', 'WhatsApp Handoff'],
    verifiedResults: 'Concept demonstration — mirrors the WinX AI engine powering this platform.',
    highlights: ['Zero exposed API keys', 'English + Hinglish ready', 'Deterministic fallback'],
  },
];

export const TECH_STACK = [
  { name: 'React 18 / Next.js', group: 'Frontend' },
  { name: 'Three.js / WebGL', group: '3D & Motion' },
  { name: 'GSAP / Lenis', group: 'Choreography' },
  { name: 'Flutter / React Native', group: 'Mobile' },
  { name: 'Node.js / Express', group: 'Backend' },
  { name: 'PostgreSQL / Supabase', group: 'Database' },
  { name: 'OpenAI / Gemini APIs', group: 'AI Systems' },
  { name: 'WhatsApp Business API', group: 'Automation' },
  { name: 'n8n / Zapier / Make', group: 'Workflows' },
  { name: 'AWS / Vercel / GCP', group: 'Cloud' },
  { name: 'Razorpay / Webhooks', group: 'Payments' },
  { name: 'Tailwind CSS / Figma', group: 'Design' },
];

export const DEVELOPMENT_PROCESS = [
  { step: '01', title: 'Discovery & Scope', desc: 'Understand goals, target users, required integrations, and realistic constraints.' },
  { step: '02', title: 'Architecture & UX', desc: 'Map sitemap, database schema, security model, and responsive interface prototypes.' },
  { step: '03', title: 'Engineering & AI', desc: 'Build clean frontend, backend APIs, 3D visuals, and automations in transparent milestones.' },
  { step: '04', title: 'QA & Performance', desc: 'Verify responsive breakpoints, security policies, accessibility, and real build output.' },
  { step: '05', title: 'Launch & Support', desc: 'Deploy cleanly, hand over documentation, and stay on board with structured support.' },
];

export const FAQS = [
  {
    q: 'Are the prices listed on the website final?',
    a: 'All listed prices are initial editable starting proposals in Indian Rupees (INR). Final commercial quotations are confirmed after reviewing your exact scope, third-party APIs, hosting, ad budgets, and applicable GST.',
  },
  {
    q: 'Does CertWinX guarantee SEO rankings, leads, or revenue?',
    a: 'No. We commit to disciplined engineering, transparent reporting, and best-practice execution. Market outcomes depend on competition, budget, product-market fit, and advertising spend.',
  },
  {
    q: 'How does the AI assistant (WinX AI) handle my data?',
    a: 'WinX AI runs through a server-side API so provider keys stay hidden. It asks for consent before recording personal inquiry details, supports English and Hinglish, and switches transparently to a guided service finder when AI credentials are not configured.',
  },
  {
    q: 'Can I request a custom combination of website, app, CRM, and marketing?',
    a: 'Yes. Use the Build Your Own Package tool or the Smart Project Cost Calculator to assemble your exact scope, download a branded PDF estimate, and share it directly with our team.',
  },
  {
    q: 'Will 3D and WebGL animations slow down mobile devices?',
    a: 'No. Our motion engine automatically scales particle density and effects across hardware tiers (Level 0 Reduced Motion to Level 3 High-Performance Desktop), and visitors can manually switch modes anytime.',
  },
  {
    q: 'What happened to the previous startup/compliance advisory pages?',
    a: 'CertWinX has repositioned completely as an AI-powered IT solutions and digital transformation company. Legacy advisory URLs display clear retired-service notices instead of misleading redirects.',
  },
];

export const BLOG_POSTS = [
  {
    slug: 'designing-3d-websites-that-still-convert',
    title: 'Designing Interactive 3D Websites That Still Load Fast and Convert',
    category: 'Creative Engineering',
    readTime: '5 min read',
    author: 'CertWinX Engineering',
    excerpt:
      'How to balance Three.js storytelling, adaptive hardware quality tiers, semantic HTML, and crisp calls to action without sacrificing usability.',
    sections: [
      {
        heading: 'Start with Clear Narrative Purpose',
        body: 'Every 3D scene should reinforce what your product or service does. Abstract motion for its own sake competes with headlines and obscures the next action a buyer should take.',
      },
      {
        heading: 'Tier Your Motion Intensity',
        body: 'Use hardware detection and user preferences to ship four distinct modes: Reduced Motion, Lightweight Mobile, Standard Desktop, and High-Performance Desktop. Always provide a graceful static fallback when WebGL is unavailable.',
      },
      {
        heading: 'Protect Core Conversion Paths',
        body: 'Keep navigation predictable, headings legible, forms native, and buttons keyboard-accessible. Never place bright particles directly behind primary copy.',
      },
    ],
  },
  {
    slug: 'practical-ai-agents-for-indian-smes',
    title: 'Practical AI Agents & WhatsApp Automation for Growing Businesses',
    category: 'AI & Automation',
    readTime: '4 min read',
    author: 'CertWinX AI Desk',
    excerpt:
      'Moving past hype: grounding AI assistants in approved business knowledge, protecting API keys on the server, and keeping humans in the loop.',
    sections: [
      {
        heading: 'Ground Responses in Approved Data',
        body: 'Never let a public chatbot invent pricing or guarantees. Feed it an admin-approved knowledge base and enforce strict fallback behavior when information is missing.',
      },
      {
        heading: 'Server-Side Keys and Consent First',
        body: 'Proxy every LLM request through a rate-limited server endpoint, set token budgets, and ask for explicit visitor consent before saving personal contact records.',
      },
      {
        heading: 'Connect Automation to Real Workflows',
        body: 'Pair AI qualification with instant CRM lead records, WhatsApp acknowledgments, and scheduled follow-ups so sales teams step in at the right moment.',
      },
    ],
  },
  {
    slug: 'choosing-website-vs-custom-software-vs-app',
    title: 'Website vs Mobile App vs Custom Software: What Should You Build First?',
    category: 'Product Strategy',
    readTime: '4 min read',
    author: 'CertWinX Strategy',
    excerpt:
      'A practical decision guide for founders choosing between a fast launch website, an e-commerce platform, a cross-platform app, or an internal CRM/ERP.',
    sections: [
      {
        heading: 'Validate Demand with Web First',
        body: 'Most businesses see the fastest ROI from a fast, responsive website paired with WhatsApp inquiry routing and clean analytics before investing in native mobile apps.',
      },
      {
        heading: 'Go Mobile When Habit & Hardware Matter',
        body: 'Build an Android/iOS app when customers order repeatedly, rely on push alerts, scan QR codes, or use GPS tracking.',
      },
      {
        heading: 'Build Custom Software When Spreadsheets Break',
        body: 'Once multiple teams manage leads, invoices, stock, and approvals across conflicting sheets, a role-based CRM/ERP pays back through clarity and fewer errors.',
      },
    ],
  },
];

export const RETIRED_LEGACY_ROUTES = [
  { path: '/certifications', label: 'Certifications & Accreditations' },
  { path: '/startup', label: 'Startup India / DPIIT Advisory' },
  { path: '/msme', label: 'MSME Registration Advisory' },
  { path: '/funding', label: 'Government Funding Advisory' },
  { path: '/schemes', label: 'Government Schemes Directory' },
  { path: '/schemes/:slug', label: 'Government Scheme Detail' },
  { path: '/eligibility', label: 'Scheme Eligibility Checker' },
  { path: '/eligibility/80-iac', label: 'Section 80-IAC Eligibility' },
  { path: '/eligibility/results', label: 'Eligibility Results' },
  { path: '/tools', label: 'Legacy Advisory Tools' },
  { path: '/tools/:toolId', label: 'Legacy Advisory Tool' },
  { path: '/resources', label: 'Legacy Resources' },
];
