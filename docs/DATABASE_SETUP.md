# Database Setup Guide (Supabase PostgreSQL)

## 1. Create Supabase Project
1. Create a project at https://supabase.com in the Mumbai (`ap-south-1`) region for low latency in India.
2. Copy **Project URL**, **anon public key**, and **service_role secret key** (keep `service_role` strictly server-side).

## 2. Apply Schema & Seed Data
Run these SQL files in Supabase SQL Editor (in order):
1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/seed/001_seed_data.sql`

## 3. Configure Environment Variables
Copy `.env.example` to `.env.local` (or Vercel Project Settings):
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `SUPABASE_URL` (server-side)
- `SUPABASE_SERVICE_ROLE_KEY` (server-side ONLY — NEVER prefix with `VITE_`)

## 4. Bootstrap the First Super Admin (No Default Passwords!)
1. In Supabase Dashboard → **Authentication → Users**, create your owner account (e.g., `owner@certwinx.com`) with a strong password.
2. Run in SQL Editor:
```sql
insert into public.user_roles (user_id, role_id)
select p.id, r.id
from public.profiles p
join public.roles r on r.slug = 'super_admin'
where p.email = 'owner@certwinx.com'
on conflict do nothing;

update public.profiles set user_type = 'staff' where email = 'owner@certwinx.com';
```

## 5. Migrate Legacy Browser-Local Leads
If previous inquiries exist in browser `localStorage` (`certwinx_leads`), sign into `/admin` from that same browser and click **Import Legacy Local Leads**. Duplicates are skipped automatically.

## 6. Backups & Restore
Enable daily automated backups (Supabase Pro) or run `pg_dump` via Supabase connection string. Verify restores periodically on a staging project before major migrations.
