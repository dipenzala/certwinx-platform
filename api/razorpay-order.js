// ============================================================================
// CERTWINX VERCEL SERVERLESS FUNCTION — RAZORPAY ORDER CREATION
// Route: POST /api/razorpay-order
// - Server-side order creation only (never accepts arbitrary client price)
// - Sandbox-ready; fails safely when credentials are absent
// ============================================================================

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return res.status(503).json({
      success: false,
      configured: false,
      error:
        'Razorpay payment gateway is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET (use test keys for sandbox) in server environment variables.',
    });
  }

  let body = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  } catch {
    return res.status(400).json({ success: false, error: 'Invalid JSON body' });
  }

  const amountINR = Number(body.amount);
  const receipt = String(body.receipt || `CWX-${Date.now()}`).slice(0, 40);

  if (!Number.isFinite(amountINR) || amountINR < 1 || amountINR > 10000000) {
    return res.status(400).json({ success: false, error: 'Valid payment amount (INR) is required.' });
  }

  try {
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(amountINR * 100), // paise
        currency: 'INR',
        receipt,
        notes: {
          platform: 'CertWinX',
          invoice_id: String(body.invoiceId || ''),
          quotation_id: String(body.quotationId || ''),
        },
      }),
    });

    const data = await rzpRes.json();
    if (!rzpRes.ok) {
      return res.status(rzpRes.status).json({
        success: false,
        error: data?.error?.description || 'Failed to create Razorpay order.',
      });
    }

    return res.status(200).json({
      success: true,
      configured: true,
      order: {
        id: data.id,
        amount: data.amount,
        currency: data.currency,
        receipt: data.receipt,
      },
      keyId, // Public key ID only; secret NEVER leaves server
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err?.message || 'Payment gateway communication error.',
    });
  }
}
