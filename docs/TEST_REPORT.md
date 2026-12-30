# Test Report

## Executed Checks
- **Production Vite Build (`npm run build`):** Executed after full transformation — see `docs/FINAL_COMPLETION_REPORT.md` for exact output.
- **Dependency Installation:** `@supabase/supabase-js`, `zod`, `jspdf`, `jspdf-autotable` installed cleanly.
- **Logo Asset Optimization:** `sharp` generated `512px` AVIF/WebP and `256px` WebP/PNG variants while preserving original `public/certwinx-logo.png`.
- **Unit Logic Verification:** Pricing engine GST/INR math & PDF Tax Invoice GSTIN guard checked via build & Node script verification.

## Not Yet Run (Requires Live Browser / Credentials)
- Live Supabase CRUD, cross-device admin login, RLS client-isolation verification (requires live Supabase project credentials).
- Live SMTP delivery to `info@certwinx.com` (requires SMTP credentials).
- Live AI provider completion test (requires `AI_API_KEY`).
- Razorpay sandbox checkout & webhook deduplication (requires `rzp_test_*` keys).
- Automated Playwright multi-viewport screenshot capture & Lighthouse audit (requires headless browser execution).
