# TEST RESULTS — PROJECT BEYOND REALITY

Measured on `http://127.0.0.1:4173` (production preview bundle) on 2026-12-30.

## Production Build (`npm run build`)
- **Result:** PASS (`10.10s`, `0` errors, `0` warnings, `2621` modules transformed)
- **Registry Verification (`node scripts/generate-sitemap.mjs`):**
  - Total registered routes: **383**
  - Unique `public/sitemap.xml` URLs: **379**
  - Categories: **18** | Individual services: **159** | Industries: **30**
  - Solutions: **8** | Products: **6** | Demos: **12** | AI Tools: **15** | Lab Experiments: **20** | Packages: **54**

## Desktop Browser QA (`1440×900`)
- `/` (Hero, EN/हिं/गुજ language toggle, Business/Cinematic modes, 5-layer Digital Planet + layer isolation, Chapter 02 Periodic Table `Periodic Table`/`Sphere`/`Helix`): **PASS**, `0px` horizontal overflow, `0` console errors.
- `/experience/planet`: **PASS** (WebGL planet & layer isolation)
- `/experience/robot`: **PASS** (WINX 3D robot & pose console)
- `/lab` & `/lab/neural-visualizer`: **PASS** (20 experiments listed; live Canvas & controls verified)
- `/demos`, `/demos/crm`, `/demos/billing`: **PASS** (12 demos listed; lead add + stage advance, CGST/SGST ↔ IGST toggle verified)
- `/ai-tools/ai-website-planner`: **PASS (expected guided fallback)** — `POST /api/winx-ai` returns 404 on static preview without serverless runtime/keys; honest Guided Template Draft rendered.
- `/project-studio`: **PASS** (module toggles update one-time & GST estimates live)
- `/directory`: **PASS** (after fixing `<Helmet><title>` template literal — renders `Website Directory (383 Pages)` with live search filter `"planet"` -> `1` result, `0` console errors)
- `/company/technology`: **PASS** (after adding `<h1>Interactive Technology Periodic Table</h1>`)
- Deep route spot-checks (`/website-development`, `/services/3d-animated-website`, `/industries/healthcare`, `/solutions`, `/products`, `/resources/glossary`): **PASS**, `0` console errors.

## Mobile Browser QA (`390×844`)
- `/` (Digital Planet, WINX ambassador, header, `CH 01` hidden at `y=0` and visible at `y=400`, zero document overflow): **PASS** (`382px <= 390px`). *Minor note:* bottom-right WinX AI FAB slightly touches the trailing edge of `12 Software Demos` at `y=0`.
- `/lab/fluid-simulation`: **PASS**, `0px` horizontal overflow.
- `/demos/crm`: **PASS**, `0px` horizontal overflow.

## Not Run / External Environment Pending
- Lighthouse / Core Web Vitals scores
- Real mobile GPU FPS profiling
- Live Supabase Auth / DB persistence / RLS isolation tests
- Live LLM responses (`AI_API_KEY` unset)
- SMTP email delivery & Razorpay webhook verification
