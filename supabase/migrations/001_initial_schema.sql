-- ============================================================================
-- CERTWINX PRIVATE LIMITED — DIGITAL INTELLIGENCE UNIVERSE
-- Complete Production PostgreSQL Schema (Supabase)
-- Migration: 001_initial_schema.sql
-- ============================================================================

create extension if not exists "pgcrypto";

-- Helper: updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 1. IDENTITY, ROLES & GRANULAR PERMISSIONS (RBAC)
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  phone text,
  company_name text,
  avatar_url text,
  user_type text not null default 'client' check (user_type in ('staff', 'client')),
  is_active boolean not null default true,
  mfa_enabled boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  is_system boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.permissions (
  id uuid primary key default gen_random_uuid(),
  module text not null,
  action text not null,
  description text,
  unique (module, action)
);

create table if not exists public.role_permissions (
  role_id uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  primary key (role_id, permission_id)
);

create table if not exists public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete cascade,
  assigned_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  primary key (user_id, role_id)
);

-- Helper functions for RLS authorization
create or replace function public.is_staff(uid uuid default auth.uid())
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.user_roles ur
    join public.roles r on r.id = ur.role_id
    where ur.user_id = uid
      and r.slug in (
        'super_admin','admin','sales_manager','sales_executive',
        'project_manager','developer','designer','marketing_executive',
        'accountant','support_agent','content_editor'
      )
  );
$$;

create or replace function public.is_admin(uid uuid default auth.uid())
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.user_roles ur
    join public.roles r on r.id = ur.role_id
    where ur.user_id = uid
      and r.slug in ('super_admin','admin')
  );
$$;

create or replace function public.has_permission(mod text, act text, uid uuid default auth.uid())
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.user_roles ur
    join public.roles r on r.id = ur.role_id
    left join public.role_permissions rp on rp.role_id = r.id
    left join public.permissions p on p.id = rp.permission_id
    where ur.user_id = uid
      and (r.slug = 'super_admin' or (p.module = mod and p.action = act))
  );
$$;

-- Auto-create client profile on auth signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, user_type)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    'client'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================================
-- 2. COMPANY, SITE & ANIMATION SETTINGS
-- ============================================================================
create table if not exists public.company_settings (
  id uuid primary key default gen_random_uuid(),
  brand_name text not null default 'CertWinX',
  legal_name text not null default 'CertWinX Private Limited',
  email text not null default 'info@certwinx.com',
  phone text not null default '+91 81289 31029',
  whatsapp text not null default '918128931029',
  address text not null default '7-A Khodiyar Nagar, Near Shivam Gas Agency, Chandlodia, Ahmedabad – 382481, Gujarat, India',
  state text not null default 'Gujarat',
  country text not null default 'India',
  business_hours text not null default 'Monday–Saturday, 9:00 AM–6:00 PM IST',
  gst_registered boolean not null default true,
  gstin text, -- Left null until owner enters verified GSTIN
  cin text,   -- Left null until owner enters verified CIN
  default_gst_rate numeric(5,2) not null default 18.00,
  bank_details jsonb not null default '{}'::jsonb,
  authorized_signatory text,
  invoice_prefix text not null default 'CWX-INV',
  quotation_prefix text not null default 'CWX-QT',
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null default '{}'::jsonb,
  description text,
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now()
);

create table if not exists public.animation_settings (
  id uuid primary key default gen_random_uuid(),
  preloader_enabled boolean not null default true,
  cursor_enabled boolean not null default true,
  smoke_enabled boolean not null default true,
  particle_density numeric(4,2) not null default 0.75 check (particle_density between 0 and 1.5),
  glow_intensity numeric(4,2) not null default 0.80 check (glow_intensity between 0 and 1.5),
  animation_speed numeric(4,2) not null default 1.00 check (animation_speed between 0.25 and 2.0),
  hero_scene text not null default 'intelligence_core',
  scroll_effects_enabled boolean not null default true,
  mobile_animation_level integer not null default 1 check (mobile_animation_level between 0 and 2),
  default_experience_mode text not null default 'immersive' check (default_experience_mode in ('standard','immersive','reduced')),
  theme_colors jsonb not null default '{"primary":"#008CFF","royal":"#174BFF","cyan":"#00E5FF","bg":"#030712"}'::jsonb,
  reduced_motion_default boolean not null default false,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- 3. SERVICE CATALOGUE, PACKAGES, ADD-ONS & PRICING RULES
-- ============================================================================
create table if not exists public.service_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_name text,
  description text,
  icon text,
  accent_color text default '#008CFF',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.service_categories(id) on delete set null,
  slug text not null unique,
  name text not null,
  short_description text,
  problem_statement text,
  how_we_help text,
  benefits jsonb not null default '[]'::jsonb,
  features jsonb not null default '[]'::jsonb,
  deliverables jsonb not null default '[]'::jsonb,
  tech_stack jsonb not null default '[]'::jsonb,
  process_steps jsonb not null default '[]'::jsonb,
  faqs jsonb not null default '[]'::jsonb,
  timeline text,
  starting_price numeric(12,2),
  price_label text,
  sac_code text,
  is_featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  seo_title text,
  seo_description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null, -- website, ecommerce, mobile_app, marketing, seo, branding, video, ai, software, bundle
  name text not null,
  subtitle text,
  billing_cycle text not null default 'one_time' check (billing_cycle in ('one_time','monthly','custom')),
  base_price numeric(12,2), -- NULL means Custom Quote
  price_suffix text default '',
  support_duration text,
  timeline text,
  is_popular boolean not null default false,
  is_approved boolean not null default false, -- Admin approval flag before public live pricing
  is_published boolean not null default true,
  scope_notes text,
  limits jsonb not null default '{}'::jsonb,
  included_items jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.package_features (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages(id) on delete cascade,
  label text not null,
  is_included boolean not null default true,
  value_text text,
  sort_order integer not null default 0
);

create table if not exists public.addons (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null,
  name text not null,
  description text,
  price numeric(12,2),
  billing_cycle text not null default 'one_time' check (billing_cycle in ('one_time','monthly','custom')),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.pricing_rules (
  id uuid primary key default gen_random_uuid(),
  rule_key text not null unique,
  label text not null,
  rule_type text not null, -- base_type, complexity, feature, support, discount
  value jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- 4. CRM: LEADS, ACTIVITIES & FOLLOW-UPS
-- ============================================================================
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  reference_no text not null unique,
  name text not null,
  email text,
  phone text,
  company text,
  city text,
  state text,
  service text,
  package_slug text,
  budget_range text,
  message text,
  source text default 'website',
  utm_source text,
  utm_medium text,
  utm_campaign text,
  consent_given boolean not null default false,
  status text not null default 'new' check (status in (
    'new','contacted','qualified','meeting_scheduled','proposal_sent',
    'negotiation','won','lost','follow_up'
  )),
  score integer not null default 0,
  assigned_to uuid references public.profiles(id) on delete set null,
  custom_fields jsonb not null default '{}'::jsonb,
  email_sent boolean not null default false,
  email_error text,
  is_archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_leads_status on public.leads(status);
create index if not exists idx_leads_email on public.leads(email);
create index if not exists idx_leads_phone on public.leads(phone);
create index if not exists idx_leads_created_at on public.leads(created_at desc);

create table if not exists public.lead_activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  activity_type text not null check (activity_type in ('note','call','email','whatsapp','status_change','meeting','quotation')),
  summary text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.followups (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  assigned_to uuid references public.profiles(id) on delete set null,
  due_at timestamptz not null,
  note text,
  is_completed boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 5. CLIENTS, PROJECTS, MILESTONES, TASKS, DELIVERABLES, APPROVALS, DOCUMENTS
-- ============================================================================
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid unique references public.profiles(id) on delete set null,
  company_name text not null,
  contact_name text not null,
  email text not null unique,
  phone text,
  gstin text,
  billing_address text,
  state text default 'Gujarat',
  country text default 'India',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  project_code text not null unique,
  client_id uuid not null references public.clients(id) on delete cascade,
  quotation_id uuid,
  title text not null,
  description text,
  service_category text,
  status text not null default 'discovery' check (status in (
    'discovery','planning','design','development','qa','review','completed','on_hold','archived'
  )),
  progress integer not null default 0 check (progress between 0 and 100),
  start_date date,
  due_date date,
  maintenance_plan text,
  renewal_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_members (
  project_id uuid not null references public.projects(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  role_label text default 'member',
  primary key (project_id, profile_id)
);

create table if not exists public.milestones (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  description text,
  due_date date,
  status text not null default 'pending' check (status in ('pending','in_progress','awaiting_approval','completed')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  milestone_id uuid references public.milestones(id) on delete set null,
  assigned_to uuid references public.profiles(id) on delete set null,
  title text not null,
  status text not null default 'todo' check (status in ('todo','in_progress','review','done')),
  priority text not null default 'medium' check (priority in ('low','medium','high','urgent')),
  due_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.deliverables (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  milestone_id uuid references public.milestones(id) on delete set null,
  title text not null,
  description text,
  file_path text,
  external_url text,
  version text default '1.0',
  status text not null default 'pending_review' check (status in ('pending_review','approved','revision_requested')),
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.approvals (
  id uuid primary key default gen_random_uuid(),
  deliverable_id uuid references public.deliverables(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  requested_by uuid references public.profiles(id) on delete set null,
  responded_by uuid references public.profiles(id) on delete set null,
  decision text not null default 'pending' check (decision in ('pending','approved','revision_requested')),
  comment text,
  responded_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  title text not null,
  storage_bucket text not null default 'private-documents',
  storage_path text not null,
  mime_type text,
  size_bytes bigint,
  uploaded_by uuid references public.profiles(id) on delete set null,
  is_private boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 6. QUOTATIONS, INVOICES & RAZORPAY PAYMENTS
-- ============================================================================
create table if not exists public.quotations (
  id uuid primary key default gen_random_uuid(),
  quote_number text not null unique,
  doc_type text not null default 'quotation' check (doc_type in ('estimate','quotation','proforma')),
  financial_year text not null,
  lead_id uuid references public.leads(id) on delete set null,
  client_id uuid references public.clients(id) on delete set null,
  client_name text not null,
  client_email text,
  client_phone text,
  client_company text,
  client_gstin text,
  billing_address text,
  place_of_supply text not null default 'Gujarat',
  subtotal numeric(12,2) not null default 0,
  discount numeric(12,2) not null default 0,
  taxable_amount numeric(12,2) not null default 0,
  gst_rate numeric(5,2) not null default 18.00,
  cgst numeric(12,2) not null default 0,
  sgst numeric(12,2) not null default 0,
  igst numeric(12,2) not null default 0,
  grand_total numeric(12,2) not null default 0,
  valid_until date,
  scope_of_work text,
  terms text,
  payment_milestones jsonb not null default '[]'::jsonb,
  configuration jsonb not null default '{}'::jsonb,
  status text not null default 'draft' check (status in ('draft','sent','accepted','rejected','expired','converted')),
  share_token text unique default encode(gen_random_bytes(16), 'hex'),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quotation_items (
  id uuid primary key default gen_random_uuid(),
  quotation_id uuid not null references public.quotations(id) on delete cascade,
  description text not null,
  sac_code text,
  quantity numeric(10,2) not null default 1,
  unit_price numeric(12,2) not null default 0,
  amount numeric(12,2) not null default 0,
  is_recurring boolean not null default false,
  billing_cycle text default 'one_time',
  sort_order integer not null default 0
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_number text not null unique,
  doc_type text not null default 'proforma' check (doc_type in ('proforma','tax_invoice')),
  financial_year text not null,
  quotation_id uuid references public.quotations(id) on delete set null,
  project_id uuid references public.projects(id) on delete set null,
  client_id uuid references public.clients(id) on delete set null,
  client_name text not null,
  client_email text,
  client_gstin text,
  billing_address text,
  place_of_supply text not null default 'Gujarat',
  company_gstin_snapshot text,
  company_legal_snapshot text,
  subtotal numeric(12,2) not null default 0,
  discount numeric(12,2) not null default 0,
  taxable_amount numeric(12,2) not null default 0,
  gst_rate numeric(5,2) not null default 18.00,
  cgst numeric(12,2) not null default 0,
  sgst numeric(12,2) not null default 0,
  igst numeric(12,2) not null default 0,
  grand_total numeric(12,2) not null default 0,
  amount_paid numeric(12,2) not null default 0,
  due_date date,
  status text not null default 'unpaid' check (status in ('draft','unpaid','partially_paid','paid','overdue','cancelled','refunded')),
  notes text,
  terms text,
  issued_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.invoice_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices(id) on delete cascade,
  description text not null,
  sac_code text,
  quantity numeric(10,2) not null default 1,
  unit_price numeric(12,2) not null default 0,
  amount numeric(12,2) not null default 0,
  sort_order integer not null default 0
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid references public.invoices(id) on delete set null,
  quotation_id uuid references public.quotations(id) on delete set null,
  client_id uuid references public.clients(id) on delete set null,
  provider text not null default 'razorpay',
  provider_order_id text unique,
  provider_payment_id text unique,
  amount numeric(12,2) not null,
  currency text not null default 'INR',
  status text not null default 'created' check (status in ('created','authorized','captured','failed','refunded')),
  payment_type text default 'milestone' check (payment_type in ('advance','milestone','full','renewal','quotation')),
  receipt_no text unique,
  raw_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'razorpay',
  event_id text not null unique, -- Idempotency key
  event_type text not null,
  payload jsonb not null,
  processed boolean not null default false,
  processed_at timestamptz,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 7. APPOINTMENTS, SUPPORT TICKETS & CONTENT
-- ============================================================================
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  name text not null,
  email text not null,
  phone text,
  topic text,
  scheduled_at timestamptz not null,
  duration_minutes integer not null default 30,
  status text not null default 'requested' check (status in ('requested','confirmed','completed','cancelled','rescheduled')),
  meeting_link text,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  ticket_number text not null unique,
  client_id uuid references public.clients(id) on delete set null,
  project_id uuid references public.projects(id) on delete set null,
  subject text not null,
  category text default 'general',
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  status text not null default 'open' check (status in ('open','in_progress','waiting_client','resolved','closed')),
  assigned_to uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets(id) on delete cascade,
  sender_id uuid references public.profiles(id) on delete set null,
  sender_role text not null default 'client' check (sender_role in ('client','staff')),
  body text not null,
  attachment_path text,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  industry text,
  category text,
  client_label text, -- Only approved name or 'Concept Demonstration'
  challenge text,
  solution text,
  tech_stack jsonb not null default '[]'::jsonb,
  scope jsonb not null default '[]'::jsonb,
  screenshots jsonb not null default '[]'::jsonb,
  video_url text,
  verified_results text,
  is_concept boolean not null default true,
  status text not null default 'concept' check (status in ('draft','concept','published','archived')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  industry text,
  summary text,
  challenge text,
  solution text,
  outcomes text,
  is_verified boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.industries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  summary text,
  challenges jsonb not null default '[]'::jsonb,
  solutions jsonb not null default '[]'::jsonb,
  recommended_services jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_published boolean not null default true
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  content text not null,
  category text,
  tags jsonb not null default '[]'::jsonb,
  cover_image text,
  author_name text default 'CertWinX Engineering',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  seo_title text,
  seo_description text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  role_title text,
  company_name text,
  quote text not null,
  is_verified boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  category text default 'general',
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  bucket text not null default 'public-media',
  path text not null,
  url text,
  mime_type text,
  size_bytes bigint,
  asset_type text default 'image' check (asset_type in ('image','video','glb','document')),
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 8. WINX AI, KNOWLEDGE BASE, NOTIFICATIONS & AUDIT LOGS
-- ============================================================================
create table if not exists public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  user_id uuid references public.profiles(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  language text not null default 'en',
  consent_given boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  role text not null check (role in ('user','assistant','system')),
  content text not null,
  mode text default 'guided',
  tokens_used integer default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.knowledge_base (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  title text not null,
  content text not null,
  tags jsonb not null default '[]'::jsonb,
  is_approved boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text,
  link text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  changes jsonb not null default '{}'::jsonb,
  ip_address text,
  created_at timestamptz not null default now()
);
create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at desc);

-- ============================================================================
-- 9. ENABLE ROW LEVEL SECURITY (RLS) ON ALL TABLES
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.user_roles enable row level security;
alter table public.company_settings enable row level security;
alter table public.site_settings enable row level security;
alter table public.animation_settings enable row level security;
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
alter table public.packages enable row level security;
alter table public.package_features enable row level security;
alter table public.addons enable row level security;
alter table public.pricing_rules enable row level security;
alter table public.leads enable row level security;
alter table public.lead_activities enable row level security;
alter table public.followups enable row level security;
alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.project_members enable row level security;
alter table public.milestones enable row level security;
alter table public.tasks enable row level security;
alter table public.deliverables enable row level security;
alter table public.approvals enable row level security;
alter table public.documents enable row level security;
alter table public.quotations enable row level security;
alter table public.quotation_items enable row level security;
alter table public.invoices enable row level security;
alter table public.invoice_items enable row level security;
alter table public.payments enable row level security;
alter table public.payment_events enable row level security;
alter table public.appointments enable row level security;
alter table public.support_tickets enable row level security;
alter table public.ticket_messages enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.case_studies enable row level security;
alter table public.industries enable row level security;
alter table public.blog_posts enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;
alter table public.media_assets enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;
alter table public.knowledge_base enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

-- Public Read Policies (Catalog & Published Content Only)
create policy "public_read_company_settings" on public.company_settings for select using (true);
create policy "public_read_site_settings" on public.site_settings for select using (true);
create policy "public_read_animation_settings" on public.animation_settings for select using (true);
create policy "public_read_service_categories" on public.service_categories for select using (is_published = true or public.is_staff());
create policy "public_read_services" on public.services for select using (status = 'published' or public.is_staff());
create policy "public_read_packages" on public.packages for select using (is_published = true or public.is_staff());
create policy "public_read_package_features" on public.package_features for select using (true);
create policy "public_read_addons" on public.addons for select using (is_active = true or public.is_staff());
create policy "public_read_pricing_rules" on public.pricing_rules for select using (is_active = true or public.is_staff());
create policy "public_read_portfolio" on public.portfolio_projects for select using (status in ('published','concept') or public.is_staff());
create policy "public_read_case_studies" on public.case_studies for select using (status = 'published' or public.is_staff());
create policy "public_read_industries" on public.industries for select using (is_published = true or public.is_staff());
create policy "public_read_blog" on public.blog_posts for select using (status = 'published' or public.is_staff());
create policy "public_read_testimonials" on public.testimonials for select using ((status = 'published' and is_verified = true) or public.is_staff());
create policy "public_read_faqs" on public.faqs for select using (is_published = true or public.is_staff());
create policy "public_read_kb" on public.knowledge_base for select using (is_approved = true or public.is_staff());

-- Anonymous Lead & Appointment Insert (validated server-side or via API)
create policy "anon_insert_leads" on public.leads for insert with check (true);
create policy "staff_manage_leads" on public.leads for all using (public.is_staff()) with check (public.is_staff());
create policy "staff_manage_lead_activities" on public.lead_activities for all using (public.is_staff()) with check (public.is_staff());
create policy "staff_manage_followups" on public.followups for all using (public.is_staff()) with check (public.is_staff());

-- Profiles & RBAC
create policy "self_read_profile" on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy "self_update_profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "admin_manage_roles" on public.roles for all using (public.is_admin()) with check (public.is_admin());
create policy "staff_read_roles" on public.roles for select using (public.is_staff());
create policy "admin_manage_user_roles" on public.user_roles for all using (public.is_admin()) with check (public.is_admin());
create policy "self_read_user_roles" on public.user_roles for select using (user_id = auth.uid() or public.is_staff());

-- Admin/Staff CMS Management
create policy "admin_manage_company_settings" on public.company_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "admin_manage_site_settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "admin_manage_animation_settings" on public.animation_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "staff_manage_categories" on public.service_categories for all using (public.is_admin() or public.has_permission('cms','write')) with check (public.is_admin() or public.has_permission('cms','write'));
create policy "staff_manage_services" on public.services for all using (public.is_admin() or public.has_permission('cms','write')) with check (public.is_admin() or public.has_permission('cms','write'));
create policy "staff_manage_packages" on public.packages for all using (public.is_admin() or public.has_permission('pricing','write')) with check (public.is_admin() or public.has_permission('pricing','write'));
create policy "staff_manage_addons" on public.addons for all using (public.is_admin() or public.has_permission('pricing','write')) with check (public.is_admin() or public.has_permission('pricing','write'));
create policy "staff_manage_pricing_rules" on public.pricing_rules for all using (public.is_admin() or public.has_permission('pricing','write')) with check (public.is_admin() or public.has_permission('pricing','write'));
create policy "staff_manage_portfolio" on public.portfolio_projects for all using (public.is_admin() or public.has_permission('cms','write')) with check (public.is_admin() or public.has_permission('cms','write'));
create policy "staff_manage_blog" on public.blog_posts for all using (public.is_admin() or public.has_permission('cms','write')) with check (public.is_admin() or public.has_permission('cms','write'));
create policy "staff_manage_kb" on public.knowledge_base for all using (public.is_admin() or public.has_permission('ai','write')) with check (public.is_admin() or public.has_permission('ai','write'));

-- Client Isolation Policies (Clients ONLY see their own records!)
create policy "client_read_self" on public.clients for select using (profile_id = auth.uid() or public.is_staff());
create policy "staff_manage_clients" on public.clients for all using (public.is_staff()) with check (public.is_staff());

create policy "client_read_own_projects" on public.projects for select using (
  public.is_staff() or exists (select 1 from public.clients c where c.id = projects.client_id and c.profile_id = auth.uid())
);
create policy "staff_manage_projects" on public.projects for all using (public.is_staff()) with check (public.is_staff());

create policy "client_read_own_milestones" on public.milestones for select using (
  public.is_staff() or exists (
    select 1 from public.projects p join public.clients c on c.id = p.client_id
    where p.id = milestones.project_id and c.profile_id = auth.uid()
  )
);
create policy "staff_manage_milestones" on public.milestones for all using (public.is_staff()) with check (public.is_staff());

create policy "client_read_own_deliverables" on public.deliverables for select using (
  public.is_staff() or exists (
    select 1 from public.projects p join public.clients c on c.id = p.client_id
    where p.id = deliverables.project_id and c.profile_id = auth.uid()
  )
);
create policy "staff_manage_deliverables" on public.deliverables for all using (public.is_staff()) with check (public.is_staff());

create policy "client_create_approvals" on public.approvals for insert with check (
  public.is_staff() or exists (
    select 1 from public.projects p join public.clients c on c.id = p.client_id
    where p.id = approvals.project_id and c.profile_id = auth.uid()
  )
);
create policy "client_read_own_approvals" on public.approvals for select using (
  public.is_staff() or exists (
    select 1 from public.projects p join public.clients c on c.id = p.client_id
    where p.id = approvals.project_id and c.profile_id = auth.uid()
  )
);

create policy "client_read_own_documents" on public.documents for select using (
  public.is_staff() or exists (select 1 from public.clients c where c.id = documents.client_id and c.profile_id = auth.uid())
);
create policy "staff_manage_documents" on public.documents for all using (public.is_staff()) with check (public.is_staff());

create policy "client_read_own_quotations" on public.quotations for select using (
  public.is_staff() or exists (select 1 from public.clients c where c.id = quotations.client_id and c.profile_id = auth.uid())
);
create policy "staff_manage_quotations" on public.quotations for all using (public.is_staff()) with check (public.is_staff());

create policy "client_read_own_invoices" on public.invoices for select using (
  public.is_staff() or exists (select 1 from public.clients c where c.id = invoices.client_id and c.profile_id = auth.uid())
);
create policy "staff_manage_invoices" on public.invoices for all using (public.is_staff()) with check (public.is_staff());

create policy "client_read_own_payments" on public.payments for select using (
  public.is_staff() or exists (select 1 from public.clients c where c.id = payments.client_id and c.profile_id = auth.uid())
);
create policy "staff_manage_payments" on public.payments for all using (public.is_staff()) with check (public.is_staff());

create policy "admin_read_payment_events" on public.payment_events for select using (public.is_admin());

create policy "client_manage_own_tickets" on public.support_tickets for all using (
  public.is_staff() or exists (select 1 from public.clients c where c.id = support_tickets.client_id and c.profile_id = auth.uid())
) with check (
  public.is_staff() or exists (select 1 from public.clients c where c.id = support_tickets.client_id and c.profile_id = auth.uid())
);

create policy "client_manage_own_ticket_messages" on public.ticket_messages for all using (
  public.is_staff() or exists (
    select 1 from public.support_tickets t join public.clients c on c.id = t.client_id
    where t.id = ticket_messages.ticket_id and c.profile_id = auth.uid()
  )
);

create policy "self_notifications" on public.notifications for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "admin_read_audit_logs" on public.audit_logs for select using (public.is_admin());
create policy "staff_insert_audit_logs" on public.audit_logs for insert with check (public.is_staff());
