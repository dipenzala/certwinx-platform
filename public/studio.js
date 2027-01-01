const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const menu = $("#menu"),
  nav = $("#nav"),
  root = document.documentElement;
function openMenu(on) {
  menu.setAttribute("aria-expanded", on);
  nav.classList.toggle("open", on);
  menu.textContent = on ? "×" : "☰";
}
menu.onclick = () => openMenu(!nav.classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    openMenu(false);
    menu.focus();
  }
});
document.addEventListener(
  "click",
  (e) => {
    if (!e.target.closest(".bar")) openMenu(false);
    if ($("#root")) {
      let a = e.target.closest("a");
      if (
        a &&
        a.origin === location.origin &&
        !a.hash &&
        !e.metaKey &&
        !e.ctrlKey
      ) {
        e.preventDefault();
        e.stopPropagation();
        location.assign(a.href);
      }
    }
  },
  true,
);
let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
try {
  paused = paused || sessionStorage.motion === "off";
} catch {}
function toggle() {
  root.classList.toggle("paused", paused);
  $("#motion").textContent = paused ? "Enable motion" : "Pause motion";
}
toggle();
$("#motion").onclick = () => {
  paused = !paused;
  try {
    sessionStorage.motion = paused ? "off" : "on";
  } catch {}
  toggle();
  step();
  if (typeof refresh === "function") refresh();
};
if (!paused && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.remove("waiting");
          observer.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px 80px" },
  );
  all(".rise").forEach((el) => {
    el.classList.add("waiting");
    observer.observe(el);
  });
}
document.addEventListener(
  "pointermove",
  (e) => {
    const el = e.target.closest(".card");
    if (!el || paused) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", e.clientX - r.left + "px");
    el.style.setProperty("--y", e.clientY - r.top + "px");
  },
  { passive: true },
);
const clamp = (x) => Math.max(0, Math.min(1, x)),
  story = $(".story"),
  steps = all("#steps button");
function step() {
  if (!story || paused || story.classList.contains("l3d-story")) return;
  const r = story.getBoundingClientRect(),
    stage = story.querySelector(".stage"),
    h = $(".bar").offsetHeight;
  if (r.bottom < 0 || r.top > innerHeight) return;
  const t =
    innerHeight <= 570 ? 1 : clamp((h - r.top) / (r.height - innerHeight + h));
  stage.style.setProperty("--wipe", clamp((t - 0.13) * 2.8) * 100 + "%");
  stage.style.setProperty("--wire", 1 - clamp((t - 0.13) * 5));
  stage.style.setProperty("--show", clamp((t - 0.55) * 2.9));
  stage.style.setProperty("--turn", -24 + 26 * t + "deg");
  steps.forEach((b, i) => b.classList.toggle("on", i === Math.round(t * 2)));
}
if (!story?.classList.contains("l3d-story")) {
  steps.forEach(
    (b, i) =>
      (b.onclick = () => {
        let h = $(".bar").offsetHeight;
        window.scrollTo(
          0,
          story.getBoundingClientRect().top +
            scrollY -
            h +
            i * 0.5 * (story.offsetHeight - innerHeight + h),
        );
      }),
  );
}
addEventListener("scroll", step, { passive: true });
addEventListener("resize", step);
step();
let refresh;
const c = $(".flow");
if (c) {
  const ctx = c.getContext("2d"),
    stage = $(".hero .rig, .samples .rig"),
    parent = c.parentElement;
  let w,
    h,
    frame = 0,
    last = 0,
    x = 0.74,
    y = 0.55,
    tx = x,
    ty = y,
    visible = true,
    trail = [],
    phase = 0;
  const fine = matchMedia("(pointer:fine)");
  function resize() {
    w = c.clientWidth;
    h = c.clientHeight;
    let scale = Math.min(1.5, devicePixelRatio, 1650 / w);
    c.width = w * scale;
    c.height = h * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }
  resize();
  parent.addEventListener(
    "pointermove",
    (e) => {
      if (paused || !fine.matches) return;
      let r = c.getBoundingClientRect();
      tx = (e.clientX - r.left) / w;
      ty = (e.clientY - r.top) / h;
      trail.push([tx * w, ty * h, performance.now()]);
      if (trail.length > 26) trail.shift();
    },
    { passive: true },
  );
  parent.onpointerleave = () => {
    tx = 0.74;
    ty = 0.55;
  };
  function paint(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (!paused) frame = requestAnimationFrame(paint);
    const rawDt = last ? Math.min(50, Math.max(1, now - last)) : 16;
    const dt = rawDt * 0.001;
    phase += dt * 0.56;
    last = now;
    const kPtr = 1 - Math.exp(-5.7 * dt);
    x += (tx - x) * kPtr;
    y += (ty - y) * kPtr;
    if (stage)
      stage.style.transform = paused
        ? "none"
        : "translateY(" +
          (Math.sin(phase * 1.8) * 6 - scrollY * 0.045) +
          "px) rotateY(" +
          (x - 0.74) * 13 +
          "deg) rotateX(" +
          (0.55 - y) * 12 +
          "deg)";
    ctx.clearRect(0, 0, w, h);
    const mobile = w < 760;
    const glow = ctx.createRadialGradient(
      w * x,
      h * y,
      0,
      w * x,
      h * y,
      w * 0.32,
    );
    glow.addColorStop(0, "#4b94ff38");
    glow.addColorStop(1, "#167bff00");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "#408cff00");
    grad.addColorStop(0.36, "#557eff88");
    grad.addColorStop(0.65, "#48acff");
    grad.addColorStop(0.88, "#9cebff");
    grad.addColorStop(1, "#545cff");
    ctx.strokeStyle = grad;
    ctx.globalCompositeOperation = "lighter";
    const count = mobile ? 30 : 62;
    for (let i = 0; i < count; i++) {
      let k = i / count;
      ctx.beginPath();
      for (let j = 0; j <= 90; j++) {
        let u = j / 90,
          d = u - x;
        let a =
          (mobile ? 0.84 : 0.7) +
          0.2 * Math.sin(6 * u + 0.8 * Math.sin(phase) + k * 1.8) +
          0.09 * Math.cos(11 * u - phase + k * 2) +
          (0.5 - k) * 0.27 +
          Math.exp(-15 * d * d) * (y - 0.45) * 0.38;
        if (mobile) a = 0.81 + (a - 0.84) * 0.56;
        ctx.lineTo(u * w, a * h);
      }
      ctx.globalAlpha = 0.22 + 0.38 * Math.pow(Math.sin(k * 8 + phase), 8);
      ctx.lineWidth = i % 15 === 0 ? 1.4 : 0.68;
      ctx.stroke();
    }
    for (let i = 0; i < (mobile ? 45 : 140); i++) {
      let u = (i * 0.618033 + 0.018 * phase) % 1,
        v = (Math.sin(i * 173.51) * 0.5 + 0.5 + 0.02 * phase) % 1;
      ctx.globalAlpha =
        (0.45 + 0.34 * Math.sin(phase * 3 + i)) * (u < 0.42 ? 0.3 : 1);
      ctx.fillStyle = "#93d9ff";
      ctx.beginPath();
      ctx.arc(w * u, h * v, i % 7 ? 0.8 : 1.45, 0, 7);
      ctx.fill();
    }
    trail = trail.filter((p) => now - p[2] < 480);
    for (let [px, py, t] of trail) {
      let age = (now - t) / 480,
        q = 10 + age * 32;
      py -= age * 28;
      px += Math.sin(phase * 6 + age * 4) * age * 14;
      let g = ctx.createRadialGradient(px, py, 0, px, py, q);
      g.addColorStop(0, "#68dfff");
      g.addColorStop(1, "#246eff00");
      ctx.globalAlpha = 0.22 * (1 - age);
      ctx.fillStyle = g;
      ctx.fillRect(px - q, py - q, q * 2, q * 2);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }
  refresh = () => {
    cancelAnimationFrame(frame);
    last = 0;
    paint(performance.now());
  };
  addEventListener("resize", () => {
    resize();
    refresh();
  });
  document.addEventListener("visibilitychange", refresh);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(c);
  refresh();
}
const find = $("#find");
if (find) {
  find.value = new URLSearchParams(location.search).get("q") || "";
  find.oninput = () => {
    let n = 0;
    all(".cards .card").forEach((a) => {
      a.hidden = !a.textContent
        .toLowerCase()
        .includes(find.value.trim().toLowerCase());
      if (!a.hidden) n++;
    });
    $("#empty").hidden = n > 0;
  };
  find.oninput();
}
const demo = $("[data-demo]");
if (demo) {
  const i = Number(demo.dataset.demo),
    bag = [];
  let choice = "";
  all("[data-choice]").forEach((b, j) => {
    b.onclick = () => {
      all("[data-choice]").forEach((a) => {
        a.classList.toggle("active", a === b);
        a.setAttribute("aria-pressed", a === b);
      });
      choice = b.textContent;
      $("#result").textContent = [
        [
          "2 days · 12 km · Easy. Walk the pine ridge with a sunrise finish.",
          "5 days · 38 km · Moderate. Camp at the glacial lake.",
          "8 days · 61 km · Advanced. Rope training and a guided ascent.",
        ],
        Array(4).fill("₹8,900 · " + choice + " selected"),
        [
          "An open-air entry frames the pool. Sandstone keeps the threshold cool.",
          "A 54 m² gathering space with full-height openings to the garden.",
          "The west-facing deck sits under a deep shaded concrete arch.",
        ],
      ][i][j];
      $(".concept img").style.objectPosition = j * 40 + "% center";
    };
  });
  $("[data-choice]").click();
  if (i === 1) {
    $("#bag").onclick = () => {
      bag.push(choice);
      $("#result").textContent =
        "Bag (" +
        bag.length +
        ") · " +
        bag.join(", ") +
        " · ₹" +
        (8900 * bag.length).toLocaleString("en-IN");
    };
    $("#clear").onclick = () => {
      bag.length = 0;
      $("[data-choice]").click();
    };
  }
}
if ($("#plans")) {
  const plans = JSON.parse($("#plans").textContent),
    selected = new Map(),
    group = $("#group"),
    plan = $("#plan"),
    rs = (n) => "₹" + n.toLocaleString("en-IN");
  const chosen = () => plans.find((p) => p.id === plan.value);
  plan.onchange = () =>
    $("#features").replaceChildren(
      ...chosen().features.map((f) =>
        Object.assign(document.createElement("li"), { textContent: f }),
      ),
    );
  group.onchange = () => {
    plan.replaceChildren(
      ...plans
        .filter((x) => x.category === group.value)
        .map(
          (p) =>
            new Option(
              p.name +
                " · " +
                rs(p.price) +
                (p.billing === "monthly" ? " / month" : ""),
              p.id,
            ),
        ),
    );
    plan.onchange();
  };
  function render() {
    let one = 0,
      mo = 0;
    $("#items").replaceChildren();
    selected.forEach((p, k) => {
      if (p.billing === "monthly") mo += p.price;
      else one += p.price;
      const row = document.createElement("p"),
        del = document.createElement("button");
      row.textContent = p.name;
      del.textContent = "Remove";
      del.onclick = () => {
        selected.delete(k);
        render();
      };
      row.prepend(del);
      $("#items").append(row);
    });
    $("#total").textContent = "One-time " + rs(one) + " · Monthly " + rs(mo);
    $("#send").href =
      "/contact?project=" +
      encodeURIComponent(
        [...selected.values()].map((p) => p.name).join(", ") ||
          "Custom project",
      );
  }
  $("#add").onclick = () => {
    selected.set(group.value, chosen());
    render();
  };
  group.onchange();
  render();
}
const form = $("#enquiry");
if (form) {
  form.elements.service.value = (
    new URLSearchParams(location.search).get("project") || ""
  ).slice(0, 750);
  form.elements.source.value = document.referrer.startsWith(
    location.origin + "/",
  )
    ? new URL(document.referrer).pathname
    : "/contact";
  form.onsubmit = async (e) => {
    e.preventDefault();
    let button = form.querySelector("button"),
      status = form.querySelector("[role=status]");
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = "Sending…";
    const ctrl = new AbortController(),
      timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: ctrl.signal,
      });
      if (!r.ok || !(await r.json()).success) throw Error();
      status.textContent = "Thank you. Your enquiry has been sent to CertWinX.";
      form.reset();
    } catch {
      status.textContent =
        "Sending could not be confirmed. Please retry or use WhatsApp or info@certwinx.com.";
    } finally {
      clearTimeout(timer);
      button.disabled = false;
    }
  };
}
all(".compare").forEach((select) => {
  select.onchange = () => {
    select.parentElement.nextElementSibling.replaceChildren(
      $("#options")
        .content.querySelectorAll("article")
        [select.selectedIndex].cloneNode(true),
    );
  };
  select.onchange();
});
const looks = all("[data-look]");
looks.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      $(".product").dataset.mode = i;
      looks.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", b === btn);
      });
    }),
);
looks[0]?.click();
