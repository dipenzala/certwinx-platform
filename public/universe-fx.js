/* ============================================================================
   CERTWINX UNIVERSE FX — Global 3D Ambient Starfield + Smooth Card Tilt
   Lightweight GPU-composited motion across desktop & mobile.
   ============================================================================ */

(() => {
  const isPaused = () => document.documentElement.classList.contains("paused");

  // 1. Subtle parallax cosmic starfield overlay
  const canvas = document.createElement("canvas");
  canvas.id = "cwxStars";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  if (ctx) {
    const mobile = window.innerWidth < 768;
    const count = mobile ? 38 : 88;
    const stars = Array.from({ length: count }, (_, i) => ({
      x: (i * 0.6180339887) % 1,
      y: (i * 0.3819660113) % 1,
      z: 0.25 + 0.75 * (((i * 17) % 43) / 43),
      s: 0.7 + (((i * 13) % 19) / 19) * 1.5,
      hue: i % 4 === 0 ? "#a78bfa" : i % 2 === 0 ? "#7dd3fc" : "#e0f2fe",
    }));

    let w = 0;
    let h = 0;
    let t = 0;
    let raf = 0;
    let last = performance.now();

    function resize() {
      const dpr = Math.min(mobile ? 1 : 1.35, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(now) {
      raf = 0;
      if (document.hidden || isPaused()) return;
      const dt = Math.min(50, now - last) * 0.001;
      last = now;
      t += dt;

      ctx.clearRect(0, 0, w, h);
      const sy = window.scrollY * 0.00018;
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const px = ((st.x + Math.sin(t * 0.2 + i) * 0.006) % 1) * w;
        const py = ((st.y - t * 0.008 * st.z - sy * st.z) % 1 + 1) % 1 * h;
        const alpha = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.4 + i * 2.1));
        ctx.globalAlpha = alpha * st.z;
        ctx.fillStyle = st.hue;
        ctx.beginPath();
        ctx.arc(px, py, st.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !raf && !isPaused()) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    });
    if (!isPaused()) raf = requestAnimationFrame(draw);
  }

  // 2. Smooth 3D magnetic tilt on every .card (desktop fine pointer)
  const fine = window.matchMedia("(pointer: fine)");
  document.addEventListener(
    "pointermove",
    (e) => {
      if (isPaused() || !fine.matches) return;
      const card = e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
      const y = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 8}deg) translateY(-5px)`;
    },
    { passive: true },
  );
  document.addEventListener(
    "pointerout",
    (e) => {
      const card = e.target.closest(".card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
      }
    },
    { passive: true },
  );

  // 3. Mobile gentle sway activation when cards scroll into view
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          en.target.classList.toggle("in-view", en.isIntersecting);
        });
      },
      { rootMargin: "40px" },
    );
    document.querySelectorAll(".dark .card").forEach((c) => io.observe(c));
  }
})();
