// ============================================================================
// CERTWINX POPUP ENQUIRY FORM
// - Preserves origin/main multi-trigger behavior:
//     1) Global window.openLeadPopup(service)
//     2) Custom event 'open-lead-popup'
//     3) Delegated clicks on [data-open-enquiry], [href="#enquiry"], [href="#lead-popup"]
//     4) Floating "Quick Enquiry" pill (always accessible)
//     5) Polite auto-open once after 6s (skipped on /contact or if dismissed/submitted in session)
//     6) Desktop exit-intent trigger
// - Dispatches straight to POST /api/contact (SMTP -> info@certwinx.com)
// - Zero database, zero localStorage lead storage, honest error reporting
// ============================================================================

(function () {
  if (document.getElementById("cwx-modal-overlay")) return;

  const SERVICES = [
    "Website Development",
    "3D Animated / Interactive Website",
    "E-commerce Store Development",
    "Mobile Application Development (Android / iOS)",
    "Custom Software (CRM / ERP / HRMS / Billing)",
    "AI Chatbot & Business Automation",
    "Digital Marketing & Paid Ads",
    "SEO & Growth Strategy",
    "Branding, Graphic Design & Video",
    "General Project Consultation",
  ];

  const fab = document.createElement("button");
  fab.id = "cwx-fab";
  fab.type = "button";
  fab.setAttribute("aria-label", "Open quick enquiry form");
  fab.innerHTML =
    '<span class="cwx-fab-ring" aria-hidden="true"></span>' +
    '<span class="cwx-fab-inner">' +
    '<svg class="cwx-fab-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>' +
    '<span>Quick Enquiry</span>' +
    '<span class="cwx-fab-arrow" aria-hidden="true">↗</span>' +
    '</span>';

  const overlay = document.createElement("div");
  overlay.id = "cwx-modal-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "cwx-modal-title");
  overlay.innerHTML = `
    <div id="cwx-modal">
      <div class="cwx-modal-rim" aria-hidden="true"></div>
      <button type="button" class="cwx-close" aria-label="Close enquiry popup">&times;</button>
      <aside class="cwx-aside">
        <div class="cwx-aside-top">
          <div class="cwx-brand">
            <img src="/certwinx-logo-256.webp" alt="CertWinX" width="42" height="38">
            <div class="cwx-brand-text" aria-hidden="true">
              <b>CertWin<em>X</em></b>
              <small>Digital Studio</small>
            </div>
          </div>
          <span class="cwx-badge"><i aria-hidden="true"></i>Direct Studio Desk</span>
          <h3 id="cwx-modal-title">Let&rsquo;s build something <em>remarkable.</em></h3>
          <p>Share your project goal and our team will reach out directly via email or WhatsApp.</p>
          <ul class="cwx-points">
            <li><span class="cwx-pt-ico" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg></span><span>Websites, 3D Experiences &amp; E-commerce</span></li>
            <li><span class="cwx-pt-ico" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg></span><span>Android, iOS &amp; Custom Software</span></li>
            <li><span class="cwx-pt-ico" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg></span><span>AI Automation &amp; Digital Growth</span></li>
          </ul>
        </div>
        <div class="cwx-direct">
          <a href="tel:+918128931029">+91 81289 31029</a>
          <a href="mailto:info@certwinx.com">info@certwinx.com</a>
        </div>
      </aside>
      <div class="cwx-body">
        <h4>Request a Callback or Quote</h4>
        <p class="cwx-sub">No spam. Delivered straight to info@certwinx.com.</p>
        <form id="cwx-popup-form" novalidate>
          <input class="cwx-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
          <div class="cwx-field">
            <label for="cwx-name">Full Name *</label>
            <input id="cwx-name" name="name" type="text" required placeholder="Your name">
          </div>
          <div class="cwx-grid two">
            <div class="cwx-field">
              <label for="cwx-phone">Phone / WhatsApp *</label>
              <input id="cwx-phone" name="phone" type="tel" placeholder="+91 98XXXXXXXX">
            </div>
            <div class="cwx-field">
              <label for="cwx-email">Email Address</label>
              <input id="cwx-email" name="email" type="email" placeholder="you@company.com">
            </div>
          </div>
          <div class="cwx-field">
            <label for="cwx-company">Company / Brand (Optional)</label>
            <input id="cwx-company" name="company" type="text" placeholder="Company name">
          </div>
          <div class="cwx-field">
            <label for="cwx-service">Service Needed</label>
            <select id="cwx-service" name="service">
              ${SERVICES.map((s) => `<option value="${s}">${s}</option>`).join("")}
            </select>
          </div>
          <div class="cwx-field">
            <label for="cwx-msg">Project Details (Optional)</label>
            <textarea id="cwx-msg" name="message" rows="2" placeholder="Timeline, goals, or questions..."></textarea>
          </div>
          <button type="submit" class="cwx-submit">Send Enquiry <span>↗</span></button>
          <div class="cwx-status" role="status" aria-live="polite"></div>
          <div class="cwx-alt">
            <a class="cwx-wa" href="https://wa.me/918128931029?text=Hello%20CertWinX%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer">Chat on WhatsApp &rarr;</a>
          </div>
        </form>
      </div>
    </div>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(overlay);

  const form = overlay.querySelector("#cwx-popup-form");
  const status = overlay.querySelector(".cwx-status");
  const submitBtn = overlay.querySelector(".cwx-submit");
  const closeBtn = overlay.querySelector(".cwx-close");
  const serviceSel = overlay.querySelector("#cwx-service");

  const openPopup = (prefillService) => {
    if (prefillService && typeof prefillService === "string") {
      const match = SERVICES.find((s) =>
        s.toLowerCase().includes(prefillService.toLowerCase()),
      );
      if (match) serviceSel.value = match;
      else {
        const opt = document.createElement("option");
        opt.value = prefillService;
        opt.textContent = prefillService;
        serviceSel.appendChild(opt);
        serviceSel.value = prefillService;
      }
    }
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    status.textContent = "";
    status.className = "cwx-status";
  };

  const closePopup = () => {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    try {
      sessionStorage.setItem("certwinx_popup_dismissed_at", String(Date.now()));
    } catch {}
  };

  window.openLeadPopup = openPopup;
  fab.addEventListener("click", () => openPopup());
  closeBtn.addEventListener("click", closePopup);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closePopup();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) closePopup();
  });
  window.addEventListener("open-lead-popup", (e) => {
    openPopup(e.detail && e.detail.service);
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest(
      '[data-open-enquiry], [href="#enquiry"], [href="#lead-popup"], [data-enquiry-trigger]',
    );
    if (t) {
      e.preventDefault();
      openPopup(
        t.getAttribute("data-service") ||
          t.getAttribute("data-category") ||
          t.getAttribute("data-topic") ||
          "",
      );
    }
  });

  // Polite auto-timer (6s) + desktop exit-intent — skip on /contact
  const isContactPage = location.pathname.startsWith("/contact");
  if (!isContactPage) {
    let blocked = false;
    try {
      if (sessionStorage.getItem("certwinx_lead_submitted") === "1") blocked = true;
      const last = sessionStorage.getItem("certwinx_popup_dismissed_at");
      if (last && Date.now() - Number(last) < 5 * 60 * 1000) blocked = true;
    } catch {}

    if (!blocked) {
      setTimeout(() => {
        if (!overlay.classList.contains("open")) {
          let stillBlocked = false;
          try {
            stillBlocked =
              sessionStorage.getItem("certwinx_lead_submitted") === "1" ||
              Boolean(sessionStorage.getItem("certwinx_popup_dismissed_at"));
          } catch {}
          if (!stillBlocked) openPopup();
        }
      }, 6000);
    }

    document.addEventListener("mouseleave", (e) => {
      if (e.clientY > 15 || overlay.classList.contains("open")) return;
      try {
        if (
          sessionStorage.getItem("certwinx_lead_submitted") === "1" ||
          sessionStorage.getItem("certwinx_popup_dismissed_at")
        )
          return;
      } catch {}
      openPopup();
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const name = String(data.name || "").trim();
    const phone = String(data.phone || "").trim();
    const email = String(data.email || "").trim();
    if (!name) {
      status.className = "cwx-status err";
      status.textContent = "Please enter your name.";
      return;
    }
    if (!phone && !email) {
      status.className = "cwx-status err";
      status.textContent = "Please enter either a phone number or email address.";
      return;
    }
    if (email && !/^[-a-z0-9_.+]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) {
      status.className = "cwx-status err";
      status.textContent = "Please enter a valid email address.";
      return;
    }

    submitBtn.disabled = true;
    status.className = "cwx-status";
    status.textContent = "Sending enquiry to CertWinX...";

    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          company: String(data.company || "").trim(),
          service: String(data.service || "Project Enquiry").trim(),
          message:
            String(data.message || "").trim() ||
            "Quick callback requested via CertWinX popup enquiry form.",
          source: "Popup Form (" + location.pathname + ")",
          website: data.website || "",
        }),
      });
      const json = await r.json().catch(() => ({}));
      if (!r.ok || !json.success) {
        throw new Error(json.error || "Could not send enquiry.");
      }
      status.className = "cwx-status ok";
      status.textContent =
        "Thank you! Your enquiry has been sent to info@certwinx.com.";
      try {
        sessionStorage.setItem("certwinx_lead_submitted", "1");
      } catch {}
      form.reset();
    } catch (err) {
      status.className = "cwx-status err";
      status.textContent =
        "Sending could not be confirmed (" +
        (err && err.message ? err.message : "mail unavailable") +
        "). Please tap WhatsApp below or write to info@certwinx.com.";
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
