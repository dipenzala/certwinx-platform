// ============================================================================
// CERTWINX VERCEL SERVERLESS FUNCTION — UPGRADED CONTACT & LEAD HANDLER
// Route: POST /api/contact
// - Validates input with Zod
// - Generates unique reference number CWX-YYYYMMDD-XXXX
// - Persists lead to PostgreSQL (Supabase service role) if configured
// - Dispatches email notification separately via Nodemailer
// - Handles email failure separately from DB success
// ============================================================================

import nodemailer from 'nodemailer';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';

const rateLimit = new Map();
const RATE_WINDOW = 60 * 1000;
const RATE_MAX = 12;

function isRateLimited(ip) {
  const now = Date.now();
  const rec = rateLimit.get(ip) || { count: 0, start: now };
  if (now - rec.start > RATE_WINDOW) {
    rec.count = 0;
    rec.start = now;
  }
  rec.count++;
  rateLimit.set(ip, rec);
  return rec.count > RATE_MAX;
}

const esc = (s) =>
  String(s || '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );

const ContactSchema = z
  .object({
    name: z.string().trim().min(1, 'Please enter your name.').max(160),
    phone: z.string().trim().max(32).optional().default(''),
    email: z.string().trim().email('Invalid email address format.').optional().or(z.literal('')).default(''),
    company: z.string().trim().max(180).optional().default(''),
    city: z.string().trim().max(120).optional().default(''),
    state: z.string().trim().max(120).optional().default(''),
    service: z.string().trim().max(240).optional().default('AI & IT Solutions Inquiry'),
    packageSlug: z.string().trim().max(120).nullable().optional(),
    budgetRange: z.string().trim().max(120).optional().default(''),
    message: z.string().trim().max(4000).optional().default(''),
    source: z.string().trim().max(240).optional().default('website'),
    utm_source: z.string().trim().max(120).nullable().optional(),
    utm_medium: z.string().trim().max(120).nullable().optional(),
    utm_campaign: z.string().trim().max(120).nullable().optional(),
    consent: z.boolean().optional().default(true),
  })
  .refine((data) => Boolean(data.phone || data.email), {
    message: 'Please provide either a phone number or an email address.',
  });

function generateReferenceNo() {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `CWX-${y}${m}${day}-${rand}`;
}

function getAdminSupabase() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, { auth: { persistSession: false } });
}

export default async function handler(req, res) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'Method not allowed' });

  const ip =
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(ip)) {
    return res.status(429).json({
      success: false,
      error: 'Too many requests. Please wait a minute before trying again.',
    });
  }

  let parsedBody = {};
  try {
    parsedBody = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  } catch {
    return res.status(400).json({ success: false, error: 'Invalid JSON request payload.' });
  }

  const normalized = {
    ...parsedBody,
    phone: parsedBody.phone || parsedBody.mobile || parsedBody.contact || '',
    service: parsedBody.service || parsedBody.subject || 'AI & IT Solutions Inquiry',
    message: parsedBody.message || parsedBody.requirement || '',
  };

  const validation = ContactSchema.safeParse(normalized);
  if (!validation.success) {
    const firstIssue = validation.error.issues[0]?.message || 'Validation failed.';
    return res.status(400).json({ success: false, error: firstIssue });
  }

  const lead = validation.data;
  const referenceNo = generateReferenceNo();
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'medium',
  });

  // 1. Persist to PostgreSQL (Supabase) if configured
  let databaseSaved = false;
  let dbLeadId = null;
  let dbError = null;
  const db = getAdminSupabase();

  if (db) {
    try {
      const { data: inserted, error } = await db
        .from('leads')
        .insert({
          reference_no: referenceNo,
          name: lead.name,
          email: lead.email || null,
          phone: lead.phone || null,
          company: lead.company || null,
          city: lead.city || null,
          state: lead.state || null,
          service: lead.service,
          package_slug: lead.packageSlug || null,
          budget_range: lead.budgetRange || null,
          message: lead.message || `Project inquiry for ${lead.service}`,
          source: lead.source,
          utm_source: lead.utm_source || null,
          utm_medium: lead.utm_medium || null,
          utm_campaign: lead.utm_campaign || null,
          consent_given: Boolean(lead.consent),
          status: 'new',
          score: Math.min(
            100,
            30 +
              (lead.email ? 15 : 0) +
              (lead.phone ? 15 : 0) +
              (lead.company ? 15 : 0) +
              (lead.message.length > 25 ? 15 : 0) +
              (lead.packageSlug ? 10 : 0)
          ),
        })
        .select('id')
        .single();

      if (error) {
        dbError = error.message;
      } else {
        databaseSaved = true;
        dbLeadId = inserted?.id || null;
      }
    } catch (err) {
      dbError = err?.message || 'Database write error';
    }
  }

  // 2. Dispatch Email Notification separately (so email failure never erases DB save)
  let emailSent = false;
  let emailError = null;
  const targetRecipient = process.env.MAIL_TO || 'info@certwinx.com';
  const senderEmail = process.env.MAIL_FROM || process.env.SMTP_USER || 'no-reply@certwinx.com';

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #030712; color: #F8FAFC; border-radius: 16px; overflow: hidden; border: 1px solid #1E293B;">
      <div style="background: linear-gradient(135deg, #071426 0%, #081A31 100%); padding: 28px; border-bottom: 2px solid #008CFF;">
        <p style="margin:0 0 6px 0; font-size:11px; letter-spacing:0.18em; color:#64D8FF; text-transform:uppercase;">CertWinX Private Limited · Project Inquiry</p>
        <h1 style="margin:0; font-size:22px; color:#F8FAFC;">New Digital Solutions Lead (${esc(referenceNo)})</h1>
      </div>
      <div style="padding: 24px 28px; background: #071426;">
        <table cellpadding="8" cellspacing="0" style="width:100%; border-collapse:collapse; font-size:14px;">
          <tr><td style="color:#94A3B8; width:150px; border-bottom:1px solid #1E293B;">Reference</td><td style="color:#00E5FF; font-weight:700; border-bottom:1px solid #1E293B;">${esc(referenceNo)}</td></tr>
          <tr><td style="color:#94A3B8; border-bottom:1px solid #1E293B;">Name</td><td style="color:#F8FAFC; font-weight:600; border-bottom:1px solid #1E293B;">${esc(lead.name)}</td></tr>
          <tr><td style="color:#94A3B8; border-bottom:1px solid #1E293B;">Phone</td><td style="color:#F8FAFC; border-bottom:1px solid #1E293B;">${lead.phone ? `<a href="tel:${esc(lead.phone)}" style="color:#64D8FF;text-decoration:none;">${esc(lead.phone)}</a>` : 'Not provided'}</td></tr>
          <tr><td style="color:#94A3B8; border-bottom:1px solid #1E293B;">Email</td><td style="color:#F8FAFC; border-bottom:1px solid #1E293B;">${lead.email ? `<a href="mailto:${esc(lead.email)}" style="color:#64D8FF;text-decoration:none;">${esc(lead.email)}</a>` : 'Not provided'}</td></tr>
          ${lead.company ? `<tr><td style="color:#94A3B8; border-bottom:1px solid #1E293B;">Company</td><td style="color:#F8FAFC; border-bottom:1px solid #1E293B;">${esc(lead.company)}</td></tr>` : ''}
          ${lead.city || lead.state ? `<tr><td style="color:#94A3B8; border-bottom:1px solid #1E293B;">Location</td><td style="color:#F8FAFC; border-bottom:1px solid #1E293B;">${esc([lead.city, lead.state].filter(Boolean).join(', '))}</td></tr>` : ''}
          <tr><td style="color:#94A3B8; border-bottom:1px solid #1E293B;">Service</td><td style="color:#00E5FF; font-weight:600; border-bottom:1px solid #1E293B;">${esc(lead.service)}</td></tr>
          ${lead.packageSlug ? `<tr><td style="color:#94A3B8; border-bottom:1px solid #1E293B;">Package</td><td style="color:#F8FAFC; border-bottom:1px solid #1E293B;">${esc(lead.packageSlug)}</td></tr>` : ''}
          ${lead.budgetRange ? `<tr><td style="color:#94A3B8; border-bottom:1px solid #1E293B;">Budget</td><td style="color:#F8FAFC; border-bottom:1px solid #1E293B;">${esc(lead.budgetRange)}</td></tr>` : ''}
        </table>
        <div style="margin-top:18px; padding:16px; border-radius:12px; background:#030712; border:1px solid #1E293B;">
          <p style="margin:0 0 6px 0; font-size:11px; letter-spacing:0.12em; color:#94A3B8; text-transform:uppercase;">Project Requirements</p>
          <p style="margin:0; color:#CBD5E1; line-height:1.6; white-space:pre-wrap;">${esc(lead.message || 'Inquiry submitted via CertWinX platform.')}</p>
        </div>
        <p style="margin:18px 0 0 0; font-size:11px; color:#64748B;">
          Submitted: ${esc(timestamp)} · Source: ${esc(lead.source)} · Consent: ${lead.consent ? 'Yes' : 'No'} · DB Saved: ${databaseSaved ? 'Yes' : 'Pending Config'}
        </p>
      </div>
    </div>
  `;

  const textBody = [
    `NEW CERTWINX PROJECT INQUIRY — ${referenceNo}`,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone || 'Not provided'}`,
    `Email: ${lead.email || 'Not provided'}`,
    `Company: ${lead.company || 'Not provided'}`,
    `Service: ${lead.service}`,
    lead.packageSlug ? `Package: ${lead.packageSlug}` : '',
    `Message: ${lead.message || 'Not provided'}`,
    `Source: ${lead.source}`,
    `Time: ${timestamp}`,
  ]
    .filter(Boolean)
    .join('\n');

  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const port = parseInt(process.env.SMTP_PORT || '587', 10);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp-relay.brevo.com',
        port,
        secure: port === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: `"CertWinX Platform" <${senderEmail}>`,
        to: targetRecipient,
        replyTo: lead.email ? `"${lead.name}" <${lead.email}>` : senderEmail,
        subject: `[CertWinX ${referenceNo}] ${lead.name} — ${lead.service}`,
        text: textBody,
        html: htmlBody,
      });
      emailSent = true;
    } catch (err) {
      emailError = err?.message || 'Email delivery failed';
    }
  } else {
    emailError = 'SMTP credentials not configured in server environment.';
  }

  // Record email status on the saved DB lead
  if (db && dbLeadId) {
    await db
      .from('leads')
      .update({ email_sent: emailSent, email_error: emailError })
      .eq('id', dbLeadId);
  }

  const mode = databaseSaved ? 'database' : emailSent ? 'email_only' : 'pending_configuration';

  return res.status(200).json({
    success: true,
    referenceNo,
    databaseSaved,
    databaseError: dbError,
    emailSent,
    emailError,
    mode,
    message: databaseSaved
      ? `Inquiry ${referenceNo} saved securely. Our team will connect with you shortly.`
      : emailSent
        ? `Inquiry ${referenceNo} emailed to ${targetRecipient}.`
        : `Inquiry ${referenceNo} validated. Please connect directly via WhatsApp (+91 81289 31029) while server mail/database credentials are being configured.`,
    data: { referenceNo, name: lead.name, service: lead.service },
  });
}
