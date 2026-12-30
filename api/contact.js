// ============================================================================
// CERTWINX VERCEL SERVERLESS FUNCTION — HONEST EMAIL ENQUIRY HANDLER
// Route: POST /api/contact
// - Validates input with Zod
// - Generates unique reference number CWX-YYYYMMDD-XXXX
// - Dispatches email strictly via Nodemailer SMTP to info@certwinx.com
// - NEVER returns false success when SMTP is absent or fails (returns HTTP 503 / 502)
// - Zero database / zero localStorage persistence
// ============================================================================

import nodemailer from 'nodemailer';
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
    service: z.string().trim().max(240).optional().default('Project Inquiry'),
    packageSlug: z.string().trim().max(120).nullable().optional(),
    budgetRange: z.string().trim().max(120).optional().default(''),
    message: z.string().trim().max(4000).optional().default(''),
    source: z.string().trim().max(240).optional().default('website'),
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
    service: parsedBody.service || parsedBody.subject || 'Project Inquiry',
    message: parsedBody.message || parsedBody.requirement || '',
  };

  const validation = ContactSchema.safeParse(normalized);
  if (!validation.success) {
    return res.status(400).json({
      success: false,
      error: validation.error.issues[0]?.message || 'Validation failed.',
    });
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return res.status(503).json({
      success: false,
      emailSent: false,
      configured: false,
      error:
        'Email delivery is not configured on this server (missing SMTP_USER / SMTP_PASS). Please email info@certwinx.com or message us on WhatsApp (+91 81289 31029).',
    });
  }

  const lead = validation.data;
  const referenceNo = generateReferenceNo();
  const targetRecipient = process.env.MAIL_TO || 'info@certwinx.com';
  const senderEmail = process.env.MAIL_FROM || process.env.SMTP_USER;
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'medium',
  });

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;background:#030712;color:#F8FAFC;border-radius:16px;overflow:hidden;border:1px solid #1E293B;">
      <div style="padding:24px;background:#071426;border-bottom:2px solid #00E5FF;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.18em;color:#64D8FF;text-transform:uppercase;">CertWinX Private Limited</p>
        <h1 style="margin:0;font-size:20px;color:#F8FAFC;">New Project Enquiry (${esc(referenceNo)})</h1>
      </div>
      <div style="padding:24px;background:#030712;font-size:14px;">
        <p><strong>Name:</strong> ${esc(lead.name)}</p>
        <p><strong>Phone:</strong> ${esc(lead.phone || 'Not provided')}</p>
        <p><strong>Email:</strong> ${esc(lead.email || 'Not provided')}</p>
        ${lead.company ? `<p><strong>Company:</strong> ${esc(lead.company)}</p>` : ''}
        ${lead.city ? `<p><strong>City:</strong> ${esc(lead.city)}</p>` : ''}
        <p><strong>Service:</strong> ${esc(lead.service)}</p>
        ${lead.budgetRange ? `<p><strong>Budget:</strong> ${esc(lead.budgetRange)}</p>` : ''}
        <p><strong>Requirements:</strong></p>
        <p style="white-space:pre-wrap;color:#CBD5E1;background:#071426;padding:12px;border-radius:8px;">${esc(lead.message || 'N/A')}</p>
        <p style="font-size:11px;color:#64748B;margin-top:16px;">${esc(timestamp)} · Source: ${esc(lead.source)}</p>
      </div>
    </div>
  `;

  try {
    const port = parseInt(process.env.SMTP_PORT || '587', 10);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp-relay.brevo.com',
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"CertWinX Website" <${senderEmail}>`,
      to: targetRecipient,
      replyTo: lead.email ? `"${lead.name}" <${lead.email}>` : senderEmail,
      subject: `[CertWinX ${referenceNo}] ${lead.name} — ${lead.service}`,
      html: htmlBody,
    });

    return res.status(200).json({
      success: true,
      emailSent: true,
      referenceNo,
      message: `Enquiry ${referenceNo} sent to ${targetRecipient}.`,
    });
  } catch (err) {
    return res.status(502).json({
      success: false,
      emailSent: false,
      error: `Email delivery failed: ${err?.message || 'SMTP error'}. Please contact info@certwinx.com or WhatsApp +91 81289 31029.`,
    });
  }
}
