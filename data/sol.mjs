const e = [
    {
      slug: "startup-launch-stack",
      name: "Startup Launch Stack",
      category: "Growth",
      summary:
        "Go from concept to live brand, website, pitch deck, email, and lead capture cleanly.",
      services: [
        "business-website",
        "brand-identity-system",
        "pitch-deck-design",
        "mvp-product-roadmap",
      ],
    },
    {
      slug: "d2c-commerce-engine",
      name: "D2C Commerce Engine",
      category: "Commerce",
      summary:
        "Custom storefronts, payment verification, GST receipts, retention flows, and ads.",
      services: [
        "custom-d2c-storefront",
        "ecommerce-mobile-app",
        "checkout-payment-optimization",
        "meta-advertising",
      ],
    },
    {
      slug: "sales-automation-hub",
      name: "Sales & Lead Automation Hub",
      category: "Automation",
      summary:
        "Capture, qualify, route, and follow up inquiries across web, WhatsApp, and CRM.",
      services: [
        "crm-software",
        "whatsapp-business-api",
        "ai-sales-assistant",
        "lead-distribution-automation",
      ],
    },
    {
      slug: "enterprise-operations-suite",
      name: "Enterprise Operations Suite",
      category: "Operations",
      summary:
        "Unify ERP, HRMS, inventory, GST billing, and role-based approval workflows.",
      services: [
        "erp-software",
        "hrms-software",
        "inventory-management",
        "billing-invoicing-software",
      ],
    },
    {
      slug: "ai-support-copilot",
      name: "AI Support Copilot Stack",
      category: "AI Systems",
      summary:
        "Knowledge-grounded chat & voice support paired with instant human escalation.",
      services: [
        "ai-chatbot-development",
        "ai-knowledge-base",
        "ai-voice-agents",
        "ai-customer-support",
      ],
    },
    {
      slug: "interactive-3d-flagship",
      name: "Interactive 3D Brand Flagship",
      category: "Experience",
      summary:
        "Real-time WebGL product storytelling, custom shaders, and mobile-safe fallbacks.",
      services: [
        "3d-animated-website",
        "3d-product-configurator",
        "3d-product-animation",
        "design-system-architecture",
      ],
    },
    {
      slug: "healthcare-digital-clinic",
      name: "Digital Clinic & OPD Suite",
      category: "Industry",
      summary:
        "Appointments, patient records, billing, and WhatsApp reminder automation.",
      services: [
        "hospital-management-system",
        "healthcare-mobile-app",
        "ai-appointment-booking",
        "appointment-automation",
      ],
    },
    {
      slug: "education-campus-cloud",
      name: "Connected Campus Platform",
      category: "Industry",
      summary:
        "Admissions, student attendance, fee tracking, parent alerts, and LMS delivery.",
      services: [
        "school-management-system",
        "educational-portal",
        "education-mobile-app",
        "whatsapp-business-api",
      ],
    },
  ],
  a = [
    {
      slug: "winx-crm",
      name: "WinX CRM",
      status: "Customizable Platform",
      demoSlug: "crm",
      summary:
        "9-stage sales pipeline with source attribution, follow-ups, notes, and CSV exports.",
    },
    {
      slug: "winx-hrms",
      name: "WinX HRMS",
      status: "Customizable Platform",
      demoSlug: "hrms",
      summary:
        "Attendance logs, leave approvals, employee profiles, and payroll export structures.",
    },
    {
      slug: "winx-bill",
      name: "WinX GST Billing",
      status: "Customizable Platform",
      demoSlug: "billing",
      summary:
        "Quotations, proforma invoices, CGST/SGST/IGST logic, and branded PDF exports.",
    },
    {
      slug: "winx-ai-desk",
      name: "WinX AI Consultant",
      status: "Live Sandbox / API Ready",
      demoSlug: "ai-assistant",
      summary:
        "English/Hinglish conversational assistant with consent-based lead capture & fallback.",
    },
    {
      slug: "winx-inventory",
      name: "WinX Stock Ledger",
      status: "Customizable Platform",
      demoSlug: "inventory-management",
      summary:
        "Multi-warehouse stock tracking, low-stock thresholds, and purchase logging.",
    },
    {
      slug: "winx-projects",
      name: "WinX Project Portal",
      status: "Customizable Platform",
      demoSlug: "project-management",
      summary:
        "Client-facing milestone reviews, Kanban tasks, tickets, and deliverable approvals.",
    },
  ],
  t = [
    {
      role: "Engineering & Full-Stack",
      focus:
        "React, Next.js, Node.js, Python, PostgreSQL, Supabase, API architecture & QA.",
    },
    {
      role: "3D, WebGL & Motion",
      focus:
        "Three.js, React Three Fiber, GLSL shaders, GSAP storytelling, and Blender pipelines.",
    },
    {
      role: "AI & Automation",
      focus:
        "LLM integrations, RAG knowledge bases, WhatsApp Business API, n8n, and workflow logic.",
    },
    {
      role: "UI/UX & Brand Systems",
      focus:
        "Design tokens, Figma prototyping, accessible layouts, identity, and packaging.",
    },
    {
      role: "Growth, SEO & Media",
      focus:
        "Technical SEO, Meta/Google campaigns, reels editing, motion graphics, and reporting.",
    },
    {
      role: "Cloud & Reliability",
      focus:
        "AWS/Azure/GCP deployments, CI/CD, security reviews, monitoring, and AMC support.",
    },
  ],
  s = [
    {
      term: "WebGL / GLSL",
      def: "Browser GPU rendering API and shading language used for real-time 3D scenes, lighting, and custom visual effects.",
    },
    {
      term: "RLS (Row Level Security)",
      def: "PostgreSQL database rules enforcing that each client or staff role can only access authorized records.",
    },
    {
      term: "RAG (Retrieval-Augmented Generation)",
      def: "AI architecture that retrieves approved company documents before generating grounded, cited responses.",
    },
    {
      term: "AEO / GEO",
      def: "Answer Engine and Generative Engine Optimization — structuring factual content clearly for AI-powered search.",
    },
    {
      term: "Core Web Vitals (LCP, CLS, INP)",
      def: "User-experience metrics measuring loading speed, visual stability, and interaction responsiveness.",
    },
    {
      term: "CGST / SGST / IGST",
      def: "Indian GST tax components applied based on intra-state vs inter-state place of supply.",
    },
    {
      term: "CI/CD Pipeline",
      def: "Automated build, verification, and deployment workflow ensuring consistent, tested releases.",
    },
    {
      term: "API Webhook",
      def: "Event-driven HTTP callback allowing services like payment gateways or WhatsApp to notify your backend reliably.",
    },
    {
      term: "Progressive Enhancement",
      def: "Delivering fast, accessible baseline content even when WebGL, heavy scripts, or motion are unavailable.",
    },
    {
      term: "SAC Code",
      def: "Services Accounting Code used under India’s GST regime to classify IT, software, and digital services.",
    },
  ],
  n = [
    {
      slug: "planning-a-3d-website",
      title: "How to Plan a Fast 3D Website Without Hurting Mobile Users",
      readTime: "6 min guide",
      summary:
        "Choosing where WebGL adds real storytelling value, sizing particle budgets, and building accessible fallbacks.",
    },
    {
      slug: "crm-vs-erp-guide",
      title: "CRM vs ERP vs HRMS: Picking the Right First Internal System",
      readTime: "5 min guide",
      summary:
        "Sequence your operational software investments so teams adopt cleanly without spreadsheet chaos.",
    },
    {
      slug: "whatsapp-crm-automation",
      title: "Designing Reliable WhatsApp + CRM Lead Follow-Up Flows",
      readTime: "5 min guide",
      summary:
        "Separating automated acknowledgements from human sales conversations while keeping opt-in hygiene.",
    },
    {
      slug: "preparing-gst-billing-data",
      title: "Checklist Before Issuing Automated GST Tax Invoices in India",
      readTime: "4 min guide",
      summary:
        "Verifying GSTIN, legal address, SAC codes, place of supply, and financial-year numbering rules.",
    },
  ],
  i = [
    {
      name: "Agency White-Label Delivery",
      summary:
        "Confidential web, mobile, and 3D engineering capacity for creative & marketing agencies.",
    },
    {
      name: "Technology Integration Partners",
      summary:
        "Collaborating with cloud, telephony, ERP, and payment specialists on enterprise rollouts.",
    },
    {
      name: "Referral & Channel Partners",
      summary:
        "Structured introduction agreements for consultants and business advisors.",
    },
  ];
export { n as G, a as P, e as S, t as T, i as a, s as b };
