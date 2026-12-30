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
- **The Genesis Protocol (`Preloader.jsx`)** — real-time canvas particle introduction referencing the original CertWinX logo, skippable, once-per-session, respects `prefers-reduced-motion`.
- **Custom 3D WINX AI Brand Ambassador (`HeroWinxScene.jsx` + `WinxRobot.jsx`)** — procedural articulated humanoid bust (white ceramic armor, titanium joints, optical visor, blinking cursor-tracking eyes, chest 4-bar emblem, holographic projection), interactive pose states wired to CTAs and WinX AI drawer, adaptive hardware quality tiers, WebGL ErrorBoundary fallback.
- **Interactive Fluid Cursor (`FluidCursor.jsx`)** — lightweight 2D canvas curl-swirl dye pool with velocity ribbons and click shockwaves (zero WebGL context contention); disabled on touch and reduced-motion.
- **5-Room 3D Technology Exhibition (`ScrollStory3D.jsx`)** — interactive WebGL scenes: Laptop Workstation (`LaptopScene`), Exploded Smartphone (`PhoneExplodedScene`), AI Neural Brain (`NeuralBrainScene`), Cinema Camera Lens (`CinemaLensScene`), and CertWinX City Portal.
- **Interactive CertWinX City (`/experience`, `ExperienceCity.jsx`)** — full-viewport 3D skyline with `InstancedMesh` background towers, 12 clickable service towers with architectural light ribs, fly-to camera controls, guided tour, directory search, and overview reset.
- **Holographic 3D Package Configurator (`/packages`, `PackageHolo3D.jsx`)** — 5 unique procedural 3D package artifacts with Table Only toggle.
- **Optional Procedural Web Audio Soundscape (`SoundController.js`)** — disabled by default, toggled in the header, initialized strictly on explicit user gesture.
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
