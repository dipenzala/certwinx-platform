/* ============================================================================
   CERTWINX HEAVY 3D THEME UPGRADE — Interactive Controllers
   Syncs Playground Style Tokens + 3D Tilt + Sculpt Metal Theme
   ============================================================================ */

(() => {
  // 1. "One shop, three styles." 3D tilt & live token readout
  const playSec = document.getElementById("styles");
  const product = playSec?.querySelector(".hv-product");
  const stage3d = document.getElementById("hvStage3d");
  const readout = document.getElementById("hvTokenReadout");

  const TOKEN_META = [
    ["Manrope 800", "Hyper Orange", "#FF5A1F"],
    ["Georgia Italic", "Warm Cream", "#E6C28E"],
    ["Outlined Sans", "Cyber Obsidian", "#38BDF8"],
  ];

  if (playSec && product) {
    const btns = Array.from(playSec.querySelectorAll("[data-look]"));
    const applyLook = (i) => {
      playSec.dataset.hvLook = String(i);
      const [type, surface, accent] = TOKEN_META[i] || TOKEN_META[0];
      if (readout) {
        readout.innerHTML =
          `<span><b>TYPE</b> ${type}</span>` +
          `<span><b>SURFACE</b> ${surface}</span>` +
          `<span><b>ACCENT</b> ${accent}</span>`;
      }
    };
    btns.forEach((b, i) => {
      b.addEventListener("click", () => applyLook(i));
    });
    applyLook(0);

    // Subtle 3D tilt + glossy sheen on pointer move
    if (stage3d) {
      const sheen = product.querySelector(".hv-sheen");
      stage3d.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType === "touch" || document.documentElement.classList.contains("paused")) return;
          const r = stage3d.getBoundingClientRect();
          const x = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
          const y = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
          product.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
          if (sheen) {
            sheen.style.background = `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255,255,255,0.3), transparent 48%)`;
          }
        },
        { passive: true },
      );
      stage3d.addEventListener("pointerleave", () => {
        product.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }
  }

  // 2. "05 / Made of code." theme sync with Cobalt / Amber / Pearl buttons
  const sculpt = document.getElementById("sculpt");
  if (sculpt) {
    const metalBtns = Array.from(sculpt.querySelectorAll(".metals button"));
    metalBtns.forEach((b, i) => {
      b.addEventListener("click", () => {
        sculpt.dataset.hvMetal = String(i);
      });
    });
  }
})();
