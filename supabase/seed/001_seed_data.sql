-- ============================================================================
-- CERTWINX PRIVATE LIMITED — INITIAL EDITABLE SEED DATA
-- Seed: 001_seed_data.sql
-- No fabricated GSTIN, CIN, client logos, reviews, or achievements.
-- ============================================================================

-- Roles (11 Staff Roles)
insert into public.roles (slug, name, description, is_system) values
  ('super_admin', 'Super Admin', 'Full platform ownership and security control', true),
  ('admin', 'Admin', 'Operations, CMS, CRM, and billing administration', true),
  ('sales_manager', 'Sales Manager', 'Lead pipeline management and quotation approvals', true),
  ('sales_executive', 'Sales Executive', 'Assigned leads, follow-ups, and proposals', true),
  ('project_manager', 'Project Manager', 'Projects, milestones, tasks, and client delivery', true),
  ('developer', 'Developer', 'Assigned project tasks and technical deliverables', true),
  ('designer', 'Designer', 'Design deliverables and revision tracking', true),
  ('marketing_executive', 'Marketing Executive', 'Campaigns, blog insights, and SEO content', true),
  ('accountant', 'Accountant', 'Quotations, GST invoices, and payment reconciliation', true),
  ('support_agent', 'Support Agent', 'Client support tickets and communication', true),
  ('content_editor', 'Content Editor', 'Services, industries, FAQs, and media management', true)
on conflict (slug) do nothing;

-- Core Module Permissions
insert into public.permissions (module, action, description) values
  ('crm','read','View leads and activities'),
  ('crm','write','Create and update leads'),
  ('cms','read','View CMS content'),
  ('cms','write','Edit services, blogs, and pages'),
  ('pricing','read','View pricing and packages'),
  ('pricing','write','Edit packages and pricing rules'),
  ('projects','read','View projects and tasks'),
  ('projects','write','Manage milestones and deliverables'),
  ('billing','read','View quotations and invoices'),
  ('billing','write','Create invoices and reconcile payments'),
  ('ai','write','Manage WinX AI knowledge base'),
  ('staff','manage','Manage team roles and permissions')
on conflict (module, action) do nothing;

-- Default Verified Company Settings (GSTIN & CIN intentionally NULL until owner provides verified docs)
insert into public.company_settings (
  brand_name, legal_name, email, phone, whatsapp, address, state, country,
  business_hours, gst_registered, gstin, cin, default_gst_rate
)
select
  'CertWinX',
  'CertWinX Private Limited',
  'info@certwinx.com',
  '+91 81289 31029',
  '918128931029',
  '7-A Khodiyar Nagar, Near Shivam Gas Agency, Chandlodia, Ahmedabad – 382481, Gujarat, India',
  'Gujarat',
  'India',
  'Monday–Saturday, 9:00 AM–6:00 PM IST',
  true,
  null,
  null,
  18.00
where not exists (select 1 from public.company_settings);

-- Default Animation Settings
insert into public.animation_settings (
  preloader_enabled, cursor_enabled, smoke_enabled, particle_density,
  glow_intensity, animation_speed, hero_scene, scroll_effects_enabled,
  mobile_animation_level, default_experience_mode, reduced_motion_default
)
select
  true, true, true, 0.75, 0.80, 1.00, 'intelligence_core', true, 1, 'immersive', false
where not exists (select 1 from public.animation_settings);

-- 12 Service Categories
insert into public.service_categories (slug, name, short_name, description, icon, sort_order, is_published) values
  ('website-development','Website Development','Websites','High-performance business sites, e-commerce platforms, SaaS apps, and 3D WebGL experiences.','Globe',1,true),
  ('app-development','Mobile Application Development','Mobile Apps','Native and cross-platform Android, iOS, Flutter, and React Native applications.','Smartphone',2,true),
  ('software-development','Custom Software Development','Software','CRM, ERP, HRMS, billing, inventory, and bespoke enterprise software systems.','Code2',3,true),
  ('ai-solutions','Artificial Intelligence','AI Solutions','AI chatbots, voice agents, document processing, workflow agents, and custom LLM integrations.','Cpu',4,true),
  ('automation','Business Automation','Automation','WhatsApp Business API, CRM workflows, n8n/Zapier/Make, and custom API automation.','Workflow',5,true),
  ('digital-marketing','Digital Marketing','Marketing','Meta Ads, Google Ads, social media management, lead generation, and performance campaigns.','TrendingUp',6,true),
  ('seo','Search Engine Optimization','SEO','Technical SEO, local SEO, content strategy, AEO, and generative engine optimization.','Search',7,true),
  ('branding','Creative & Branding','Branding','Logo design, brand identity, UI/UX systems, pitch decks, and corporate profiles.','Palette',8,true),
  ('video-production','Video & Motion Production','Video & 3D','Reels, corporate films, motion graphics, 3D product animation, and AI video production.','Video',9,true),
  ('cloud-services','Cloud & Infrastructure','Cloud','AWS, Azure, Google Cloud, DevOps, CI/CD, database management, and server monitoring.','Cloud',10,true),
  ('cyber-security','Cyber Security','Security','Secure application development, cloud security, audits, and compliance readiness.','ShieldCheck',11,true),
  ('it-consulting','IT Consulting','Consulting','Technology architecture, digital transformation, MVP strategy, and dedicated teams.','Compass',12,true)
on conflict (slug) do nothing;

-- WinX AI Knowledge Base (Approved Facts Only)
insert into public.knowledge_base (topic, title, content, tags, is_approved) values
  ('company','CertWinX Identity','CertWinX Private Limited is based at 7-A Khodiyar Nagar, Near Shivam Gas Agency, Chandlodia, Ahmedabad – 382481, Gujarat, India. Contact: +91 81289 31029, info@certwinx.com, WhatsApp: 918128931029.','["company","contact"]',true),
  ('packages','Website Packages','Editable starting proposals: Starter Website INR 9,999, Business Website INR 24,999, Premium Website INR 49,999, Elite 3D Experience INR 99,999, Enterprise Experience INR 1,99,999. GST and third-party hosting/licenses apply separately.','["pricing","website"]',true),
  ('packages','Mobile App Packages','Editable starting proposals: Basic Android App INR 49,999+, Business App INR 99,999+, Android & iOS App INR 1,49,999+, E-commerce App INR 1,99,999+, Advanced Custom App INR 3,49,999+, Enterprise App INR 5,99,999+.','["pricing","mobile"]',true),
  ('packages','Digital Marketing Disclaimer','Advertising spend is separate from agency management fees. CertWinX does not guarantee specific lead counts, rankings, revenue, or conversions.','["marketing","policy"]',true),
  ('pricing','GST & External Costs','All external API usage, cloud infrastructure, advertising budgets, paid licenses, domain/hosting renewals, app store fees, and applicable GST are billed separately according to scope.','["gst","policy"]',true)
on conflict do nothing;
