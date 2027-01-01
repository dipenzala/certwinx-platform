/* ============================================================================
   CERTWINX — 03 / FROM SKETCH TO LAUNCH ("Built in layers.")
   Scroll-Driven + Mouse-Parallax 3D Exploded Layer Architecture Controller
   ============================================================================ */

(() => {
  const story = document.getElementById("layers");
  if (!story) return;

  const rig = document.getElementById("l3dRig");
  const wire = story.querySelector(".l3d-wire-plane");
  const brand = story.querySelector(".l3d-brand-plane");
  const phone = story.querySelector(".l3d-phone-plane");
  const phaseEl = document.getElementById("l3dPhase");
  const stepBtns = Array.from(story.querySelectorAll("#steps button"));
  const headBar = document.querySelector(".bar");

  if (!rig || !wire || !brand || !phone) return;

  const PHASES = [
    "LAYER 01 · BLUEPRINT CAD",
    "LAYER 02 · VISUAL IDENTITY",
    "LAYER 03 · MOBILE ADAPTIVE",
  ];

  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  const lerp = (a, b, k) => a + (b - a) * k;

  let progress = 0;
  let curP = 0;
  let mx = 0;
  let my = 0;
  let tx = 0;
  let ty = 0;
  let clock = 0;
  let last = performance.now();
  let raf = 0;
  let visible = false;

  let storyTop = 0;
  let storyTravel = 1;
  let headH = 76;
  function measureStory() {
    headH = headBar ? headBar.offsetHeight : 76;
    storyTop = story.offsetTop;
    storyTravel = Math.max(1, story.offsetHeight - (window.innerHeight - headH));
  }
  measureStory();

  function renderFrame(now) {
    raf = 0;
    const paused = document.documentElement.classList.contains("paused");
    if (paused) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - last) * 0.001));
    last = now;
    clock += dt;

    // Sample scroll progress using cached layout metrics (zero forced reflow per 120Hz frame)
    progress = window.innerHeight <= 540 ? 1 : clamp01((headH - (storyTop - window.scrollY)) / storyTravel);

    const kP = 1 - Math.exp(-9.0 * dt);
    const kM = 1 - Math.exp(-6.3 * dt);
    curP = lerp(curP, progress, kP);
    mx = lerp(mx, tx, kM);
    my = lerp(my, ty, kM);

    const p = curP;
    const isMobile = window.innerWidth <= 1000;
    const bob = Math.sin(clock * 1.1);

    // Phase progress splits: 0..0.38 = CAD, 0.34..0.72 = Brand UI, 0.66..1.0 = Mobile
    const brandIn = smooth(clamp01((p - 0.14) / 0.36));
    const phoneIn = smooth(clamp01((p - 0.5) / 0.38));
    const explode = smooth(clamp01(Math.sin(p * Math.PI) * 1.15)); // fans layers apart mid-scroll!

    const activeIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
    if (phaseEl && phaseEl.textContent !== PHASES[activeIdx]) {
      phaseEl.textContent = PHASES[activeIdx];
    }
    story.dataset.layerStep = String(activeIdx);

    stepBtns.forEach((b, i) => {
      const on = i === activeIdx;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", String(on));
      const seg = clamp01((p - i * 0.33) / 0.34);
      b.style.setProperty("--p", String(i < activeIdx ? 1 : on ? Math.max(0.18, seg) : 0));
    });

    // Global 3D isometric tilt driven by scroll + pointer parallax
    const rigRotY = lerp(-20, -6, p) + mx * (isMobile ? 6 : 16);
    const rigRotX = lerp(12, 4, p) - my * (isMobile ? 5 : 12) + bob * 1.2;
    rig.style.transform = `translate3d(0, ${bob * 5}px, 0) rotateY(${rigRotY}deg) rotateX(${rigRotX}deg)`;
    rig.style.setProperty("--tether", String(0.18 + explode * 0.55));

    // Layer 01: Holographic Blueprint CAD (pushes back & left as brand arrives)
    const wireZ = lerp(35, -135, brandIn) - explode * (isMobile ? 16 : 40);
    const wireX = lerp(0, isMobile ? -12 : -26, brandIn);
    const wireY = lerp(0, isMobile ? -10 : -22, brandIn);
    const wireOp = lerp(1, 0.34, brandIn * 0.9);
    wire.style.transform = `translate3d(${wireX}px, ${wireY}px, ${wireZ}px)`;
    wire.style.opacity = String(wireOp);

    // Layer 02: Branded Casa Sol Desktop Browser (flies forward & illuminates)
    const brandZ = lerp(-55, 22, brandIn) + explode * (isMobile ? 8 : 22);
    const brandX = lerp(isMobile ? 14 : 32, 0, brandIn);
    const brandY = lerp(isMobile ? 18 : 34, 0, brandIn);
    const brandOp = clamp01(0.08 + brandIn * 1.05);
    brand.style.transform = `translate3d(${brandX}px, ${brandY}px, ${brandZ}px)`;
    brand.style.opacity = String(brandOp);

    // Layer 03: Floating 3D Titanium Smartphone (rises out in front along +Z)
    const phoneZ = lerp(-20, isMobile ? 52 : 95, phoneIn) + bob * 4;
    const phoneY = lerp(70, 0, phoneIn);
    const phoneX = lerp(24, 0, phoneIn);
    phone.style.transform = `translate3d(${phoneX}px, ${phoneY}px, ${phoneZ}px) rotateY(${lerp(-18, -6, phoneIn)}deg)`;
    phone.style.opacity = String(phoneIn);

    if (visible && !document.hidden) {
      raf = requestAnimationFrame(renderFrame);
    }
  }

  function wake() {
    if (!raf && visible && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(renderFrame);
    }
  }

  // Click step cards to scroll smoothly to that layer stage
  stepBtns.forEach((b, i) => {
    b.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const h = headBar ? headBar.offsetHeight : 76;
      const travel = Math.max(1, story.offsetHeight - (window.innerHeight - h));
      const stops = [0.06, 0.5, 0.94];
      window.scrollTo({
        top: story.offsetTop - h + stops[i] * travel,
        behavior: "smooth",
      });
    });
  });

  // Subtle pointer parallax
  story.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      const r = story.getBoundingClientRect();
      tx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
      ty = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
      wake();
    },
    { passive: true },
  );

  story.addEventListener("pointerleave", () => {
    tx = 0;
    ty = 0;
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wake();
      },
      { rootMargin: "160px" },
    ).observe(story);
  } else {
    visible = true;
    wake();
  }

  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", () => {
    measureStory();
    wake();
  });
  document.addEventListener("visibilitychange", wake);
})();
