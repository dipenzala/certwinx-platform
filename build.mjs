import { makeLab } from "./live.mjs";
import { sequences } from "./sequences.mjs";
import fs from "node:fs";
import { a as cats, A as services, B as plans } from "./data/cat.mjs";
import { I as industries } from "./data/ind.mjs";
import { S as solutions, P as products } from "./data/sol.mjs";
fs.rmSync("dist", { recursive: true, force: true });
fs.cpSync("public", "dist", { recursive: true });
const routes = new Set(),
  base = "https://www.certwinx.com",
  wa = "https://wa.me/918128931029",
  money = (n) => (n ? "₹" + n.toLocaleString("en-IN") : "Custom quote"),
  btn = (txt, url, cls = "") =>
    `<a class="pill ${cls}" href="${url}">${txt}<span><svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="display:inline-block;vertical-align:middle"><path d="M5 19L19 5M6 5H19V18"/></svg></span></a>`,
  ask = (s) => btn("Enquire now", "/contact?project=" + encodeURIComponent(s));
const projects = [
  [
    "Alpine",
    "Outdoor travel",
    "From summit photography to a trip selector, each detail helps a traveller choose a route.",
    "alpine",
  ],
  [
    "Form Run",
    "E-commerce",
    "A mobile-first shoe store with size selection and a live shopping bag.",
    "form-run",
  ],
  [
    "Casa Sol",
    "Architecture",
    "A quiet project gallery with room for materials, light and floor plans.",
    "casa-sol",
  ],
];
const logo =
  '<a class="brand" href="/"><img src="/certwinx-logo-256.webp" width="54" height="49" alt="">CertWinX</a>';
const header = `<header class="bar"><div class="wrap">${logo}<nav id="nav"><a href="/services">Services</a><a href="/portfolio">Work</a><a href="/packages">Packages</a><a href="/industries">Industries</a><a href="/about">Studio</a><a href="/lab">Lab</a></nav>${btn("Start a project", "/contact", "top")}<button id="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu">☰</button></div></header>`;
const social = `<div class="row"><a href="${wa}">WhatsApp <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="display:inline-block;vertical-align:middle"><path d="M5 19L19 5M6 5H19V18"/></svg></a><a href="https://www.instagram.com/certwinx/">Instagram <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="display:inline-block;vertical-align:middle"><path d="M5 19L19 5M6 5H19V18"/></svg></a><a href="https://www.linkedin.com/company/certwinx/">LinkedIn <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="display:inline-block;vertical-align:middle"><path d="M5 19L19 5M6 5H19V18"/></svg></a></div>`;
const address =
  "7-A Khodiyar Nagar, Near Shivam Gas Agency, Chandlodia, Ahmedabad – 382481, Gujarat, India";
const footer = `<footer class="dark"><div class="wrap"><div class="row between">${logo}${social}</div><div class="cols"><div><a href="mailto:info@certwinx.com">info@certwinx.com</a><br><a href="tel:+918128931029">+91 81289 31029</a><p>${address}</p></div><div><a href="/solutions">Solutions</a><a href="/products">Software</a><a href="/demos">Interactive demos</a><a href="/ai-tools">Planning tools</a></div><div><a href="/blog">Journal</a><a href="/directory">Directory</a><a href="/cost-calculator">Estimate a project</a><a href="/contact">Contact</a></div></div><div class="row between legal">© CertWinX Private Limited <a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a><a href="/refund-policy">Refunds</a><button id="motion">Pause motion</button></div></div></footer>`;
function page(
  path,
  title,
  body,
  desc = "Web development, mobile apps, AI automation and digital marketing from CertWinX Private Limited in Ahmedabad, India.",
  old = false,
) {
  let dir = "dist" + path;
  fs.mkdirSync(dir, { recursive: true });
  routes.add(path);
  fs.writeFileSync(
    dir + "/index.html",
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · CertWinX</title><meta name="description" content="${desc.replaceAll('"', "&quot;")}"><link rel="canonical" href="${base + path}"><meta property="og:image" content="${base}/certwinx-logo.png"><meta name="theme-color" content="#070c18"><link rel="icon" href="/favicon.ico"><link rel="preload" as="font" type="font/woff2" crossorigin href="/media/sans.woff2">${old ? '<link rel="stylesheet" href="/assets/index-rIjERJSG.css"><script type="module" src="/assets/index-CHqWihJi.js"></script>' : ""}<link rel="stylesheet" href="/studio.css"><link rel="stylesheet" href="/lead-popup.css"><script src="/studio.js" defer></script><script src="/lead-popup.js" defer></script>${path === "/" ? '<link rel="stylesheet" href="/cinema.css"><script src="/cinema.js" defer></script>' : ""}</head><body class="${path === "/" ? "cinema" : ""}">${header}<main>${body}</main>${footer}</body></html>`,
  );
}
function device(i = 0) {
  let [name, type, , slug] = projects[i];
  return `<a class="browser b${i}" href="/portfolio/${slug}" aria-label="Open ${name} demo"><div class="chrome"><i></i><i></i><i></i><small>⌑　 ${slug}.studio</small>•••</div><div class="screen"><img src="/media/${i}.webp" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}><div class="mini"><b>${["◭ ALPINE", "FORM®", "Casa Sol"][i]}</b><span>Overview　　 Stories　　 About　　 ☰</span></div><div class="shot">${["Go beyond.", "Stride.", "Casa Sol"][i]}<small>${["Explore trips", "Shop now", "View homes"][i]}　<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="display:inline-block;vertical-align:middle"><path d="M5 19L19 5M6 5H19V18"/></svg></small></div><div class="index">01　 ━━━━━　 03</div></div></a>`;
}
function phone(casa = false) {
  if (casa)
    return `<div class="phone"><div class="case villa"><div>9:41<i></i> ▴ ▰</div><b>Casa Sol <span>☰</span></b><img src="/media/2.webp" loading="lazy" alt="Casa Sol villa"><section>RESIDENCES<strong>Pool house</strong>01 / 03<small>View homes →</small></section></div></div>`;
  return `<a class="phone" href="/portfolio/form-run" aria-label="Open Form Run mobile shop demo"><div class="case"><div>9:41 <i></i> ▴ ▰</div><b>FORM®　 <span>☰</span></b><img src="/media/1.webp" alt="White running shoe with orange laces"><section>RUNNING / 01<strong>Vector One</strong>₹8,900<small>Add to bag　＋</small></section></div></a>`;
}
const canvas = '<canvas class="flow" aria-hidden="true"></canvas>';
const { entry, gallery, campaign, sculpture, closing } = sequences({
  device,
  phone,
  btn,
  projects,
});
const strip =
  '<div class="ticker"><div>' +
  Array(4)
    .fill(
      "<span>Web development <b>✦</b> Mobile apps <b>✦</b> E-commerce <b>✦</b> UI & UX design <b>✦</b> AI automation <b>✦</b> Digital marketing <b>✦</b> </span>",
    )
    .join("") +
  "</div></div>";
const section = (label, title, body, cls = "") =>
  `<section class="block ${cls} ${label === "By industry" ? "industry-view" : label === "Our capabilities" ? "capabilities" : label === "Web packages" ? "price-view" : ""}"><div class="wrap"><div class="label">${label}</div><h2>${title}</h2>${body}</div></section>`;
const work = projects
  .map(
    ([n, t, d, s], i) =>
      `<article class="work rise"><div class="view v${i}">${device(i)}</div><div><div class="label">0${i + 1}　 /　 ${t}</div><h3>${n}</h3><p>${d}</p>${btn("Try the demo", "/portfolio/" + s, "ink")}</div></article>`,
  )
  .join("");
const wall = section("Selected concepts", "Try our designs.", work, "paper");
const story = `<div class="story dark"><div class="pin wrap"><div><div class="label">03　/　From sketch to launch</div><h2>Built in<br><em>layers.</em></h2><div id="steps">${["Map the layout", "Bring in the brand", "Adapt for mobile"].map((t, i) => `<button data-step="${i}">0${i + 1}　 ${t}</button>`).join("")}</div></div><div class="stage"><div class="rig">${device(2)}${phone(true)}</div></div></div></div>`;
const cards = (a) =>
  '<div class="cards">' +
  a
    .map(
      ([n, d, u], i) =>
        `<a class="card rise" href="${u}"><small> ${String(i + 1).padStart(2, "0")} <span><svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="display:inline-block;vertical-align:middle"><path d="M5 19L19 5M6 5H19V18"/></svg></span></small><h3>${n}</h3><p>${d}</p></a>`,
    )
    .join("") +
  "</div>";
const catCards = (c) => cards(c.map((x) => [x.name, x.tagline, x.aliasRoute]));
const serviceCards = (c) =>
  cards(c.map((x) => [x.name, x.summary, "/services/" + x.slug]));
const cta = section(
  "Ahmedabad · India",
  "What are you building?",
  `<div class="row">${btn("Tell us about it", "/contact")}${btn("WhatsApp", wa, "outline")}</div>`,
  "dark end",
);
const pathPlan = (x) => "/packages/" + x.category + "/" + x.slug;
const cost = (x) =>
  money(x.price) + (x.billing === "monthly" ? " / month" : "");
const pricing = (a) =>
  '<div class="cards">' +
  a
    .map(
      (x) =>
        `<article class="card price rise" data-cat="${x.category}"><small>${x.category}</small><h3><a href="${pathPlan(x)}">${x.name} <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="display:inline-block;vertical-align:middle"><path d="M5 19L19 5M6 5H19V18"/></svg></a></h3><strong>${cost(x)}</strong><ul>${x.features.map((t) => "<li>" + t + "</li>").join("")}</ul>${ask(x.name)}</article>`,
    )
    .join("") +
  "</div><p>Starting prices in INR. Applicable GST, ad spend, licences and external services are extra. Final scope and fees are confirmed in writing.</p>";
const preview = section(
  "Web packages",
  "Choose your starting point.",
  pricing(plans.slice(0, 3)) + btn("All packages", "/packages", "ink"),
  "paper",
);
const faq = section(
  "Before we start",
  "Common questions.",
  [
    [
      "Can you redesign my existing website?",
      "Yes. Share your current URL and the parts you want to keep. We map important URLs and integrations before planning the redesign.",
    ],
    [
      "Will the animations work on phones?",
      "We test smaller screens, simplify demanding effects and provide a reduced-motion option.",
    ],
    [
      "Can we start with just a landing page?",
      "Yes. Start with a single offer, one audience and a clear enquiry action. We can add product pages when you need them.",
    ],
    [
      "What do you need for an estimate?",
      "Send your main goal, page count, examples you like and any integrations. Mention your target launch date if you have one.",
    ],
  ]
    .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
    .join(""),
  "paper",
);
const playground = section(
  "Try the design controls",
  "One shop, three styles.",
  `<div class="play"><div><p>Pick an art direction and see how type, colour and composition change the same product page.</p><div class="controls">${["Sport", "Editorial", "Night"].map((v, i) => '<button data-look="' + i + '">' + v + "</button>").join("")}</div></div><div class="product" data-mode="0"><div class="row between"><b>FORM®</b><small>RUNNING　 /　 01</small></div><span>Vector One</span><img src="/media/1.webp" alt="Vector One shoe" loading="lazy"><a href="/portfolio/form-run">Try the shop →</a></div></div>`,
  "paper",
);
const more = section(
  "More to explore",
  "Inside the studio.",
  cards([
    [
      "Software demos",
      "Explore a CRM, billing tools and business apps with sample data.",
      "/demos",
    ],
    [
      "Creative lab",
      "Play with motion, light and interactive graphics.",
      "/lab",
    ],
    [
      "Project estimator",
      "Compare one-time costs and monthly plans.",
      "/cost-calculator",
    ],
  ]),
  "dark",
);
page(
  "/",
  "Web Design, Development & Mobile Apps in Ahmedabad",
  entry +
    strip +
    gallery +
    story +
    section(
      "Our capabilities",
      "Beyond the browser.",
      catCards(cats.slice(0, 6)) +
        btn("Explore all services", "/services", "ink"),
      "paper",
    ) +
    campaign +
    playground +
    sculpture +
    makeLab(cats) +
    more +
    preview +
    section(
      "By industry",
      "Built around your business.",
      cards(
        industries
          .slice(0, 3)
          .map((x) => [x.name, x.summary, "/industries/" + x.slug]),
      ) + btn("View industries", "/industries"),
      "dark",
    ) +
    faq +
    closing,
);
function sub(url, title, intro, body, label = "CertWinX studio", action = "") {
  const family =
    services.find((v) => "/services/" + v.slug === url)?.categoryRoute || url;
  const design = /branding|design|video/.test(family);
  const shop = /commerce|app-development/.test(family);
  const show =
    cats.some((c) => c.aliasRoute === family) ||
    ["/services", "/about", "/industries"].includes(url);
  const art = !show
    ? ""
    : `<div class="stage samples"><div class="rig">${device(shop ? 1 : design ? 2 : 0)}${design ? phone(true) : phone()}</div></div>`;
  page(
    url,
    title,
    `<div class="sub dark">${canvas}<div class="wrap ${show ? "duo" : ""}"><div><div class="label">${label}</div><h1>${title}</h1><p>${intro}</p>${action}</div>${art}</div></div>` +
      body +
      cta,
    intro,
  );
}
const simple = (title, body) => section("Explore", title, body, "paper");
const query =
  '<label>Search<input id="find" type="search" placeholder="Try website, app or SEO"></label><p id="empty" hidden>No matches. Try another search.</p>';
const srv = services.map((x) => [x.name, x.summary, "/services/" + x.slug]);
sub(
  "/services",
  "Our services",
  "Start with a website, connect an app or bring your marketing and software together.",
  simple("Find a service.", query + catCards(cats) + cards(srv)),
);
for (let [i, c] of cats.entries()) {
  let items = services.filter((x) => x.categorySlug === c.slug);
  sub(
    c.aliasRoute,
    c.name,
    c.summary,
    simple("Choose a service.", serviceCards(items)) +
      section(
        "In the studio",
        "See how it works.",
        cards([
          [
            "Interactive showcase",
            projects[i % 3][2],
            "/portfolio/" + projects[i % 3][3],
          ],
          [
            "Explore the lab",
            "Prototype an interaction before committing to a build.",
            "/lab",
          ],
          [
            "Plan your budget",
            "Compare one-time and recurring costs.",
            "/cost-calculator",
          ],
        ]),
        "dark",
      ) +
      faq,
    "Services / " + c.shortName,
    ask(c.name),
  );
  for (let s of items)
    sub(
      "/services/" + s.slug,
      s.name,
      s.summary,
      simple(
        "Plan your project.",
        `<div class="split"><div><h3>${s.timeline}</h3><p>Indicative timeline from scope approval. Share your launch date, available content and any systems we need to connect.</p><ul>${s.deliverables.map((x) => "<li>" + x + "</li>").join("")}</ul></div><div class="panel"><h3>${money(s.startingPrice)}${s.billingSuffix}</h3><p>Starting estimate before applicable GST and external fees. We confirm deliverables and costs before work begins.</p>${ask(s.name)}</div></div>`,
      ) +
        section(
          "Related services",
          c.name,
          serviceCards(items.filter((x) => x !== s).slice(0, 3)) +
            btn("All " + c.shortName, c.aliasRoute),
          "dark",
        ),
      c.name,
    );
}
const hub = (path, title, desc, list, child) => {
  sub(
    "/" + path,
    title,
    desc,
    simple(
      "Explore " + title.toLowerCase(),
      query +
        cards(list.map((x) => [x.name, x.summary, "/" + path + "/" + x.slug])),
    ),
  );
  for (let x of list)
    sub(
      "/" + path + "/" + x.slug,
      x.name,
      x.summary,
      child(x),
      title,
      ask(x.name),
    );
};
hub(
  "industries",
  "Industries",
  "Explore the customer journeys and operational problems we design for.",
  industries,
  (x) =>
    simple(
      "Where we can help.",
      `<div class="split"><ul>${x.challenges.map((v) => "<li>" + v + "</li>").join("")}</ul><div class="panel">${x.solutions.join("<br>")}</div></div>` +
        catCards(cats.filter((c) => x.services.includes(c.slug))),
    ),
);
hub(
  "solutions",
  "Solutions",
  "Combine design, development and automation around a single business goal.",
  solutions,
  (x) =>
    simple(
      "Suggested services.",
      serviceCards(services.filter((s) => x.services.includes(s.slug))) +
        btn("Explore services", "/services"),
    ),
);
hub(
  "products",
  "Business software",
  "Explore custom software options and try sample workflows before discussing a build.",
  products,
  (x) => simple("Explore the workflow.", btn("Try software demos", "/demos")),
);
page(
  "/portfolio",
  "Interactive web design concepts",
  wall.replace("<h2>Try our designs.</h2>", "<h1>Try our designs.</h1>") + cta,
);
projects.forEach(([name, t, d, slug], i) =>
  page(
    "/portfolio/" + slug,
    name,
    `<div class="concept"><img src="/media/${i}.webp" alt=""><div class="label">Concept / ${t}</div><h1>${name}</h1><p>${d}</p></div>` +
      simple(
        ["Choose a trek", "Vector One", "Explore the villa"][i],
        `<div class="split" data-demo="${i}"><div><div class="controls">${[
          ["Ridge walk", "Base camp", "Summit"],
          ["UK 6", "UK 7", "UK 8", "UK 9"],
          ["Courtyard", "Living room", "Terrace"],
        ][i]
          .map((x, j) => `<button data-choice="${j}">${x}</button>`)
          .join(
            "",
          )}</div><p id="result"></p>${i === 1 ? '<button class="pill" id="bag">Add to bag ＋</button> <button id="clear">Reset</button>' : ""}</div><div class="panel"><h3>Studio concept</h3><p>Interactive sample only. No bookings or payments.</p>${ask(name + " inspired " + t + " project")}</div></div>`,
      ) +
      wall +
      cta,
  ),
);
const filters = [...new Set(plans.map((x) => x.category))];
const planPage = (k = "all") =>
  sub(
    "/packages" + (k === "all" ? "" : "/" + k),
    k === "all" ? "Packages" : k[0].toUpperCase() + k.slice(1) + " packages",
    "Compare scope and starting prices, then build an estimate for your project.",
    simple(
      "Explore plans.",
      `<div class="controls">${["all", ...filters].map((v) => `<a class="${k === v ? "active" : ""}" href="/packages${v === "all" ? "" : "/" + v}">${v}</a>`).join("")}</div>` +
        pricing(plans.filter((x) => x.category === k || k === "all")),
    ),
    "Pricing",
    '<div class="row">' +
      btn("Build an estimate", "/cost-calculator") +
      btn("Compare", "/compare", "outline") +
      "</div>",
  );
planPage();
filters.forEach(planPage);
plans.forEach((x) =>
  sub(
    pathPlan(x),
    x.name,
    cost(x) + " · " + x.features.join(" · "),
    simple(
      "Compare similar packages.",
      pricing(plans.filter((a) => a.category === x.category)),
    ),
    x.category,
    ask(x.name),
  ),
);
const estimate = simple(
  "Choose your scope.",
  `<div class="split"><div><label>Service category<select id="group">${filters.map((k) => "<option>" + k + "</option>").join("")}</select></label><label>Package<select id="plan"></select></label><ul id="features"></ul><button id="add" class="pill">Add to estimate ＋</button></div><div class="panel estimate"><h3>Your estimate</h3><div id="items"></div><p id="total" aria-live="polite"></p><a class="pill ink" id="send" href="/contact">Request a quote →</a></div></div><p>Indicative totals exclude GST and third-party charges. Choose one plan per category. Shared deliverables across bundles will be reviewed before quoting.</p><script type="application/json" id="plans">${JSON.stringify(plans)}</script>`,
);
for (let url of [
  "cost-calculator",
  "project-estimator",
  "build-your-package",
  "project-studio",
])
  sub(
    "/" + url,
    "Project estimator",
    "Select plans to see what you’ll pay once and what recurs monthly.",
    estimate,
  );
const contact = simple(
  "Tell us about it.",
  `<div class="split"><form id="enquiry" action="/api/contact" method="post"><label>Name<input autocomplete="name" name="name" maxlength="100" required></label><label>Email<input autocomplete="email" name="email" type="email" maxlength="200" required></label><label>Phone (optional)<input autocomplete="tel" name="phone" type="tel" maxlength="22"></label><label>Company (optional)<input name="company" maxlength="100"></label><label>Service or package<input name="service" maxlength="750" placeholder="Website development"></label><label>Project brief<textarea name="message" maxlength="3000" rows="5" placeholder="Your goals, budget and preferred launch date" required></textarea></label><input type="hidden" name="source"><input type="text" name="website" tabindex="-1" autocomplete="off" hidden style="display:none"><button class="pill" type="submit">Send enquiry ↗︎</button><p role="status"></p></form><div class="panel"><h3>Contact directly</h3><p><a href="mailto:info@certwinx.com">info@certwinx.com</a><br><a href="tel:+918128931029">+91 81289 31029</a></p><p>${address}</p>${social}</div></div>`,
);
page(
  "/contact",
  "Project enquiry",
  contact.replace("<h2>Tell us about it.</h2>", "<h1>Tell us about it.</h1>"),
);
const about = section(
  "Our process",
  "From brief to launch.",
  cards([
    [
      "Discover",
      "Define the audience, business goal and one action visitors should take.",
      "/services",
    ],
    [
      "Prototype",
      "Review responsive layouts and try key interactions before development.",
      "/portfolio",
    ],
    [
      "Build & launch",
      "Test forms, device layouts and performance, then prepare the handover.",
      "/maintenance-support",
    ],
  ]),
  "paper",
);
sub(
  "/about",
  "CertWinX Private Limited",
  "An Ahmedabad design and development studio building websites, mobile experiences and business software.",
  about + more + faq,
);
sub(
  "/directory",
  "Directory",
  "Find a service, industry, demo or resource.",
  simple(
    "Find a page.",
    query +
      cards([
        ...[
          "services",
          "solutions",
          "industries",
          "products",
          "portfolio",
          "lab",
          "demos",
          "ai-tools",
          "blog",
          "packages",
          "contact",
        ].map((s) => [s.toUpperCase(), "", "/" + s]),
        ...srv,
      ]),
  ),
);
// Preserve the uploaded React tools without its blocking intro or competing global navigation.
let asset = "dist/assets/index-CHqWihJi.js";
let bundle = fs.readFileSync(asset, "utf8");
if (!bundle.includes("function Em(){"))
  throw Error("Recheck legacy tool mount");
fs.writeFileSync(
  asset,
  bundle.replace(
    /function Em\(\).*?function Am\(\)/s,
    "function Em(){return c.jsx(S.Suspense,{fallback:c.jsx(km,{}),children:c.jsx(Sm,{})})}function Am()",
  ),
);
const original = [
  ...fs
    .readFileSync("data/old.xml", "utf8")
    .matchAll(/<loc>https:\/\/www.certwinx.com([^<]*)</g),
].map((x) => x[1]);
for (let path of [
  ...original,
  "/creative-lab",
  "/cookie-policy",
  "/disclaimer",
]) {
  if (routes.has(path)) continue;
  const title = path
    .split("/")
    .pop()
    .replaceAll("-", " ")
    .replace(/\b\w/g, (x) => x.toUpperCase());
  if (
    /^\/(contact|consultation|request-proposal|book-consultation|quotation|project-brief|support)$/.test(
      path,
    )
  )
    page(path, title, contact);
  else if (path === "/privacy-policy")
    page(
      path,
      title,
      simple(
        "Privacy policy",
        "<p>Your submitted name, email, optional phone, company and brief are sent to our business inbox to respond to your enquiry. Our website does not store enquiries in a lead database. Hosting and mail providers process technical and delivery data. Session storage remembers animation preferences. External social platforms apply their own policies. For access, correction or deletion requests contact info@certwinx.com.</p>",
      ),
    );
  else if (path === "/compare" || path === "/compare-packages")
    sub(
      path,
      "Compare packages",
      "Select two packages to compare pricing and deliverables.",
      simple(
        "Side by side",
        `<div class="split">${[0, 1].map((i) => `<div><label>Plan ${i + 1}<select class="compare">${plans.map((p, j) => `<option ${i === j ? "selected" : ""}>${p.name}</option>`).join("")}</select></label><div class="panel"></div></div>`).join("")}</div><template id="options">${pricing(plans)}</template>`,
      ),
    );
  else page(path, title, '<div id="root"></div>', undefined, true);
}
for (let [from, to] of Object.entries({
  "/automation": "/business-automation",
  "/cloud-services": "/cloud-infrastructure",
  "/ai-solutions": "/artificial-intelligence",
  "/tools": "/ai-tools",
  ...Object.fromEntries(
    original
      .filter((p) => p.startsWith("/lab/"))
      .map((p) => [p.replace("/lab/", "/creative-lab/"), p]),
  ),
})) {
  fs.mkdirSync("dist" + from, { recursive: true });
  fs.writeFileSync(
    "dist" + from + "/index.html",
    '<meta http-equiv="refresh" content="0;url=' + to + '">',
  );
}
fs.writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    [...routes].map((p) => "<url><loc>" + base + p + "</loc></url>").join("") +
    "</urlset>",
);
fs.writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml",
);
fs.writeFileSync(
  "dist/404.html",
  fs
    .readFileSync("dist/contact/index.html", "utf8")
    .replace(
      /<main>.*?<\/main>/s,
      '<main class="block wrap"><h1>Page not found</h1><p><a href="/">Return home →</a></p></main>',
    )
    .replace("Project enquiry", "Page not found"),
);
console.log(routes.size, "pages");
