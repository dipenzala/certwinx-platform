export function opening(btn) {
  const keyboard = [
    "1234567890−=←",
    "QWERTYUIOP[]",
    "ASDFGHJKL↵",
    "⇧ZXCVBNM⇧",
    "alt_01",
  ]
    .map(
      (row, i) =>
        "<div>" +
        [...row]
          .map(
            (l) =>
              '<i class="' + (l === "_" ? "space" : "") + '">' + l + "</i>",
          )
          .join("") +
        "</div>",
    )
    .join("");
  const skins = [
    ["AERO / GT", "Adrenaline.", "car", "Discover GT"],
    ["◭ ALPINE", "Go further.", "0", "Book a trek"],
    ["Casa Sol", "Retreat.", "2", "View villa"],
  ];
  const visual = skins
    .map(
      ([logo, title, pic, cta], i) =>
        `<div class="skin skin${i}" data-skin="${i}"><img src="/media/${pic}.webp" alt=""><div class="snav"><b>${logo}</b><span>Overview　　 Design　　 Contact　　☰</span></div><strong>${title}</strong><div class="sfoot"><small>${cta}　→</small> <span>01　 ━━━━━　 03</span></div></div>`,
    )
    .join("");
  return `<div class="track"><i></i></div>
<section id="portal" class="reel"><div class="hold">
<div class="silk"><img src="/media/silk.webp" alt="" fetchpriority="high"></div><canvas id="dust"></canvas>
<div class="gridplane"></div>
<div class="bill"><div class="studio-label"><i></i> Web design & development studio</div>
<h1>We build <br>websites<br><em>that move.</em></h1>
<p>Custom websites, apps and online stores. Designed and built in Ahmedabad, India.</p>
<div class="row">${btn("Explore work", "#work", "ice")}<a class="line" href="/cost-calculator">Get an estimate →</a></div></div>
<div class="machine"><div class="laptop">
<div class="lid"><div class="glassbase"></div><div class="siteface">${visual}</div>
<div class="pane codepane"><div>01 / STRUCTURE</div><pre>&lt;main&gt;
   &lt;nav /&gt;
   &lt;hero media={cover}&gt;
      &lt;headline /&gt;
      &lt;action /&gt;
   &lt;/hero&gt;
&lt;/main&gt;</pre></div>
<div class="pane gridpane"><div>02 / LAYOUT</div><i></i><i></i><i></i></div>
<div class="pane topcoat"><div>03 / MOTION</div><svg viewBox="0 0 380 160"><path d="M16 142C220 142 100 14 359 14" stroke="#affcff" stroke-width="3" fill="none"/><circle r="6" cx="16" cy="142" fill="white"/><circle r="6" cx="359" cy="14" fill="white"/></svg></div>
</div><div class="deck"><div class="keys">${keyboard}</div><div class="pad"></div></div></div></div>
<div class="skinswitch">${skins.map(([logo, , pic], i) => `<button aria-label="Preview ${logo}" aria-pressed="${i === 0}" data-pick="${i}"><img src="/media/${pic}.webp" alt=""></button>`).join("")}<span>Switch design</span></div>
<div class="sceneNote one"><div class="tag">01 / Inside the build</div><h2>Every layer <br><em>in sync.</em></h2><p>Structure, layout and motion come together in one responsive website.</p></div>
<div class="sceneNote two"><div class="tag">Mobile development</div><h2>Same brand. <br><em>New screen.</em></h2><p>The navigation folds away. Images reframe. The next action stays within a thumb’s reach.</p>${btn("Explore mobile apps", "/app-development")}</div>
<div class="hud wrap"><a href="#work"><i>↓</i> Scroll to explore</a><div class="timeline"><b></b></div><button id="tour" aria-pressed="false">▷　Play tour</button><div class="filmProgress"></div><button id="motionTop">Ⅱ　Pause effects</button></div>
</div></section>`;
}
