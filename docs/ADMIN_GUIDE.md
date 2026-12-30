# Super Admin Guide

Access at `/admin/login`. Requires a verified Supabase Auth account assigned a staff role in `user_roles`.

- **Dashboard:** KPIs are calculated dynamically from actual PostgreSQL records (zero hardcoded counters).
- **CRM Leads:** 9-stage pipeline (`new` → `contacted` → `qualified` → `meeting_scheduled` → `proposal_sent` → `negotiation` → `won` / `lost` / `follow_up`), CSV export, delete, and one-time legacy localStorage import.
- **Projects:** Tracks active and completed client projects.
- **GST Quotations & Invoices:** Generates branded PDF documents embedding `public/certwinx-logo.png`. **Final GST Tax Invoices are intentionally blocked** until the owner enters a verified GSTIN in **Company & Legal**.
- **Animation Controls:** Toggle preloader, custom cursor, smoke, scroll effects, particle density, and glow intensity (safe numeric ranges; no executable JS fields).
- **WinX AI Knowledge:** Add approved factual entries used by the AI consultant.
- **Company & Legal:** Enter verified GSTIN, CIN, legal name, and default GST rate once confirmed from official certificates.
- **Roles & Audit Logs:** Inspect recorded audit events.
