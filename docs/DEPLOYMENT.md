# Deployment Guide (Vercel)

1. Push the updated branch to GitHub (never commit `.env` or `.env.local`).
2. Import the repository into Vercel (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Add environment variables from `.env.example` in Vercel → **Settings → Environment Variables**.
4. Verify serverless routes under `/api/*`:
   - `POST /api/contact`
   - `POST /api/winx-ai`
   - `POST /api/calculate-quote`
   - `POST /api/razorpay-order`
   - `POST /api/razorpay-verify`
5. Attach domain `www.certwinx.com` (and redirect apex `certwinx.com` → `www.certwinx.com`).
6. Set `ALLOWED_ORIGIN=https://www.certwinx.com` once live.
7. Run a post-deploy smoke test before announcing launch or enabling live Razorpay keys.
