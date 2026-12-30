# CertWinX Private Limited — Digital Intelligence Universe

Production-ready React/Vite + Three.js + Supabase PostgreSQL + Vercel Serverless platform for **CertWinX Private Limited**, repositioned as an AI-powered IT solutions, custom software, website & mobile app development, automation, creative technology, and digital marketing company.

## Verified Company Identity
- **Legal Name:** CertWinX Private Limited
- **Domain:** https://www.certwinx.com
- **Email:** info@certwinx.com
- **Phone / WhatsApp:** +91 81289 31029 (`918128931029`)
- **Office:** 7-A Khodiyar Nagar, Near Shivam Gas Agency, Chandlodia, Ahmedabad – 382481, Gujarat, India
- **GST:** Registered (verified GSTIN & CIN left blank until owner enters official certificate details in Admin Settings)

## Key Features
- **Signature Cinematic Opening (`Preloader.jsx`)** — particle formation referencing the original CertWinX logo, skippable, once-per-session, respects `prefers-reduced-motion`.
- **Interactive Three.js Digital Intelligence Engine (`IntelligenceCore.jsx`)** — central metallic sphere, glass rings, 9 orbiting procedural service objects, adaptive hardware quality tiers, WebGL ErrorBoundary fallback.
- **Liquid Energy Cursor (`CustomCursor.jsx`)** — desktop-only velocity-responsive fluid glow, contextual `VIEW PROJECT` labels, ripple clicks, disabled on touch and reduced-motion.
- **9-Stage Digital Intelligence Story (`ScrollStory3D.jsx`)** — direct-jump interactive showcase across Web, Mobile, AI, Software, Marketing, Video, Cloud/Security, and Growth.
- **12-Category IT Service Catalogue & Dedicated Pages** — `/services`, `/services/:slug`, and 11 category landing pages.
- **Editable INR Pricing, Comparison, Builder & Cost Calculator** — `/packages`, `/packages/:slug`, `/compare-packages`, `/build-your-package`, `/cost-calculator`, `/quotation`, plus server-side `/api/calculate-quote`.
- **WinX AI Consultant (`FloatingAssistant.jsx` + `/api/winx-ai`)** — server-side LLM proxy with English/Hinglish support, consent-based lead capture, WhatsApp handoff, and transparent guided fallback when AI credentials are absent.
- **Real PostgreSQL Schema + Supabase Auth + RLS (`supabase/migrations/001_initial_schema.sql`)** — replaces legacy dummy Supabase client & hardcoded passwords.
- **Client Portal (`/client/login`, `/client/dashboard`)** & **Super Admin Platform (`/admin/login`, `/admin/*`)**.
- **Branded PDF Generator (`src/lib/pdfGenerator.js`)** — Estimates, Quotations, Proforma Invoices, and GST Tax Invoices (final Tax Invoice blocked unless verified GSTIN is configured).
- **Razorpay Sandbox-Ready Payment APIs** — `/api/razorpay-order` & `/api/razorpay-verify` with HMAC-SHA256 verification and idempotent webhook logging.
- **Legacy Advisory Route Retirement** — `/certifications`, `/startup`, `/msme`, `/funding`, `/schemes`, `/eligibility/*`, `/tools`, `/resources` render honest retired-service notices rather than blind homepage redirects. Previous codebase is preserved on Git branch `backup-legacy-advisory-20261230`.

## Quick Start
```bash
npm install
cp .env.example .env.local   # Add your real Supabase / SMTP / AI / Razorpay keys
npm run dev
npm run build
```

See `docs/` for complete setup, database migration, admin bootstrap, deployment, testing, and integration guides.
