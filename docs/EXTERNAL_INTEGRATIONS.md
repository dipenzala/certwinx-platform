# External Integrations Guide

1. **Supabase (PostgreSQL + Auth + Storage):** Required for persistent CRM, Client Portal, CMS, RBAC, and Audit Logs. See `docs/DATABASE_SETUP.md`.
2. **SMTP Email (Brevo / Zoho / Google Workspace):** Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO`. Email failure is logged separately from database lead persistence.
3. **WinX AI (LLM Provider):** Set `AI_API_URL`, `AI_MODEL`, and `AI_API_KEY`. When omitted, WinX AI transparently runs in **Guided Service Finder** mode.
4. **Razorpay Payment Gateway:** Use `rzp_test_*` keys during sandbox verification. Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET`. Configure webhook URL `https://www.certwinx.com/api/razorpay-verify`. Do NOT activate live keys until approved by the owner.
5. **WhatsApp:** Uses official `https://wa.me/918128931029` click-to-chat links. Automated messaging requires WhatsApp Business API approval.
