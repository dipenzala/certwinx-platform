// ============================================================================
// CERTWINX VERCEL SERVERLESS FUNCTION — RAZORPAY SIGNATURE VERIFICATION
// Route: POST /api/razorpay-verify
// - Verifies HMAC-SHA256 signature on the server
// - Supports idempotent webhook event logging in Supabase `payment_events`
// ============================================================================

import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Razorpay-Signature');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || keySecret;

  if (!keySecret) {
    return res.status(503).json({
      success: false,
      error: 'Payment verification secret not configured on server.',
    });
  }

  let body = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  } catch {
    return res.status(400).json({ success: false, error: 'Invalid JSON body' });
  }

  // Case A: Webhook event verification
  const webhookSig = req.headers['x-razorpay-signature'];
  if (webhookSig && body.event) {
    const expected = crypto
      .createHmac('sha256', webhookSecret)
      .update(typeof req.body === 'string' ? req.body : JSON.stringify(body))
      .digest('hex');

    if (expected !== webhookSig) {
      return res.status(400).json({ success: false, error: 'Invalid webhook signature.' });
    }

    const eventId = req.headers['x-razorpay-event-id'] || `${body.event}-${body.created_at || Date.now()}`;
    const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && serviceKey) {
      const db = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
      // Idempotency guard via unique event_id
      const { error: dupErr } = await db.from('payment_events').insert({
        provider: 'razorpay',
        event_id: String(eventId),
        event_type: String(body.event),
        payload: body,
        processed: true,
        processed_at: new Date().toISOString(),
      });
      if (dupErr && dupErr.code === '23505') {
        return res.status(200).json({ success: true, duplicate: true });
      }
    }
    return res.status(200).json({ success: true, verified: true, event: body.event });
  }

  // Case B: Checkout payment signature verification
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, invoiceId } = body;
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({
      success: false,
      error: 'Missing razorpay_order_id, razorpay_payment_id, or razorpay_signature.',
    });
  }

  const generated = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const isValid =
    generated.length === razorpay_signature.length &&
    crypto.timingSafeEqual(Buffer.from(generated), Buffer.from(razorpay_signature));

  if (!isValid) {
    return res.status(400).json({
      success: false,
      verified: false,
      error: 'Payment signature mismatch. Payment NOT marked successful.',
    });
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && serviceKey) {
    const db = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
    await db
      .from('payments')
      .update({
        provider_payment_id: razorpay_payment_id,
        status: 'captured',
        updated_at: new Date().toISOString(),
      })
      .eq('provider_order_id', razorpay_order_id);

    if (invoiceId) {
      await db
        .from('invoices')
        .update({ status: 'paid', updated_at: new Date().toISOString() })
        .eq('id', invoiceId);
    }
  }

  return res.status(200).json({
    success: true,
    verified: true,
    paymentId: razorpay_payment_id,
    orderId: razorpay_order_id,
  });
}
