# EXTERNAL INTEGRATIONS STATUS

| Integration | Endpoint / File | Current State | Required Env Vars |
| --- | --- | --- | --- |
| Supabase PostgreSQL & Auth | `src/lib/supabase.js` | Code Ready | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` |
| SMTP Contact & Inquiry Email | `api/contact.js` | Code Ready | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_EMAIL` |
| WinX AI & 15 AI Utility Tools | `api/winx-ai.js` | Guided Fallback Active | `AI_API_KEY`, `AI_PROVIDER`, `AI_MODEL` |
| Quote Calculation Engine | `api/calculate-quote.js` | Live / Deterministic | None required |
| Razorpay Sandbox / Payments | `api/razorpay-order.js`, `api/razorpay-verify.js` | Guarded (503 if unset) | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` |
