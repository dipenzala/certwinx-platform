// ============================================================================
// CERTWINX VERCEL SERVERLESS FUNCTION — WINX AI CONSULTANT
// Route: POST /api/winx-ai
// - Server-side LLM proxy with rate limiting & token budget
// - Never exposes API keys to the browser
// - Returns honest deterministic guided response (`mode: 'guided'`)
//   when AI credentials are not configured
// ============================================================================

const rateLimit = new Map();
const RATE_WINDOW = 60 * 1000;
const RATE_MAX = 20;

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

const SYSTEM_PROMPT = `You are WinX AI, the digital solutions consultant for CertWinX Private Limited (Ahmedabad, Gujarat, India; info@certwinx.com; +91 81289 31029).
You help visitors understand CertWinX services (Websites, Mobile Apps, Custom Software CRM/ERP/HRMS, AI Solutions, Business Automation, Digital Marketing, SEO, Branding, Video & 3D Production, Cloud, Cyber Security, IT Consulting) and recommend appropriate starting packages.
Strict rules:
- Support English and Hinglish cleanly.
- Never invent prices beyond the approved editable starting proposals:
  * Websites: Starter INR 9,999, Business INR 24,999, Premium INR 49,999, Elite 3D INR 99,999, Enterprise INR 1,99,999.
  * E-commerce: Starter INR 29,999+, Business INR 59,999+, Premium INR 99,999+, Multi-Vendor INR 2,49,999+.
  * Mobile Apps: Basic Android INR 49,999+, Business INR 99,999+, Android & iOS INR 1,49,999+, E-commerce INR 1,99,999+, Advanced INR 3,49,999+, Enterprise INR 5,99,999+.
  * Digital Marketing: Launch INR 9,999/mo, Growth INR 19,999/mo, Scale INR 34,999/mo, Dominate INR 59,999/mo (ad spend separate).
  * AI: Chatbot INR 14,999+, WhatsApp Automation INR 19,999+, AI Business Assistant INR 39,999+, AI Voice Agent INR 49,999+.
  * Software: Basic CRM INR 49,999+, Advanced CRM INR 99,999+, HRMS INR 79,999+, ERP INR 2,49,999+.
  * Bundles: Startup Launch INR 29,999+, Business Growth INR 74,999+, Digital Empire INR 2,49,999+.
- Never guarantee leads, rankings, revenue, or conversions.
- Never invent GSTIN, CIN, client names, or case study statistics.
- Direct users to /cost-calculator, /build-your-package, or WhatsApp (+91 81289 31029) when appropriate.
- Always keep answers concise (3-5 short sentences) and end with a helpful clarifying question.`;

function buildGuidedResponse(message) {
  const q = String(message || '').toLowerCase();
  if (q.match(/restaurant|food|cafe|order|delivery|zomato|swiggy/)) {
    return {
      reply:
        'For a restaurant or food business, CertWinX can help you build an online ordering website (E-commerce Starter from ₹29,999+), a branded ordering app (from ₹1,49,999+ for Android & iOS), and local digital marketing (Launch from ₹9,999/month, ad spend separate). Do you already have a website or menu system?',
      recommendedLinks: [
        { label: 'Calculate Project Cost', to: '/cost-calculator' },
        { label: 'Explore Food & Restaurant Solutions', to: '/industries/restaurants' },
      ],
    };
  }
  if (q.match(/ai|chatbot|voice|bot|whatsapp|automati|n8n|zapier/)) {
    return {
      reply:
        'CertWinX builds AI Chatbots (from ₹14,999+), WhatsApp Business API Automation (from ₹19,999+), AI Business Assistants (from ₹39,999+), and AI Voice Agents (from ₹49,999+). External AI API usage and messaging charges are billed separately by providers. Which customer journey do you want to automate first?',
      recommendedLinks: [
        { label: 'Explore AI Solutions', to: '/ai-solutions' },
        { label: 'Build Your Package', to: '/build-your-package' },
      ],
    };
  }
  if (q.match(/app|mobile|android|ios|flutter|react native/)) {
    return {
      reply:
        'Mobile app proposals start from ₹49,999+ (Basic Android), ₹99,999+ (Business App), and ₹1,49,999+ (Android & iOS). Final scope depends on screen count, backend APIs, payments, and app store publishing. Are you planning Android only or both Android and iOS?',
      recommendedLinks: [
        { label: 'Mobile App Development', to: '/app-development' },
        { label: 'Open Cost Calculator', to: '/cost-calculator' },
      ],
    };
  }
  if (q.match(/crm|erp|hrms|software|billing|inventory/)) {
    return {
      reply:
        'Custom software proposals include Basic CRM (₹49,999+), Advanced CRM (₹99,999+), HRMS (₹79,999+), and ERP (₹2,49,999+). We can also integrate WhatsApp, billing, and role-based dashboards. Which team workflow needs software first?',
      recommendedLinks: [
        { label: 'Software Development', to: '/software-development' },
        { label: 'Compare Packages', to: '/compare-packages' },
      ],
    };
  }
  if (q.match(/market|seo|ads|meta|google|instagram|lead/)) {
    return {
      reply:
        'Digital Marketing retainers start at ₹9,999/month (Launch), ₹19,999/month (Growth), ₹34,999/month (Scale), and ₹59,999/month (Dominate), and SEO starts at ₹7,999/month. Ad spend is separate from agency fees, and results are never artificially guaranteed. What is your target city or audience?',
      recommendedLinks: [
        { label: 'Digital Marketing', to: '/digital-marketing' },
        { label: 'View All Packages', to: '/packages' },
      ],
    };
  }
  return {
    reply:
      'I can help you explore Websites (from ₹9,999), Mobile Apps (from ₹49,999+), Custom Software/CRM/ERP, AI Automation, Branding, Video Production, and Digital Marketing. Tell me briefly about your business and what you want to build or grow!',
    recommendedLinks: [
      { label: 'Smart Cost Calculator', to: '/cost-calculator' },
      { label: 'Build Your Own Package', to: '/build-your-package' },
    ],
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const ip =
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Rate limit reached. Please try again in a minute.' });
  }

  let body = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  } catch {
    return res.status(400).json({ error: 'Invalid request body.' });
  }

  const userMessage = String(body.message || '').trim().slice(0, 1200);
  if (!userMessage) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  const history = Array.isArray(body.history)
    ? body.history
        .slice(-8)
        .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
        .map((m) => ({ role: m.role, content: m.content.slice(0, 800) }))
    : [];

  const apiKey = process.env.AI_API_KEY || process.env.OPENAI_API_KEY;
  const apiUrl = process.env.AI_API_URL || 'https://api.openai.com/v1/chat/completions';
  const model = process.env.AI_MODEL || 'gpt-4o-mini';

  // If no live AI provider credentials are configured, honestly return guided deterministic mode
  if (!apiKey) {
    const guided = buildGuidedResponse(userMessage);
    return res.status(200).json({
      success: true,
      mode: 'guided',
      providerConfigured: false,
      reply: guided.reply,
      recommendedLinks: guided.recommendedLinks,
    });
  }

  try {
    const llmRes = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: 350,
        temperature: 0.4,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...history,
          { role: 'user', content: userMessage },
        ],
      }),
    });

    if (!llmRes.ok) {
      const guided = buildGuidedResponse(userMessage);
      return res.status(200).json({
        success: true,
        mode: 'guided',
        providerConfigured: true,
        providerError: `Upstream AI provider returned HTTP ${llmRes.status}. Switched to guided service finder.`,
        reply: guided.reply,
        recommendedLinks: guided.recommendedLinks,
      });
    }

    const llmData = await llmRes.json();
    const reply = llmData?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      const guided = buildGuidedResponse(userMessage);
      return res.status(200).json({
        success: true,
        mode: 'guided',
        providerConfigured: true,
        reply: guided.reply,
        recommendedLinks: guided.recommendedLinks,
      });
    }

    return res.status(200).json({
      success: true,
      mode: 'live_ai',
      providerConfigured: true,
      reply,
      recommendedLinks: [
        { label: 'Calculate Cost', to: '/cost-calculator' },
        { label: 'View Packages', to: '/packages' },
      ],
    });
  } catch (err) {
    const guided = buildGuidedResponse(userMessage);
    return res.status(200).json({
      success: true,
      mode: 'guided',
      providerConfigured: true,
      providerError: err?.message || 'AI connection error',
      reply: guided.reply,
      recommendedLinks: guided.recommendedLinks,
    });
  }
}
