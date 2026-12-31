export function makeLab(cats) {
  const scenes = ["car", "0", "1", "portal", "silk", "2", "sonic"];
  const focus = [0, 1, 12, 3, 2, 9, 8];
  const items = focus
    .map(
      (n, i) =>
        `<a class="exhibit" href="${cats[n].aliasRoute}"><img loading="lazy" alt="" src="/media/${scenes[i]}.webp"><b>0${i + 1} / 07</b><strong>${cats[n].shortName}</strong><span>Explore service →</span></a>`,
    )
    .join("");
  return `<section class="reel hv-orbit" id="orbit"><div class="hold">
<div class="hv-orbit-bg" aria-hidden="true"><div class="hv-orbit-glow"></div><div class="hv-orbit-floor"></div><div class="hv-orbit-ring"></div></div>
<div class="orbitTitle hv-orbit-title"><div class="tag">06 / Studio capabilities</div><h2>Find your <em>focus.</em></h2></div>
<div class="arc">${items}</div>
<div class="rotateNav hv-orbit-nav"><button aria-label="Previous service">←</button><span>Swipe or scroll</span><button aria-label="Next service">→</button></div>
</div></section>
<section id="designer" class="block paper"><div class="wrap"><div class="label">07　/　Live design studio</div><h2>Make it your own.</h2>
<div class="editor"><div class="panelEdit">
<label>Brand name<input id="brandText" value="VECTOR" maxlength="20" autocomplete="off"></label>
<label>Headline<input id="headline" value="Beyond speed." maxlength="32" autocomplete="off"></label>
<label>Visual direction<select id="themeChoice">${["Automotive", "Adventure", "Footwear", "Immersive", "Technology", "Architecture", "Audio"].map((s, i) => '<option value="' + scenes[i] + '">' + s + "</option>").join("")}</select></label>
<div class="editoptions"><button id="typeBtn" aria-pressed="false">Serif type</button><button id="deviceBtn" aria-pressed="false">Mobile</button></div>
<a class="pill" id="briefLink" href="/contact">Request this design →</a>
</div><div class="artboard"><div class="render"><img src="/media/car.webp" loading="lazy" alt=""><header><b>VECTOR</b><span>☰</span></header><strong>Beyond speed.</strong><div>Explore　↗︎</div></div></div></div></div></section>`;
}
