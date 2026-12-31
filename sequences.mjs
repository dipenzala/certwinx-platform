import {opening} from './opening.mjs'
export function sequences({ device, phone, btn, projects }) {
 const entry=opening(btn)
  const conceptMeta = [
    {
      ghost: "ALPINE",
      theme: "alpine",
      accentLabel: "Glacier Blue · 3D Route Concept",
      badgeTop: "INTERACTIVE CONCEPT",
      specs: [
        ["Trail Selector", "Easy · Moderate · Summit"],
        ["Visual Depth", "Parallax Ridges & Fog"],
        ["Viewport", "Desktop & Mobile"],
      ],
      widget: `<div class="cx-float cx-float-top" aria-hidden="true">
        <div class="cx-chip-head"><i></i>ELEVATION PROFILE</div>
        <div class="cx-chip-val">Route 01 <small>— 03</small></div>
        <svg class="cx-route-svg" viewBox="0 0 180 46" fill="none">
          <path class="cx-route-bg" d="M6 40 L38 26 L68 32 L106 11 L138 20 L174 6" stroke="rgba(165,220,255,0.22)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path class="cx-route-line" d="M6 40 L38 26 L68 32 L106 11 L138 20 L174 6" stroke="url(#cxAlp)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle class="cx-route-dot" cx="106" cy="11" r="4" fill="#fff"/>
          <defs><linearGradient id="cxAlp" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#38bdf8"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient></defs>
        </svg>
      </div>
      <div class="cx-float cx-float-bot" aria-hidden="true">
        <span class="cx-dot-live"></span><span>Interactive Trip Selector · Demo</span>
      </div>`,
    },
    {
      ghost: "FORM®",
      theme: "formrun",
      accentLabel: "Hyper Orange · 3D Store Concept",
      badgeTop: "E-COMMERCE CONCEPT",
      specs: [
        ["Model", "Vector One Runner"],
        ["Cart Flow", "Live Bag & Size Picker"],
        ["Sample Price", "₹8,900 (Demo)"],
      ],
      widget: `<div class="cx-float cx-float-top cx-float-interactive">
        <div class="cx-chip-head"><i></i>DROP · VECTOR ONE</div>
        <div class="cx-chip-val">₹8,900 <small>Demo</small></div>
        <div class="cx-sizes" role="group" aria-label="Select sample shoe size"><button type="button" aria-pressed="false">UK 7</button><button type="button" class="on" aria-pressed="true">UK 8</button><button type="button" aria-pressed="false">UK 9</button><button type="button" aria-pressed="false">UK 10</button></div>
      </div>
      <div class="cx-float cx-float-bot" aria-hidden="true">
        <span class="cx-dot-live"></span><span>Mobile-First Shopping Bag · Demo</span>
      </div>`,
    },
    {
      ghost: "CASA",
      theme: "casasol",
      accentLabel: "Warm Gold · Spatial Architecture",
      badgeTop: "ARCHITECTURE CONCEPT",
      specs: [
        ["Materials", "Travertine · Teak · Glass"],
        ["Presentation", "Light & Floor-Plan Gallery"],
        ["Mood", "Quiet Editorial Motion"],
      ],
      widget: `<div class="cx-float cx-float-top" aria-hidden="true">
        <div class="cx-chip-head"><i></i>MATERIAL PALETTE</div>
        <div class="cx-chip-val">Courtyard <small>03 / 03</small></div>
        <div class="cx-swatches"><i style="background:#d9b88c"></i><i style="background:#8a5229"></i><i style="background:#1c7c88"></i><i style="background:#1e2428"></i></div>
      </div>
      <div class="cx-float cx-float-bot" aria-hidden="true">
        <span class="cx-dot-live"></span><span>Floor Plans &amp; Light Study · Demo</span>
      </div>`,
    },
  ];
  const splitChars = (word) =>
    [...word]
      .map(
        (ch, idx) =>
          `<span class="cx-ch" style="--ci:${idx}">${ch === " " ? "&nbsp;" : ch}</span>`,
      )
      .join("");
  const gallery = `<section id="work" class="reel cx-work" data-active-theme="alpine"><div class="hold cx-hold">
<canvas class="cx-gl" id="cxGl" aria-hidden="true"></canvas>
<div class="cx-vignette" aria-hidden="true"></div>
<div class="cx-aurora" aria-hidden="true"></div>
<div class="cx-grid-floor" aria-hidden="true"></div>
<div class="galleryhead cx-head">
  <span class="tag cx-tag"><i class="cx-tag-pulse"></i>02　/　Selected concepts</span>
  <div class="cx-jump" role="tablist" aria-label="Select concept">
    ${projects.map(([name], i) => `<button type="button" class="cx-jump-btn${i === 0 ? " is-on" : ""}" role="tab" aria-selected="${i === 0}" data-cx-jump="${i}"><span>0${i + 1}</span><b>${name}</b></button>`).join("")}
  </div>
  <div class="cx-arrows">
    <button type="button" class="cx-nav-btn" data-cx-dir="-1" aria-label="Previous design"><span>←</span></button>
    <button type="button" class="cx-nav-btn" data-cx-dir="1" aria-label="Next design"><span>→</span></button>
  </div>
</div>
<div class="cx-stage" id="cxStage">
${projects
  .map(([name, type, d, slug], i) => {
    const m = conceptMeta[i];
    return `<article class="slide s${i} cx-slide cx-theme-${m.theme}${i === 0 ? " is-active" : ""}" data-cx-index="${i}" data-theme="${m.theme}">
  <div class="cx-ghost" aria-hidden="true">${m.ghost}</div>
  <div class="cx-layout">
    <div class="caption cx-copy">
      <div class="cx-eyebrow"><span>0${i + 1} / 03</span><i class="cx-sep"></i><b>${type}</b><span class="cx-chip-pill">${m.badgeTop}</span></div>
      <h2 aria-label="${name}"><span class="cx-title-3d" aria-hidden="true">${splitChars(name)}</span></h2>
      <p>${d}</p>
      <dl class="cx-specs">
        ${m.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
      </dl>
      <div class="cx-actions">
        ${btn("Try the demo", "/portfolio/" + slug, "ice cx-cta")}
        <a class="cx-sub-link" href="/contact?project=${encodeURIComponent(name + " — 3D Concept")}">Request similar <span>↗</span></a>
      </div>
    </div>
    <div class="cx-portal-wrap">
      <div class="cx-gyro cx-gyro-1" aria-hidden="true"></div>
      <div class="cx-gyro cx-gyro-2" aria-hidden="true"></div>
      <div class="cx-gyro cx-gyro-3" aria-hidden="true"></div>
      <div class="cx-orb-halo" aria-hidden="true"></div>
      <div class="cx-monolith">
        <div class="cx-edge-glow" aria-hidden="true"></div>
        <div class="cx-media-frame">
          <img loading="${i === 0 ? "eager" : "lazy"}" alt="${name} — ${type} concept preview" src="/media/${i}.webp">
          <div class="cx-sheen" aria-hidden="true"></div>
          <div class="cx-hud-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <div class="cx-media-bar" aria-hidden="true">
            <span><i></i><i></i><i></i></span>
            <small>${slug}.certwinx.demo</small>
            <b>3D</b>
          </div>
          <div class="cx-accent-tag" aria-hidden="true">${m.accentLabel}</div>
        </div>
        ${m.widget}
      </div>
    </div>
  </div>
</article>`;
  })
  .join("")}
</div>
<div class="marks cx-marks" aria-hidden="true">
  ${projects.map((_, i) => `<i class="${i === 0 ? "seen" : ""}"><b></b></i>`).join("")}
  <span class="cx-drag-hint">SCROLL · DRAG · MOVE</span>
</div>
</div></section>`;
  const campaign = `<section class="reel" id="product"><div class="hold">
<div class="tag">04　/　Product campaigns　 •　 Concept</div>
<div class="echo">SONIC</div><div class="headset"><img loading="lazy" src="/media/sonic.webp" alt="Cobalt and silver over-ear headphones"></div>
<div class="freq"></div><div class="prodtext"><div class="tag">E-commerce design</div><h2>Make it<br><em>tangible.</em></h2><p>Show the finish, the fit and the details people want to see before they buy.</p>${btn("Explore online stores", "/ecommerce-development")}</div>
</div></section>`;
  const sculpture = `<section class="reel hv-sculpt" id="sculpt" data-hv-metal="0"><div class="hold">
<div class="hv-sculpt-glow" aria-hidden="true"></div>
<div class="hv-sculpt-floor" aria-hidden="true"></div>
<div class="mesh"></div>
<div class="hv-pedestal" aria-hidden="true"><i class="hv-ped-1"></i><i class="hv-ped-2"></i><i class="hv-ped-3"></i></div>
<div id="art" role="img" aria-label="A shifting sculpture of metallic loops"></div>
<div class="labtext hv-labtext">
  <div class="hv-live-chip" aria-hidden="true"><i></i>WEBGL SHADER · LIVE GPU MESH</div>
  <div class="tag">05　/　Interactive graphics</div>
  <h2>Made of<br><em>code.</em></h2>
  <p>Light, depth and movement, drawn in your browser. Pick a metallic finish to transform the real-time shader sculpture.</p>
  <div class="metals hv-metals">
    <button type="button" aria-pressed="true" data-metal="0"><i style="background:linear-gradient(135deg,#93c5fd,#255fff)"></i>Cobalt</button>
    <button type="button" aria-pressed="false" data-metal="1"><i style="background:linear-gradient(135deg,#fde047,#ff6412)"></i>Amber</button>
    <button type="button" aria-pressed="false" data-metal="2"><i style="background:linear-gradient(135deg,#ffffff,#94a3b8)"></i>Pearl</button>
  </div>
  ${btn("Enter creative lab", "/lab", "ice hv-lab-cta")}
</div></div></section>`;
  const closing = `<section id="outro" class="reel hv-outro"><div class="hold"><div class="lastworld"></div>
<div class="hv-outro-orbits" aria-hidden="true"><i class="hv-oo-1"></i><i class="hv-oo-2"></i></div>
<div class="finish hv-finish"><div class="tag hv-outro-tag"><i></i>CertWinX　 /　 Ahmedabad</div><h2>Let’s build<br><em>yours.</em></h2><div class="row">${btn("Start a project", "/contact", "ice hv-outro-primary")}${btn("WhatsApp", "https://wa.me/918128931029", "outline hv-outro-wa")}</div></div></div></section>`;
  return { entry, gallery, campaign, sculpture, closing };
}
