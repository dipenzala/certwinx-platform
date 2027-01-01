(() => {
  const one = (s) => document.querySelector(s),
    many = (s) => Array.from(document.querySelectorAll(s)),
    unit = (v) => Math.min(1, Math.max(0, v)),
    ease = (t) => t * t * (3 - 2 * t),
    range = (t, a, b) => ease(unit((t - a) / (b - a)));
  const portal = one("#portal"),
    slides = many(".slide"),
    marks = many(".marks i"),
    gallery = one("#work"),
    art = one("#art"),
    noise = one("#dust"),
    ctx = noise.getContext("2d"),
    head = one(".bar");
  const wave = one(".freq");
  wave.innerHTML = "<i></i>".repeat(86);
  let w,
    h,
    x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    moving = [],
    t = 0,
    last = 0,
    raf = 0,
    dirty = true,
    active = 0,
    idx = 0,
    pause = false;
  const scenes = many(".reel"),
    meters = many(".metals button"),
    inks = ["#255fff", "#ff6412", "#acbfe0"];
  let paint3d,
    loading = false;
  const fallback = () => {
    art.innerHTML =
      '<svg viewBox="-220 -220 440 440" aria-hidden="true">' +
      Array.from(
        { length: 90 },
        (_, i) =>
          '<ellipse cx="' +
          80 * Math.cos(i * 0.0698) +
          '" cy="' +
          80 * Math.sin(i * 0.0698) +
          '" rx="90" ry="44" stroke="currentColor" fill="none" transform="rotate(' +
          i * 6 +
          ')" />',
      ).join("") +
      "</svg>";
    art.style.color = inks[idx];
  };
  fallback();
  function loadMetal() {
    if (loading) return;
    loading = true;
    import("/metal-bundle.js")
      .then((m) => {
        paint3d = m.start(art);
        wake();
      })
      .catch(fallback);
  }
  new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) loadMetal();
    },
    { rootMargin: "320px" },
  ).observe(art);
  meters.forEach(
    (b, i) =>
      (b.onclick = () => {
        idx = i;
        meters.forEach((v, j) =>
          v.setAttribute("aria-pressed", String(j === idx)),
        );
        art.style.color = inks[i];
        wake();
      }),
  );
  const dust = Array.from({ length: 295 }, (_, i) => [
    i * 2.23986,
    (i * 0.61803) % 1,
    0.37 + (0.6 * ((i * 13) % 43)) / 43,
  ]);
  function resize() {
    w = portal.clientWidth;
    h = portal.firstElementChild.clientHeight;
    noise.width = Math.min(w, w < 760 ? 720 : 1280);
    noise.height = Math.round((noise.width * h) / w);
    ctx.setTransform(noise.width / w, 0, 0, noise.height / h, 0, 0);
    measureLayout();
    wake();
  }
  function lights(s) {
    const force = range(s, 0.16, 0.28) * (1 - range(s, 0.28, 0.37));
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < (w < 760 ? 118 : dust.length); i++) {
      const [theta, j, k] = dust[i],
        a = theta + t * 0.038 * k,
        r = (j + t * 0.025 * k + force * 0.8) % 1,
        length = 1.5 + force * r * 0.22 * Math.max(h, w),
        u = w * (0.5 + 0.74 * r * Math.cos(a)) + x * 32 * k,
        v = h * (0.45 + 0.73 * r * Math.sin(a)) + y * 32 * k;
      ctx.globalAlpha = Math.sin(Math.PI * r) * (0.22 + 0.65 * k);
      ctx.strokeStyle = i % 3 ? "#78ceff" : "#c3aaff";
      ctx.lineWidth = k * 1.65;
      ctx.beginPath();
      ctx.moveTo(u, v);
      ctx.lineTo(u + length * Math.cos(a), v + length * Math.sin(a));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    moving = moving.filter((p) => t - p.time < 0.72);
    for (const p of moving) {
      let age = (t - p.time) / 0.72,
        u = p.u + Math.sin(age * 5 + p.time * 4) * age * 17,
        v = p.v - age * 31,
        size = 13 + age * 32;
      const g = ctx.createRadialGradient(u, v, 0, u, v, size);
      g.addColorStop(0, "#71e0ff");
      g.addColorStop(1, "#714eff00");
      ctx.globalAlpha = 0.32 * (1 - age);
      ctx.fillStyle = g;
      ctx.fillRect(u - size, v - size, 2 * size, 2 * size);
    }
  }
  function reveal(el, amount) {
    el.style.opacity = amount;
    el.style.visibility = amount > 0.02 ? "visible" : "hidden";
    el.inert = amount < 0.4;
  }
  const laptop = one(".laptop"),
    lid = one(".lid"),
    face = one(".siteface"),
    deck = one(".deck"),
    machine = one(".machine"),
    wall = one(".silk"),
    panes = many(".pane"),
    picks = many("[data-pick]"),
    skins = many(".skin");
  picks.forEach(
    (b, i) =>
      (b.onclick = () => {
        picks.forEach((v, k) => v.setAttribute("aria-pressed", k === i));
        skins.forEach((el, k) => (el.style.opacity = k === i ? 1 : 0));
        if (!pause)
          face.animate(
            [{ filter: "brightness(1.8)" }, { filter: "brightness(1)" }],
            { duration: 460 },
          );
      }),
  );
  function renderPortal(s) {
    const m = (w <= 900 && innerHeight > w) || w <= 650,
      away = range(s, 0.02, 0.23),
      open = range(s, 0.15, 0.43),
      back = range(s, 0.49, 0.7),
      morph = range(s, 0.71, 0.93),
      stack = open - back,
      zoom = range(s, 0.04, 0.18) - range(s, 0.19, 0.31),
      spin = range(s, 0.51, 0.77),
      sin = Math.sin(t * 1.4);
    const base = m ? 50 : 70;
    wall.style.transform = `scale(${1.11 + 0.025 * Math.sin(t * 0.5) + zoom * 0.25}) translate3d(${-x * 4 + sin}%,${-y * 4 + Math.sin(t * 0.78)}%,0)`;
    wall.style.opacity = 1 - 0.83 * stack - 0.24 * morph;
    if (gridPlaneEl) gridPlaneEl.style.opacity = stack;
    if (billEl) reveal(billEl, 1 - away);
    if (skinSwitchEl) reveal(skinSwitchEl, 1 - range(s, 0, 0.1));
    if (oneNoteEl) reveal(oneNoteEl, range(s, 0.22, 0.33) - range(s, 0.48, 0.58));
    if (twoNoteEl) reveal(twoNoteEl, range(s, 0.68, 0.86));
    machine.style.left =
      base +
      (m
        ? 0
        : -19 * zoom - 4 * stack - 19 * Math.sin(spin * Math.PI) - 1 * morph) +
      "%";
    machine.style.top =
      (m ? 60 - 10 * zoom - 5 * stack + 4 * morph : 39 + 10 * away) + "%";
    laptop.style.transform = `translate3d(0,${sin * 1.2}%,0) rotateX(${-2 + 3 * away - y * 6}deg) rotateY(${-19 + 19 * away - 48 * stack + 360 * spin + x * 13 - 11 * morph}deg) rotateZ(${-5 + 5 * away + 4 * stack + 5 * morph}deg) scale(${1 + (m ? 0.07 : 0.23) * zoom - (m ? 0.12 : 0.16) * stack + (m ? 0.23 : 0) * morph})`;
    deck.style.transform = "rotateX(" + (81 + 15 * away) + "deg)";
    deck.style.opacity = 1 - range(s, 0, 0.14);
    lid.style.width = 100 - 59 * morph + "%";
    lid.style.height = 100 + (m ? 24 : 38) * morph + "%";
    lid.classList.toggle("narrow", morph > 0.63);
    face.style.transform = "translateZ(" + (0.25 + stack * 5) + "cqw)";
    face.style.opacity = 1 - 0.35 * stack;
    for (let i = 0; i < panes.length; i++) {
      panes[i].style.transform = `translateZ(${[-57, -27, 48][i] * stack}cqw)`;
      panes[i].style.opacity = stack;
    }
    if (timelineBarEl) timelineBarEl.style.transform = "scaleX(" + (0.05 + 0.95 * s) + ")";
    lights(s);
    const gate = range(s, 0.485, 0.59) - range(s, 0.68, 0.79);
    if (gate > 0) {
      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      for (let i = 0; i < 23; i++) {
        let r = (i / 23 + s * 4 + t * 0.034) % 1,
          rad = r * r * Math.max(w, h) * 0.94;
        ctx.rotate(0.048);
        ctx.globalAlpha = gate * (1 - r) * 0.72;
        ctx.strokeStyle = i % 3 === 0 ? "#ba8bff" : "#54dfff";
        ctx.lineWidth = 1 + 3 * r;
        ctx.beginPath();
        ctx.roundRect(-rad, -rad * 0.65, rad * 2, rad * 1.3, rad * 0.14);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function renderGallery(s) {
    if (window.__cxConcepts3D) {
      window.__cxConcepts3D.update(s, t, x, y, pause);
      return;
    }
    let p = s * 2.65 - 0.325;
    active = Math.round(unit(p / 2) * 2);
    slides.forEach((el, i) => {
      const q = unit((p - i + 0.83) / 0.66),
        amt = i ? ease(q) : 1;
      el.style.clipPath = "inset(0 0 " + (1 - amt) * 100 + "% 0)";
      el.firstElementChild.style.transform = `scale(${1.12 - 0.09 * Math.sin(unit(p - i + 0.5) * Math.PI) + 0.02 * Math.cos(t * 0.5)}) translate(${x * 1.1}%,${y}%)`;
      el.lastElementChild.style.transform =
        "translateY(" + (1 - amt) * 80 + "px)";
      el.inert = !pause && i !== active;
      marks[i].classList.toggle("seen", i === active);
    });
  }
  many(".galleryhead .cx-nav-btn, .galleryhead > div > button:not(.cx-jump-btn)").forEach(
    (b) =>
      (b.onclick = () => {
        if (window.__cxConcepts3D) {
          const dir = Number(b.dataset.cxDir || 1);
          window.__cxConcepts3D.step(dir);
          return;
        }
        let dest = (active + (b.dataset.cxDir === "-1" ? 2 : 1)) % 3;
        window.scrollTo({
          top:
            gallery.offsetTop -
            head.offsetHeight +
            ((dest + 0.325) / 2.65) *
              (gallery.offsetHeight - gallery.firstElementChild.offsetHeight),
          behavior: "smooth",
        });
      }),
  );
  function product(s) {
    const v = range(s, 0.22, 0.72),
      m = w < 761 && innerHeight > 520;
    if (headsetEl) {
      headsetEl.style.transform =
        `translate3d(${m ? 0 : 35 * v}%,${m ? -48 * v : 0}%,0) rotate(${-27 + v * 46 + Math.sin(t) * 3 + x * 6}deg) scale(${0.89 + 0.16 * Math.sin(s * Math.PI)})`;
    }
    if (echoEl) {
      echoEl.style.transform = "scale(" + (1 + v * 1.6) + ")";
      echoEl.style.opacity = 1 - v;
    }
    if (prodTextEl) reveal(prodTextEl, v);
    for (let i = 0; i < waveKids.length; i++) {
      waveKids[i].style.transform =
        "scaleY(" +
        (0.08 +
          0.85 *
            Math.abs(Math.cos(i * 0.13 + t) * Math.sin(i * 0.81 - t * 3))) +
        ")";
    }
  }
  const orbit = one("#orbit"),
    tiles = many(".exhibit"),
    arc = one(".arc");
  let position = 0,
    staticIndex = 0,
    dragStart,
    skipTap = false;
  function wheel(s) {
    position = pause ? staticIndex : s * (tiles.length - 1);
    tiles.forEach((el, i) => {
      const offset = ((i - position + 10.5) % 7) - 3.5,
        mag = Math.abs(offset),
        z = Math.min(3, mag);
      const side = Math.sign(offset);
      el.style.transform = `translate3d(${offset * (w < 850 ? 84 : 94)}%,${z * 4}%,${-z * Math.min(w * 0.16, 260)}px) rotateY(${-side * Math.min(55, z * 39)}deg) rotateZ(${side * z * 3}deg)`;
      el.style.opacity = unit(2.7 - mag);
      el.style.zIndex = 10 - Math.round(mag * 2);
      el.inert = Math.round(position) !== i;
    });
  }
  function move(dir) {
    const dest = (Math.round(position) + dir + tiles.length) % tiles.length;
    if (pause) {
      staticIndex = dest;
      wheel(0);
      return;
    }
    scrollTo({
      top:
        orbit.offsetTop -
        head.offsetHeight +
        (dest / (tiles.length - 1)) *
          (orbit.offsetHeight - orbit.firstElementChild.offsetHeight),
      behavior: "smooth",
    });
  }
  many(".rotateNav button").forEach(
    (b, i) => (b.onclick = () => move(i ? 1 : -1)),
  );
  arc.addEventListener("pointerdown", (e) => {
    dragStart = e.clientX;
    skipTap = false;
  });
  arc.addEventListener("dragstart", (e) => e.preventDefault());
  arc.addEventListener("pointerup", (e) => {
    if (dragStart != null && Math.abs(e.clientX - dragStart) > 32) {
      skipTap = true;
      move(e.clientX < dragStart ? 1 : -1);
    }
    dragStart = null;
  });
  arc.addEventListener(
    "click",
    (e) => {
      if (skipTap) {
        skipTap = false;
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  const render = one(".render"),
    brand = one("#brandText"),
    headline = one("#headline"),
    theme = one("#themeChoice"),
    brief = one("#briefLink");
  function refreshBrief() {
    const name = brand.value.trim() || "Your brand",
      line = headline.value.trim() || "Your headline";
    render.querySelector("header b").textContent = name;
    render.querySelector("strong").textContent = line;
    render.querySelector("img").src =
      theme.selectedOptions[0].dataset.img || "/media/" + theme.value + ".webp";
    brief.href =
      "/contact?project=" +
      encodeURIComponent(
        [
          name,
          line,
          theme.selectedOptions[0].textContent,
          render.classList.contains("serif") ? "Serif" : "Sans",
          render.classList.contains("compact") ? "Mobile" : "Desktop",
        ].join(" • "),
      );
  }
  brand.oninput = headline.oninput = theme.onchange = refreshBrief;
  many(".editoptions button").forEach(
    (b, i) =>
      (b.onclick = () => {
        b.setAttribute(
          "aria-pressed",
          render.classList.toggle(i ? "compact" : "serif"),
        );
        refreshBrief();
      }),
  );
  refreshBrief();
  // Cache DOM refs & layout metrics once per resize (eliminates 120Hz layout thrashing)
  const trackBar = one(".track i"),
    lastWorldEl = one(".lastworld"),
    finishEl = one(".finish"),
    billEl = one(".bill"),
    gridPlaneEl = one(".gridplane"),
    oneNoteEl = one(".one"),
    twoNoteEl = one(".two"),
    skinSwitchEl = one(".skinswitch"),
    timelineBarEl = one(".timeline b"),
    headsetEl = one(".headset"),
    echoEl = one(".echo"),
    prodTextEl = one(".prodtext"),
    waveKids = Array.from(wave.children);
  let scrollMax = 1,
    headH = 76,
    sceneMeta = [];
  function measureLayout() {
    headH = head.offsetHeight || 76;
    scrollMax = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    sceneMeta = scenes.map((el) => ({
      el,
      id: el.id,
      top: el.offsetTop,
      travel: Math.max(1, el.offsetHeight - (el.firstElementChild?.offsetHeight || innerHeight)),
      height: el.offsetHeight,
    }));
  }
  function tick(now) {
    raf = 0;
    if (document.hidden) return;
    const rawDt = Math.min(50, Math.max(1, now - last));
    const dt = rawDt * 0.001;
    if (!pause) t += dt;
    last = now;
    dirty = false;
    // Frame-rate-independent exponential damping (identical feel across 60/120/144/240Hz)
    const kPtr = 1 - Math.exp(-7.0 * dt);
    x += (tx - x) * kPtr;
    y += (ty - y) * kPtr;
    const sy = scrollY;
    const vh = innerHeight;
    if (trackBar) {
      trackBar.style.transform = "scaleX(" + unit(sy / scrollMax) + ")";
    }
    let live = false;
    for (let m = 0; m < sceneMeta.length; m++) {
      const sm = sceneMeta[m];
      const topRel = sm.top - sy;
      if (topRel >= vh || topRel + sm.height < headH) continue;
      live = true;
      const s = pause ? 0 : unit((headH - topRel) / sm.travel);
      switch (sm.id) {
        case "portal":
          renderPortal(s);
          break;
        case "orbit":
          wheel(s);
          break;
        case "work":
          renderGallery(s);
          break;
        case "product":
          product(pause ? 1 : s);
          break;
        case "sculpt":
          if (paint3d) paint3d(t, s, x * 0.8, y * 0.8, inks[idx]);
          else art.style.transform = "rotate(" + (t * 10 + s * 180) + "deg)";
          break;
        case "outro":
          if (lastWorldEl) {
            lastWorldEl.style.transform =
              "scale(" +
              (1.05 +
                (pause ? 0 : 1 - range(s, 0, 0.82)) * 1.8 +
                0.02 * Math.sin(t)) +
              ")";
          }
          if (finishEl) {
            finishEl.style.opacity = pause
              ? 1
              : 0.3 + 0.7 * range(s, 0.08, 0.65);
          }
          break;
      }
    }
    if (live && !pause) raf = requestAnimationFrame(tick);
  }
  function wake() {
    dirty = true;
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }
  function mode() {
    pause = document.documentElement.classList.contains("paused");
    one("#motionTop").textContent = pause
      ? "▷　Play effects"
      : "Ⅱ　Pause effects";
    if (pause) {
      slides.forEach((el) => (el.inert = false));
      tx = ty = x = y = 0;
      moving = [];
    }
    resize();
  }
  one("#motionTop").onclick = () => one("#motion").click();
  one("#motion").addEventListener("click", mode);
  document.addEventListener(
    "pointermove",
    (e) => {
      if (pause || e.pointerType === "touch") return;
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
      if (portal.getBoundingClientRect().bottom > 0) {
        moving.push({
          u: e.clientX,
          v: e.clientY - noise.getBoundingClientRect().top,
          time: t,
        });
        if (moving.length > 28) moving.shift();
      }
    },
    { passive: true },
  );
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", resize);
  addEventListener("load", measureLayout);
  document.addEventListener("visibilitychange", wake);

  const tour = one("#tour"),
    bar = one(".filmProgress");
  let showing = false,
    playFrame,
    startClock = 0,
    cuts = [];
  function stopFilm() {
    showing = false;
    one(".hud").append(tour, bar);
    cancelAnimationFrame(playFrame);
    tour.setAttribute("aria-pressed", "false");
    tour.textContent = "▷　Play tour";
    document.body.classList.remove("watching");
  }
  function runFilm(now) {
    if (!showing) return;
    const sec = Math.max(0, now - startClock) / 1000;
    const i = cuts.findIndex((c) => c[0] > sec);
    if (i < 1) {
      stopFilm();
      return;
    }
    const [a, lo] = cuts[i - 1],
      [b, hi] = cuts[i],
      f = (sec - a) / (b - a);
    bar.style.transform = "scaleX(" + unit(sec / cuts.at(-1)[0]) + ")";
    window.scrollTo({ top: lo + ease(f) * (hi - lo), behavior: "instant" });
    playFrame = requestAnimationFrame(runFilm);
  }
  tour.onclick = () => {
    if (showing) {
      stopFilm();
      return;
    }
    if (pause) one("#motion").click();
    showing = true;
    document.body.append(tour, bar);
    tour.textContent = "Ⅱ　Stop tour";
    tour.setAttribute("aria-pressed", "true");
    document.body.classList.add("watching");
    function at(sel, f = 0) {
      const el = one(sel);
      return (
        el.getBoundingClientRect().top +
        scrollY -
        head.offsetHeight +
        f * Math.max(0, el.offsetHeight - (innerHeight - head.offsetHeight))
      );
    }
    cuts = [
      [0, 0],
      [2, 0],
      [7, at("#portal", 0.43)],
      [8.5, at("#portal", 0.43)],
      [13, at("#portal", 0.95)],
      [15, at("#work", 0.12)],
      [18, at("#work", 0.5)],
      [21, at("#work", 0.88)],
      [24, at(".story")],
      [28, at(".story", 0.96)],
      [32, at("#product", 0.09)],
      [36, at("#product", 0.9)],
      [39, at(".play")],
      [42, at("#sculpt")],
      [47, at("#sculpt", 1)],
      [50, at("#orbit")],
      [56, at("#orbit", 1)],
      [59, at("#designer")],
      [62, at(".price-view")],
      [67, at("#outro", 0.98)],
      [69, at("#outro", 1)],
    ];
    startClock = performance.now();
    playFrame = requestAnimationFrame(runFilm);
  };
  for (const ev of [
    "wheel",
    "touchstart",
    "pointerdown",
    "keydown",
    "visibilitychange",
  ]) {
    document.addEventListener(
      ev,
      (e) => {
        if (showing && e.target !== tour) stopFilm();
      },
      { passive: true },
    );
  }
  mode();
})();
