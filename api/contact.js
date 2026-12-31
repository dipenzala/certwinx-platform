import nodemailer from "nodemailer";

const requests = new Map();
const esc = (s) =>
  String(s || "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]),
  );

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const fail = (code, error) =>
    res.status(code).json({ success: false, error });
  if (req.method !== "POST") return fail(405, "Use POST");

  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.headers["x-real-ip"] ||
    req.socket?.remoteAddress ||
    "unknown";
  const now = Date.now();
  for (const [k, r] of requests) if (r.until < now) requests.delete(k);
  const r = requests.get(ip) || { n: 0, until: now + 60000 };
  requests.set(ip, r);
  if (++r.n > 10) return fail(429, "Please retry later");
  if (!req.headers["content-type"]?.includes("application/json"))
    return fail(415, "Expected JSON");

  let b;
  try {
    b = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return fail(400, "Invalid JSON");
  }
  if (!b || b.website || JSON.stringify(b).length > 8000)
    return fail(400, "Invalid details");

  const field = (k, len) =>
    typeof b[k] === "string" ? b[k].trim().slice(0, len) : "";

  const name = field("name", 120);
  const phone =
    field("phone", 28) || field("mobile", 28) || field("contact", 28);
  const email = field("email", 200);
  const company = field("company", 140) || field("businessName", 140);
  const city = field("city", 120) || field("state", 120);
  const service =
    field("service", 750) || field("subject", 750) || "Project enquiry";
  const message =
    field("message", 3000) ||
    field("requirement", 3000) ||
    "Enquiry submitted via CertWinX website.";
  const source = field("source", 240) || "CertWinX Official Website";

  // Flexible Indian lead validation (same as origin/main): requires phone OR email
  if (!name) return fail(400, "Please enter your name");
  if (!phone && !email)
    return fail(400, "Please provide either a phone number or email address");
  if (email && !/^[-a-z0-9_.+]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email))
    return fail(400, "Check name, email and project brief");
  if (/[\r\n]/.test(name + service)) return fail(400, "Invalid characters");

  const {
    SMTP_USER: user,
    SMTP_PASS: pass,
    SMTP_HOST: host = "smtp-relay.brevo.com",
    SMTP_PORT = "587",
    MAIL_FROM: from = user,
    MAIL_TO: to = "info@certwinx.com",
  } = process.env;
  if (!user || !pass) return fail(503, "Mail is unavailable");

  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "medium",
  });

  const textBody = [
    "NEW CERTWINX ENQUIRY",
    "====================",
    "Name: " + name,
    "Phone: " + (phone || "Not provided"),
    "Email: " + (email || "Not provided"),
    company ? "Company: " + company : "",
    city ? "City / State: " + city : "",
    "Service: " + service,
    "Source: " + source,
    "Submitted: " + timestamp,
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const htmlBody = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;max-width:620px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
      <div style="background:linear-gradient(135deg,#0b132b 0%,#060d24 100%);padding:26px 24px;border-bottom:3px solid #1c83f3;">
        <h1 style="color:#fff;margin:0;font-size:20px;">New CertWinX Enquiry</h1>
        <p style="color:#94a3b8;margin:4px 0 0;font-size:12px;">${esc(timestamp)}</p>
      </div>
      <div style="padding:22px 24px;background:#f8fafc;font-size:14px;color:#0f172a;">
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Phone:</strong> ${phone ? `<a href="tel:${esc(phone)}" style="color:#1c83f3;">${esc(phone)}</a>` : "Not provided"}</p>
        <p><strong>Email:</strong> ${email ? `<a href="mailto:${esc(email)}" style="color:#1c83f3;">${esc(email)}</a>` : "Not provided"}</p>
        ${company ? `<p><strong>Company:</strong> ${esc(company)}</p>` : ""}
        ${city ? `<p><strong>City / State:</strong> ${esc(city)}</p>` : ""}
        <p><strong>Service:</strong> <span style="color:#1c83f3;font-weight:700;">${esc(service)}</span></p>
        <div style="margin-top:14px;background:#fff;padding:14px;border-radius:10px;border:1px solid #e2e8f0;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;color:#475569;text-transform:uppercase;">Message / Requirements</p>
          <p style="margin:0;white-space:pre-wrap;line-height:1.55;">${esc(message)}</p>
        </div>
        <p style="margin:14px 0 0;font-size:11px;color:#64748b;">Source: ${esc(source)} &middot; Delivered to: ${esc(to)}</p>
      </div>
    </div>
  `;

  try {
    const port = Number(SMTP_PORT);
    const smtp = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user, pass },
      connectionTimeout: 6000,
      greetingTimeout: 6000,
      socketTimeout: 10000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    const sent = await smtp.sendMail({
      from: `"CertWinX Enquiry" <${from}>`,
      to,
      replyTo: email || from,
      subject: "CertWinX — " + service.slice(0, 110),
      text: textBody,
      html: htmlBody,
    });
    if (!sent.accepted?.length || sent.rejected?.length)
      return fail(502, "Mail was not accepted");
    return res.status(200).json({
      success: true,
      message: "Enquiry received successfully. Our team will contact you shortly.",
    });
  } catch {
    return fail(502, "Mail unavailable");
  }
}
