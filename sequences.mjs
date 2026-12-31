import {opening} from './opening.mjs'
export function sequences({ device, phone, btn, projects }) {
 const entry=opening(btn)
  const gallery = `<section id="work" class="reel"><div class="hold">
<div class="galleryhead"><span class="tag">02　/　Selected concepts</span><div><button aria-label="Previous design">←</button><button aria-label="Next design">→</button></div></div>
${projects.map(([name, type, d, slug], i) => `<article class="slide s${i}"><img loading="lazy" alt="" src="/media/${i}.webp"><div class="caption"><div class="tag">0${i + 1} / 03　 ${type}</div><h2>${name}</h2><p>${d}</p>${btn("Try the demo", "/portfolio/" + slug, "ice")}</div></article>`).join("")}
<div class="marks"><i></i><i></i><i></i></div></div></section>`;
  const campaign = `<section class="reel" id="product"><div class="hold">
<div class="tag">04　/　Product campaigns　 •　 Concept</div>
<div class="echo">SONIC</div><div class="headset"><img loading="lazy" src="/media/sonic.webp" alt="Cobalt and silver over-ear headphones"></div>
<div class="freq"></div><div class="prodtext"><div class="tag">E-commerce design</div><h2>Make it<br><em>tangible.</em></h2><p>Show the finish, the fit and the details people want to see before they buy.</p>${btn("Explore online stores", "/ecommerce-development")}</div>
</div></section>`;
  const sculpture = `<section class="reel" id="sculpt"><div class="hold"><div class="mesh"></div><div id="art" role="img" aria-label="A shifting sculpture of metallic loops"></div>
<div class="labtext"><div class="tag">05　/　Interactive graphics</div><h2>Made of<br><em>code.</em></h2><p>Light, depth and movement, drawn in your browser. Pick a finish to change the sculpture.</p>
<div class="metals"><button aria-pressed="true">Cobalt</button><button>Amber</button><button>Pearl</button></div>${btn("Enter creative lab", "/lab", "outline")}</div></div></section>`;
  const closing = `<section id="outro" class="reel"><div class="hold"><div class="lastworld"></div><div class="finish"><div class="tag">CertWinX　 /　 Ahmedabad</div><h2>Let’s build<br><em>yours.</em></h2><div class="row">${btn("Start a project", "/contact", "ice")}${btn("WhatsApp", "https://wa.me/918128931029", "outline")}</div></div></div></section>`;
  return { entry, gallery, campaign, sculpture, closing };
}
