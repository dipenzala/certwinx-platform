const e = [
  {
    slug: "healthcare",
    name: "Healthcare",
    sector: "Life Sciences",
    icon: "HeartPulse",
    color: "#00E5FF",
    summary:
      "Patient portals, teleconsultation apps, clinic & hospital ERPs, and appointment automation.",
    challenges: [
      "Missed appointments and phone queues",
      "Disconnected diagnostic & billing records",
      "Manual follow-up reminders",
    ],
    solutions: [
      "Hospital Management ERP",
      "Patient Mobile App",
      "AI Appointment Booking Agent",
    ],
    services: [
      "software-development",
      "app-development",
      "artificial-intelligence",
    ],
    demoSlug: "hospital-management",
  },
  {
    slug: "education",
    name: "Education & EdTech",
    sector: "Learning",
    icon: "GraduationCap",
    color: "#008CFF",
    summary:
      "LMS platforms, student admissions portals, school ERPs, and interactive learning apps.",
    challenges: [
      "Manual fee reminders and attendance logs",
      "Fragmented parent communication",
      "Low online course completion",
    ],
    solutions: [
      "School Management ERP",
      "Mobile Learning App",
      "WhatsApp Fee Automation",
    ],
    services: [
      "software-development",
      "app-development",
      "business-automation",
    ],
    demoSlug: "school-management",
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    sector: "Property",
    icon: "Building2",
    color: "#64D8FF",
    summary:
      "Interactive 3D property walkthroughs, lead distribution CRMs, and booking portals.",
    challenges: [
      "Slow inquiry response leakage",
      "Unqualified site visits",
      "Static PDF brochures",
    ],
    solutions: [
      "3D Property Showcase Website",
      "Real Estate Lead CRM",
      "Meta & Google Lead Campaigns",
    ],
    services: [
      "website-development",
      "software-development",
      "digital-marketing",
    ],
    demoSlug: "crm",
  },
  {
    slug: "finance",
    name: "Finance & FinTech",
    sector: "BFSI",
    icon: "Landmark",
    color: "#005FFF",
    summary:
      "Role-based client portals, document processing automation, and security-first web apps.",
    challenges: [
      "Manual KYC document sorting",
      "Legacy reporting workflows",
      "Strict access control needs",
    ],
    solutions: [
      "AI Document Processing",
      "Secure Client Portals",
      "Security Configuration Reviews",
    ],
    services: [
      "artificial-intelligence",
      "cyber-security",
      "software-development",
    ],
    demoSlug: "billing",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    sector: "Industrial",
    icon: "Factory",
    color: "#00A8FF",
    summary:
      "ERP & inventory visibility, distributor ordering portals, and 3D industrial product renders.",
    challenges: [
      "Blind spots in stock & raw materials",
      "Offline distributor order sheets",
      "Complex product specifications",
    ],
    solutions: [
      "ERP & Inventory Platform",
      "3D Product Visualization",
      "B2B Dealer Portal",
    ],
    services: [
      "software-development",
      "video-production",
      "website-development",
    ],
    demoSlug: "erp",
  },
  {
    slug: "retail",
    name: "Retail Chains",
    sector: "Commerce",
    icon: "Store",
    color: "#00E5FF",
    summary:
      "Omnichannel billing, loyalty apps, local search discovery, and automated offers.",
    challenges: [
      "Offline-only footfall dependency",
      "Multi-store stock mismatch",
      "Low repeat customer rate",
    ],
    solutions: [
      "POS & Inventory Sync",
      "Local SEO & GBP Optimization",
      "WhatsApp Loyalty Flows",
    ],
    services: ["software-development", "seo", "business-automation"],
    demoSlug: "inventory-management",
  },
  {
    slug: "ecommerce",
    name: "E-commerce & D2C",
    sector: "Commerce",
    icon: "ShoppingBag",
    color: "#64D8FF",
    summary:
      "High-speed custom storefronts, mobile shopping apps, and retention automation.",
    challenges: [
      "Cart abandonment",
      "Rising paid ad costs",
      "Manual order/shipping tracking",
    ],
    solutions: [
      "Custom Storefront Development",
      "E-commerce Mobile App",
      "Automated Recovery Workflows",
    ],
    services: ["ecommerce-development", "app-development", "digital-marketing"],
    demoSlug: "ecommerce",
  },
  {
    slug: "hospitality",
    name: "Hospitality & Hotels",
    sector: "Leisure",
    icon: "Hotel",
    color: "#008CFF",
    summary:
      "Direct room booking engines, AI concierge assistants, and cinematic property films.",
    challenges: [
      "High OTA commission fees",
      "Delayed guest responses",
      "Seasonal occupancy dips",
    ],
    solutions: [
      "Direct Booking Portal",
      "AI Guest Concierge",
      "Corporate Film & Reels",
    ],
    services: [
      "website-development",
      "artificial-intelligence",
      "video-production",
    ],
    demoSlug: "ai-assistant",
  },
  {
    slug: "restaurants",
    name: "Restaurants & QSR",
    sector: "Food Tech",
    icon: "Utensils",
    color: "#00E5FF",
    summary:
      "Commission-free online ordering websites, branded delivery apps, and local campaigns.",
    challenges: [
      "Third-party aggregator commissions",
      "No owned customer database",
      "Order peak errors",
    ],
    solutions: [
      "Branded Ordering Website & App",
      "Restaurant Kitchen Dashboard",
      "Local Reels & SEO",
    ],
    services: ["ecommerce-development", "app-development", "digital-marketing"],
    demoSlug: "restaurant-ordering",
  },
  {
    slug: "logistics",
    name: "Logistics & Supply Chain",
    sector: "Operations",
    icon: "Truck",
    color: "#005FFF",
    summary:
      "Fleet tracking portals, dispatch dashboards, and automated delivery alerts.",
    challenges: [
      "Manual shipment status calls",
      "Paper proof-of-delivery logs",
      "Route visibility gaps",
    ],
    solutions: [
      "Dispatch & Tracking Software",
      "WhatsApp Status Alerts",
      "Cloud Scaling",
    ],
    services: [
      "software-development",
      "business-automation",
      "cloud-infrastructure",
    ],
    demoSlug: "erp",
  },
  {
    slug: "travel",
    name: "Travel & Tourism",
    sector: "Leisure",
    icon: "Plane",
    color: "#64D8FF",
    summary:
      "Itinerary builders, package booking portals, and multilingual inquiry bots.",
    challenges: [
      "Slow manual quote drafting",
      "Unstructured WhatsApp leads",
      "Visual differentiation",
    ],
    solutions: [
      "Travel Booking Website",
      "AI Itinerary & Inquiry Bot",
      "Video Campaigns",
    ],
    services: [
      "website-development",
      "artificial-intelligence",
      "video-production",
    ],
    demoSlug: "crm",
  },
  {
    slug: "construction",
    name: "Construction & Infra",
    sector: "Industrial",
    icon: "HardHat",
    color: "#00A8FF",
    summary:
      "Site milestone trackers, vendor billing, tender websites, and digital profiles.",
    challenges: [
      "Site progress blind spots",
      "Delayed contractor invoices",
      "Scattered project drawings",
    ],
    solutions: [
      "Project Management Suite",
      "Vendor Billing Software",
      "Corporate Identity",
    ],
    services: ["software-development", "branding", "website-development"],
    demoSlug: "project-management",
  },
  {
    slug: "agriculture",
    name: "Agriculture & AgriTech",
    sector: "Primary",
    icon: "Sprout",
    color: "#00E5FF",
    summary:
      "Dealer ordering apps, supply chain tracking, and regional multilingual portals.",
    challenges: [
      "Regional language barriers",
      "Manual distributor orders",
      "Inventory forecasting",
    ],
    solutions: [
      "Multilingual Dealer App",
      "Inventory & Billing Software",
      "Regional Websites",
    ],
    services: [
      "app-development",
      "software-development",
      "website-development",
    ],
    demoSlug: "inventory-management",
  },
  {
    slug: "startups",
    name: "Startups & SaaS",
    sector: "Technology",
    icon: "Rocket",
    color: "#008CFF",
    summary:
      "Rapid MVP builds, product UI/UX, pitch decks, and scalable cloud foundations.",
    challenges: [
      "Tight launch windows",
      "Uncertain product scope",
      "Early infrastructure scaling",
    ],
    solutions: [
      "MVP Engineering Sprint",
      "Brand Identity & Pitch Deck",
      "Cloud CI/CD Architecture",
    ],
    services: ["it-consulting", "ui-ux-design", "cloud-infrastructure"],
    demoSlug: "project-management",
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    sector: "Advisory",
    icon: "Briefcase",
    color: "#64D8FF",
    summary:
      "Client portals, CRM pipelines, GST billing automation, and appointment flows.",
    challenges: [
      "Unstructured follow-ups",
      "Manual document exchange",
      "Repetitive invoicing",
    ],
    solutions: [
      "Client Portal & CRM",
      "Automated Billing Flows",
      "Authority Website & SEO",
    ],
    services: ["software-development", "business-automation", "seo"],
    demoSlug: "billing",
  },
  {
    slug: "automotive",
    name: "Automotive & EV",
    sector: "Mobility",
    icon: "Car",
    color: "#005FFF",
    summary:
      "Interactive 3D vehicle displays, service booking apps, and dealer CRM automation.",
    challenges: [
      "Showroom-to-digital gap",
      "Missed service reminders",
      "Multi-dealer lead routing",
    ],
    solutions: [
      "3D Showcase Websites",
      "Service Booking App",
      "Dealer CRM & WhatsApp",
    ],
    services: ["website-development", "app-development", "business-automation"],
    demoSlug: "crm",
  },
  {
    slug: "entertainment",
    name: "Entertainment & Media",
    sector: "Media",
    icon: "Clapperboard",
    color: "#00E5FF",
    summary:
      "VFX, motion graphics, ticketing portals, and social video growth systems.",
    challenges: [
      "High video turnaround pressure",
      "Multi-platform distribution",
      "Ticketing bottlenecks",
    ],
    solutions: [
      "CGI & Video Production",
      "Event Booking Portals",
      "Social Growth Systems",
    ],
    services: ["video-production", "website-development", "digital-marketing"],
    demoSlug: "ecommerce",
  },
  {
    slug: "pharma",
    name: "Pharma & Life Sciences",
    sector: "Life Sciences",
    icon: "Pill",
    color: "#00A8FF",
    summary:
      "Batch inventory tracking, MR field reporting apps, and compliant product portals.",
    challenges: [
      "Field sales visibility",
      "Batch expiry monitoring",
      "Complex catalog lookups",
    ],
    solutions: [
      "Field CRM Mobile App",
      "Inventory Batch ERP",
      "B2B Product Catalogue",
    ],
    services: [
      "software-development",
      "app-development",
      "cloud-infrastructure",
    ],
    demoSlug: "inventory-management",
  },
  {
    slug: "textiles",
    name: "Textiles & Apparel",
    sector: "Industrial",
    icon: "Scissors",
    color: "#64D8FF",
    summary:
      "Wholesale B2B catalogs, D2C fashion stores, and fabric showcase experiences.",
    challenges: [
      "High SKU variant counts",
      "Offline buyer ordering",
      "Seasonal shoot costs",
    ],
    solutions: [
      "B2B/D2C Fashion Store",
      "3D Apparel Visualization",
      "Distributor App",
    ],
    services: ["ecommerce-development", "branding", "video-production"],
    demoSlug: "ecommerce",
  },
  {
    slug: "diamonds-jewelry",
    name: "Jewelry & Luxury",
    sector: "Luxury",
    icon: "Gem",
    color: "#00E5FF",
    summary:
      "Luxury 3D product showcases, high-trust e-commerce, and private client portals.",
    challenges: [
      "Conveying craftsmanship online",
      "High-value checkout trust",
      "Private catalog sharing",
    ],
    solutions: [
      "Luxury WebGL Storefront",
      "3D Product Animation",
      "Private Buyer Portal",
    ],
    services: ["website-development", "branding", "video-production"],
    demoSlug: "ecommerce",
  },
  {
    slug: "solar-energy",
    name: "Solar & Clean Energy",
    sector: "Energy",
    icon: "Sun",
    color: "#008CFF",
    summary:
      "Lead calculators, installation CRM pipelines, and field inspection apps.",
    challenges: [
      "Slow manual site quotes",
      "Unqualified inquiries",
      "Post-install tracking",
    ],
    solutions: [
      "Interactive ROI Estimator",
      "Installation Workflow CRM",
      "Performance Ads",
    ],
    services: [
      "software-development",
      "digital-marketing",
      "business-automation",
    ],
    demoSlug: "crm",
  },
  {
    slug: "legal-tech",
    name: "Legal & Compliance Tech",
    sector: "Advisory",
    icon: "Scale",
    color: "#005FFF",
    summary:
      "Secure case portals, automated document review, and appointment booking.",
    challenges: [
      "High document volume",
      "Confidential access rules",
      "Manual client status updates",
    ],
    solutions: [
      "AI Document Summarizer",
      "Encrypted Client Portal",
      "Automated Reminders",
    ],
    services: [
      "artificial-intelligence",
      "cyber-security",
      "software-development",
    ],
    demoSlug: "ai-assistant",
  },
  {
    slug: "telecom",
    name: "Telecom & Call Centres",
    sector: "Technology",
    icon: "PhoneCall",
    color: "#00A8FF",
    summary:
      "Call centre software, IVR integrations, cloud telephony, and AI voice agents.",
    challenges: [
      "Long call wait times",
      "Unlogged agent outcomes",
      "High support costs",
    ],
    solutions: [
      "Cloud Call Centre Suite",
      "AI Voice Assistants",
      "CRM Telephony Sync",
    ],
    services: [
      "software-development",
      "artificial-intelligence",
      "business-automation",
    ],
    demoSlug: "call-centre",
  },
  {
    slug: "hr-recruitment",
    name: "HR & Recruitment",
    sector: "Operations",
    icon: "Users",
    color: "#64D8FF",
    summary:
      "HRMS suites, applicant tracking portals, payroll workflows, and onboarding bots.",
    challenges: [
      "Manual resume screening",
      "Attendance & leave spreadsheets",
      "Slow onboarding",
    ],
    solutions: [
      "HRMS & Payroll Platform",
      "AI Resume Triage",
      "Employee Self-Service App",
    ],
    services: [
      "software-development",
      "artificial-intelligence",
      "app-development",
    ],
    demoSlug: "hrms",
  },
  {
    slug: "fitness-wellness",
    name: "Fitness & Wellness",
    sector: "Leisure",
    icon: "Dumbbell",
    color: "#00E5FF",
    summary:
      "Membership apps, trainer booking portals, renewal automation, and reels production.",
    challenges: [
      "Membership churn",
      "Class booking conflicts",
      "Low social discovery",
    ],
    solutions: [
      "Booking & Membership App",
      "Automated Renewal Flows",
      "Video Reels Strategy",
    ],
    services: ["app-development", "business-automation", "digital-marketing"],
    demoSlug: "hrms",
  },
  {
    slug: "gaming-esports",
    name: "Gaming & Interactive",
    sector: "Technology",
    icon: "Gamepad2",
    color: "#008CFF",
    summary:
      "2D/3D web & mobile games, WebGL experiences, community portals, and AR previews.",
    challenges: [
      "Cross-device frame pacing",
      "Real-time multiplayer sync",
      "Player retention",
    ],
    solutions: [
      "WebGL & Mobile Games",
      "AR/VR Interactive Demos",
      "Scalable Cloud Backends",
    ],
    services: ["game-development", "ar-vr-development", "cloud-infrastructure"],
    demoSlug: "project-management",
  },
  {
    slug: "architecture",
    name: "Architecture & Interiors",
    sector: "Design",
    icon: "Compass",
    color: "#64D8FF",
    summary:
      "Interactive 3D walk-throughs, portfolio galleries, and client approval portals.",
    challenges: [
      "Communicating spatial design",
      "Slow client revision cycles",
      "File version chaos",
    ],
    solutions: [
      "3D Spatial Portfolio",
      "Client Revision Portal",
      "AR Interior Previews",
    ],
    services: ["ar-vr-development", "website-development", "ui-ux-design"],
    demoSlug: "project-management",
  },
  {
    slug: "maritime-export",
    name: "Export & Maritime",
    sector: "Operations",
    icon: "Ship",
    color: "#005FFF",
    summary:
      "International B2B catalogs, documentation automation, and multi-currency quotes.",
    challenges: [
      "Complex export paperwork",
      "Multi-timezone inquiries",
      "Low global search visibility",
    ],
    solutions: [
      "Multilingual Export Website",
      "Automated Quote PDFs",
      "International SEO",
    ],
    services: ["website-development", "seo", "business-automation"],
    demoSlug: "billing",
  },
  {
    slug: "nonprofits",
    name: "Nonprofits & Trusts",
    sector: "Community",
    icon: "HeartHandshake",
    color: "#00A8FF",
    summary:
      "Transparent donation portals, volunteer coordination apps, and impact storytelling.",
    challenges: [
      "Donor receipt delays",
      "Volunteer scheduling",
      "Limited tech budgets",
    ],
    solutions: [
      "Donation & Receipt Portal",
      "Volunteer Mobile App",
      "Documentary Video Edits",
    ],
    services: [
      "website-development",
      "video-production",
      "maintenance-support",
    ],
    demoSlug: "billing",
  },
  {
    slug: "beauty-cosmetics",
    name: "Beauty & Personal Care",
    sector: "Commerce",
    icon: "Sparkles",
    color: "#00E5FF",
    summary:
      "D2C stores, virtual showcase experiences, creator reels, and subscription flows.",
    challenges: [
      "High competition in ads",
      "Educating buyers on shades/uses",
      "Repeat orders",
    ],
    solutions: [
      "D2C Subscription Store",
      "3D Product Animation",
      "Meta & Influencer Strategy",
    ],
    services: [
      "ecommerce-development",
      "video-production",
      "digital-marketing",
    ],
    demoSlug: "ecommerce",
  },
];
export { e as I };
