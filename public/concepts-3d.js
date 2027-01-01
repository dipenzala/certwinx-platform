/* ============================================================================
   CERTWINX — 02 / SELECTED CONCEPTS
   3D Spatial Showcase + Real-Time WebGL Shader Engine
   Alpine (Glacier Blue) · Form Run (Hyper Orange) · Casa Sol (Warm Gold)
   ============================================================================ */

(() => {
  const work = document.getElementById("work");
  if (!work) return;

  const hold = work.querySelector(".cx-hold");
  const canvas = document.getElementById("cxGl");
  const stage = document.getElementById("cxStage");
  const slides = Array.from(work.querySelectorAll(".cx-slide"));
  const jumpBtns = Array.from(work.querySelectorAll(".cx-jump-btn"));
  const markItems = Array.from(work.querySelectorAll(".cx-marks > i"));
  const headBar = document.querySelector(".bar");
  const aurora = work.querySelector(".cx-aurora");
  const gridFloor = work.querySelector(".cx-grid-floor");

  if (!slides.length || !hold) return;

  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const smooth = (t) => t * t * (3 - 2 * t);

  // Per-concept color palettes (RGB 0..1)
  const THEMES = [
    {
      name: "alpine",
      bgA: [0.015, 0.045, 0.12],
      bgB: [0.03, 0.11, 0.25],
      accent: [0.22, 0.74, 0.98],
      accent2: [0.68, 0.91, 1.0],
      particle: [0.76, 0.94, 1.0],
      grid: [0.18, 0.7, 1.0],
    },
    {
      name: "formrun",
      bgA: [0.075, 0.018, 0.008],
      bgB: [0.24, 0.055, 0.012],
      accent: [1.0, 0.36, 0.12],
      accent2: [1.0, 0.68, 0.24],
      particle: [1.0, 0.62, 0.3],
      grid: [1.0, 0.38, 0.12],
    },
    {
      name: "casasol",
      bgA: [0.045, 0.038, 0.024],
      bgB: [0.035, 0.125, 0.14],
      accent: [0.95, 0.76, 0.42],
      accent2: [0.14, 0.8, 0.86],
      particle: [1.0, 0.86, 0.56],
      grid: [0.85, 0.7, 0.36],
    },
  ];

  // Runtime state
  let activeIdx = 0;
  let lastProgress = 0;
  let currentMix = 0; // continuous 0..2
  let px = 0;
  let py = 0;
  let targetPx = 0;
  let targetPy = 0;
  let pulseTime = -10;
  let pulseOrigin = [0.5, 0.5];
  let clock = 0;
  let isPaused = document.documentElement.classList.contains("paused");
  let w = 0;
  let h = 0;
  let dragStartX = null;
  let dragMoved = false;

  // Interpolated colors
  const cBgA = [...THEMES[0].bgA];
  const cBgB = [...THEMES[0].bgB];
  const cAcc = [...THEMES[0].accent];
  const cAcc2 = [...THEMES[0].accent2];
  const cGrid = [...THEMES[0].grid];
  const cPart = [...THEMES[0].particle];

  function mixVec(out, a, b, f) {
    out[0] = a[0] + (b[0] - a[0]) * f;
    out[1] = a[1] + (b[1] - a[1]) * f;
    out[2] = a[2] + (b[2] - a[2]) * f;
  }

  function updateThemeColors(pos) {
    const i0 = Math.min(2, Math.max(0, Math.floor(pos)));
    const i1 = Math.min(2, i0 + 1);
    const f = smooth(clamp01(pos - i0));
    mixVec(cBgA, THEMES[i0].bgA, THEMES[i1].bgA, f);
    mixVec(cBgB, THEMES[i0].bgB, THEMES[i1].bgB, f);
    mixVec(cAcc, THEMES[i0].accent, THEMES[i1].accent, f);
    mixVec(cAcc2, THEMES[i0].accent2, THEMES[i1].accent2, f);
    mixVec(cGrid, THEMES[i0].grid, THEMES[i1].grid, f);
    mixVec(cPart, THEMES[i0].particle, THEMES[i1].particle, f);
  }

  // --------------------------------------------------------------------------
  // Real-Time WebGL Atmospheric Nebula + 3D Perspective Grid + Warp Shockwave
  // --------------------------------------------------------------------------
  let gl = null;
  let bgProg = null;
  let bgLoc = null;
  let ptProg = null;
  let ptLoc = null;
  let quadBuf = null;
  let ptBuf = null;
  let ptCount = 0;

  function compileShader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn("Concepts3D shader error:", gl.getShaderInfoLog(s));
      gl.deleteShader(s);
      return null;
    }
    return s;
  }

  function createProgram(vsSrc, fsSrc) {
    const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.warn("Concepts3D link error:", gl.getProgramInfoLog(p));
      return null;
    }
    return p;
  }

  function initWebGL() {
    if (!canvas) return false;
    try {
      gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        powerPreference: "high-performance",
      });
    } catch {
      return false;
    }
    if (!gl) return false;

    const bgVS = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const bgFS = `
      precision mediump float;
      varying vec2 vUv;
      uniform vec2 uRes;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uSlide;
      uniform float uPulse;
      uniform vec2 uPulsePos;
      uniform vec3 uBgA;
      uniform vec3 uBgB;
      uniform vec3 uAcc;
      uniform vec3 uAcc2;
      uniform vec3 uGrid;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 3; i++) {
          v += a * noise(p);
          p = rot * p * 2.02;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        float aspect = uRes.x / max(uRes.y, 1.0);
        vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
        vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);

        // Shockwave warp distortion
        float dt = uPulse;
        if (dt > 0.0 && dt < 1.35) {
          vec2 po = (uv - uPulsePos) * vec2(aspect, 1.0);
          float d = length(po);
          float ring = exp(-pow((d - dt * 1.15) * 9.0, 2.0)) * (1.0 - dt / 1.35);
          p += normalize(po + 0.0001) * ring * 0.055;
        }

        // Deep gradient sky
        vec3 col = mix(uBgA, uBgB, clamp(uv.y * 0.85 + 0.15 - abs(p.x) * 0.25, 0.0, 1.0));

        // Domain-warped volumetric nebula
        vec2 np = p * 1.7 + vec2(uSlide * 0.85, uTime * 0.055) - m * 0.22;
        float q = fbm(np + vec2(uTime * 0.08, -uTime * 0.05));
        float n = fbm(np * 1.25 + q * 1.65 - vec2(0.0, uTime * 0.07));
        float nebula = smoothstep(0.32, 0.88, n);
        col += uAcc * nebula * 0.34;
        col += uAcc2 * smoothstep(0.55, 0.96, n * q * 1.9) * 0.26;

        // Volumetric radial sun/halo behind the 3D monolith
        // Desktop: right behind monolith. Mobile: upper center behind card (keeps lower text crisp!)
        vec2 corePos = aspect > 1.05 ? vec2(0.26 * aspect, 0.02) : vec2(0.0, 0.16);
        corePos += m * 0.09;
        float cd = length(p - corePos);
        float glowPower = aspect > 1.05 ? 1.0 : 0.68;
        float halo = (exp(-cd * 2.3) * 0.56 + exp(-cd * 6.8) * 0.36) * glowPower;
        col += mix(uAcc, uAcc2, 0.45) * halo;

        // Dynamic light shafts cutting diagonally
        float ang = atan(p.y - corePos.y, p.x - corePos.x);
        float rays = pow(abs(sin(ang * 5.0 + uTime * 0.22 + uSlide * 2.2)), 9.0);
        float raysMask = exp(-cd * 2.1) * (aspect > 1.05 ? 0.24 : 0.15);
        col += uAcc2 * rays * raysMask;

        // 3D Perspective Wave Horizon Floor
        float horizon = 0.46;
        if (uv.y < horizon) {
          float depth = horizon - uv.y;
          float z = 0.28 / max(depth, 0.008);
          float worldX = (p.x - m.x * 0.28) * z;
          float worldZ = z + uTime * 1.8 + uSlide * 4.5;
          float wave = sin(worldX * 0.8 + uTime * 1.1) * 0.22 + cos(worldZ * 0.55) * 0.16;
          vec2 gUv = vec2(worldX, worldZ + wave);
          vec2 grid = abs(fract(gUv * 0.62 - 0.5) - 0.5);
          float line = 1.0 - smoothstep(0.0, 0.048, min(grid.x, grid.y));
          float fade = smoothstep(0.015, 0.34, depth) * (1.0 - smoothstep(1.2, 7.5, z * 0.32));
          float glowBand = exp(-abs(depth - 0.02) * 28.0) * 0.55;
          col += uGrid * line * fade * 0.58;
          col += mix(uAcc, uAcc2, 0.5) * glowBand * 0.5;
        }

        // Shockwave glowing ring overlay
        if (dt > 0.0 && dt < 1.35) {
          vec2 po = (uv - uPulsePos) * vec2(aspect, 1.0);
          float d = length(po);
          float ring = exp(-pow((d - dt * 1.15) * 18.0, 2.0)) * (1.0 - dt / 1.35);
          col += uAcc2 * ring * 0.85;
        }

        // Subtle vignette for razor-sharp foreground contrast
        float vig = 1.0 - smoothstep(0.45, 1.38, length(p * vec2(0.86, 1.08)));
        col *= mix(0.42, 1.08, vig);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    bgProg = createProgram(bgVS, bgFS);
    if (!bgProg) return false;

    bgLoc = {
      aPos: gl.getAttribLocation(bgProg, "aPos"),
      uRes: gl.getUniformLocation(bgProg, "uRes"),
      uTime: gl.getUniformLocation(bgProg, "uTime"),
      uMouse: gl.getUniformLocation(bgProg, "uMouse"),
      uSlide: gl.getUniformLocation(bgProg, "uSlide"),
      uPulse: gl.getUniformLocation(bgProg, "uPulse"),
      uPulsePos: gl.getUniformLocation(bgProg, "uPulsePos"),
      uBgA: gl.getUniformLocation(bgProg, "uBgA"),
      uBgB: gl.getUniformLocation(bgProg, "uBgB"),
      uAcc: gl.getUniformLocation(bgProg, "uAcc"),
      uAcc2: gl.getUniformLocation(bgProg, "uAcc2"),
      uGrid: gl.getUniformLocation(bgProg, "uGrid"),
    };

    quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    // 3D Depth Particle Storm Program
    const ptVS = `
      attribute vec4 aSeed;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uSlide;
      uniform float uAspect;
      uniform float uPixel;
      varying float vAlpha;
      varying float vWarm;

      void main() {
        float layer = aSeed.w;
        // Continuous orbital + drifting depth flow
        float x = fract(aSeed.x + uTime * (0.018 + 0.045 * layer) + uSlide * 0.22 * layer) * 2.4 - 1.2;
        float y = fract(aSeed.y - uTime * (0.01 + 0.028 * layer) + sin(uTime * 0.4 + aSeed.z * 12.0) * 0.018) * 2.2 - 1.1;
        float z = fract(aSeed.z + uTime * 0.06 * (0.4 + layer) + uSlide * 0.35);

        float persp = 1.0 / (0.35 + z * 1.45);
        vec2 mOff = (uMouse - 0.5) * 0.24 * persp * 0.65;
        vec2 pos = vec2((x * 0.92 - mOff.x), (y * 0.88 - mOff.y)) * persp * 0.68;
        pos.x /= max(uAspect, 0.5) * 0.68;

        gl_Position = vec4(pos, 0.0, 1.0);
        gl_PointSize = clamp((1.6 + layer * 4.4) * persp * uPixel, 1.5, 16.0);
        float edge = smoothstep(0.0, 0.2, z) * (1.0 - smoothstep(0.75, 1.0, z));
        vAlpha = edge * (0.28 + 0.62 * layer);
        vWarm = fract(aSeed.z * 7.31);
      }
    `;

    const ptFS = `
      precision mediump float;
      varying float vAlpha;
      varying float vWarm;
      uniform vec3 uPart;
      uniform vec3 uAcc2;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float core = exp(-d * d * 18.0);
        float halo = smoothstep(0.5, 0.0, d) * 0.42;
        vec3 col = mix(uPart, uAcc2, vWarm);
        gl_FragColor = vec4(col * (core * 1.4 + halo), vAlpha * (core + halo * 0.65));
      }
    `;

    ptProg = createProgram(ptVS, ptFS);
    if (ptProg) {
      ptLoc = {
        aSeed: gl.getAttribLocation(ptProg, "aSeed"),
        uTime: gl.getUniformLocation(ptProg, "uTime"),
        uMouse: gl.getUniformLocation(ptProg, "uMouse"),
        uSlide: gl.getUniformLocation(ptProg, "uSlide"),
        uAspect: gl.getUniformLocation(ptProg, "uAspect"),
        uPixel: gl.getUniformLocation(ptProg, "uPixel"),
        uPart: gl.getUniformLocation(ptProg, "uPart"),
        uAcc2: gl.getUniformLocation(ptProg, "uAcc2"),
      };
      const mobile = window.innerWidth < 768;
      ptCount = mobile ? 140 : 340;
      const seeds = new Float32Array(ptCount * 4);
      for (let i = 0; i < ptCount; i++) {
        // Deterministic golden-ratio scatter so there's zero clustering
        seeds[i * 4 + 0] = (i * 0.6180339887) % 1;
        seeds[i * 4 + 1] = (i * 0.3819660113 + Math.sin(i * 12.9898) * 0.5 + 0.5) % 1;
        seeds[i * 4 + 2] = (i * 0.7548776662) % 1;
        seeds[i * 4 + 3] = 0.2 + 0.8 * ((i * 19) % 47) / 47;
      }
      ptBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf);
      gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    }

    return true;
  }

  const hasGL = initWebGL();

  // Cache per-slide DOM refs once (eliminates 2,000+ querySelector calls/sec at 120Hz)
  const slideRefs = slides.map((el) => ({
    el,
    copyEl: el.querySelector(".cx-copy"),
    ghostEl: el.querySelector(".cx-ghost"),
    mono: el.querySelector(".cx-monolith"),
    img: el.querySelector(".cx-media-frame img"),
    sheen: el.querySelector(".cx-sheen"),
    fTop: el.querySelector(".cx-float-top"),
    fBot: el.querySelector(".cx-float-bot"),
    isInteractiveTop: !!el.querySelector(".cx-float-top.cx-float-interactive"),
  }));
  const markFills = markItems.map((m) => m.querySelector("b"));
  let lastT = 0;

  function resizeGL() {
    w = hold.clientWidth || window.innerWidth;
    h = hold.clientHeight || window.innerHeight;
    if (!hasGL || !canvas) return;
    const dpr = Math.min(window.innerWidth < 768 ? 0.72 : 0.85, window.devicePixelRatio || 1);
    const rw = Math.max(1, Math.round(w * dpr));
    const rh = Math.max(1, Math.round(h * dpr));
    if (canvas.width !== rw || canvas.height !== rh) {
      canvas.width = rw;
      canvas.height = rh;
      gl.viewport(0, 0, rw, rh);
    }
  }

  function renderGL(tNow) {
    if (!hasGL || !bgProg) return;
    const dtPulse = tNow - pulseTime;
    gl.useProgram(bgProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.enableVertexAttribArray(bgLoc.aPos);
    gl.vertexAttribPointer(bgLoc.aPos, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(bgLoc.uRes, canvas.width, canvas.height);
    gl.uniform1f(bgLoc.uTime, tNow);
    gl.uniform2f(bgLoc.uMouse, px + 0.5, 0.5 - py);
    gl.uniform1f(bgLoc.uSlide, currentMix);
    gl.uniform1f(bgLoc.uPulse, dtPulse >= 0 ? dtPulse : -1.0);
    gl.uniform2f(bgLoc.uPulsePos, pulseOrigin[0], pulseOrigin[1]);
    gl.uniform3fv(bgLoc.uBgA, cBgA);
    gl.uniform3fv(bgLoc.uBgB, cBgB);
    gl.uniform3fv(bgLoc.uAcc, cAcc);
    gl.uniform3fv(bgLoc.uAcc2, cAcc2);
    gl.uniform3fv(bgLoc.uGrid, cGrid);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (ptProg && ptBuf) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.useProgram(ptProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf);
      gl.enableVertexAttribArray(ptLoc.aSeed);
      gl.vertexAttribPointer(ptLoc.aSeed, 4, gl.FLOAT, false, 0, 0);

      gl.uniform1f(ptLoc.uTime, tNow);
      gl.uniform2f(ptLoc.uMouse, px + 0.5, 0.5 - py);
      gl.uniform1f(ptLoc.uSlide, currentMix);
      gl.uniform1f(ptLoc.uAspect, canvas.width / Math.max(1, canvas.height));
      gl.uniform1f(ptLoc.uPixel, Math.min(1.5, window.devicePixelRatio || 1));
      gl.uniform3fv(ptLoc.uPart, cPart);
      gl.uniform3fv(ptLoc.uAcc2, cAcc2);

      gl.drawArrays(gl.POINTS, 0, ptCount);
      gl.disable(gl.BLEND);
    }
  }

  // Trigger radial shockwave ripple in WebGL shader
  function triggerPulse(nx = 0.5, ny = 0.5) {
    pulseOrigin = [clamp01(nx), clamp01(ny)];
    pulseTime = clock;
  }

  // Scroll smoothly to a concept index inside the sticky safe zone
  function jumpTo(index) {
    const dest = ((index % slides.length) + slides.length) % slides.length;
    triggerPulse(0.62, 0.5);
    if (isPaused) {
      applySlides(dest, dest, 0, true);
      return;
    }
    const headerH = headBar ? headBar.offsetHeight : 76;
    const travel = Math.max(1, work.offsetHeight - hold.offsetHeight);
    const safeFractions = [0.03, 0.5, 0.94];
    const f = safeFractions[dest] ?? dest / (slides.length - 1);
    const targetTop = Math.max(
      work.offsetTop - headerH + 8,
      Math.min(work.offsetTop - headerH + travel - 24, work.offsetTop - headerH + f * travel),
    );
    window.scrollTo({
      top: targetTop,
      behavior: "smooth",
    });
  }

  function stepBy(dir) {
    jumpTo(activeIdx + dir);
  }

  // Apply 3D camera transform per slide
  function applySlides(pos, active, tNow, pausedMode) {
    const prevActive = activeIdx;
    activeIdx = active;

    if (prevActive !== activeIdx && !pausedMode) {
      triggerPulse(0.68, 0.48);
    }

    const themeName = THEMES[activeIdx].name;
    if (work.dataset.activeTheme !== themeName) {
      work.dataset.activeTheme = themeName;
    }

    jumpBtns.forEach((b, i) => {
      const on = i === activeIdx;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", String(on));
    });

    markItems.forEach((m, i) => {
      const on = i === activeIdx;
      m.classList.toggle("seen", on);
      const fill = m.querySelector("b");
      if (fill) {
        if (pausedMode) {
          fill.style.transform = `scaleX(${on ? 1 : 0})`;
        } else {
          const seg = clamp01(pos - (i - 0.5));
          fill.style.transform = `scaleX(${i < activeIdx ? 1 : on ? Math.max(0.28, seg) : 0})`;
        }
      }
    });

    const isMobile = window.innerWidth <= 820;

    slideRefs.forEach((ref, i) => {
      const { el, copyEl, ghostEl, mono, img, sheen, fTop, fBot, isInteractiveTop } = ref;
      const d = i - pos; // negative = already passed, 0 = front, positive = incoming
      const ad = Math.abs(d);
      const isCurrent = i === activeIdx;

      el.classList.toggle("is-active", isCurrent);

      if (pausedMode) {
        el.style.transform = "none";
        el.style.opacity = "1";
        el.style.filter = "none";
        el.inert = false;
        el.style.zIndex = "2";
        return;
      }

      // Dramatic 3D orbital fly-through transition with ZERO ghost bleed-through
      const vis = Math.pow(clamp01(1.0 - ad * 1.48), 1.35);
      const copyVis = Math.pow(clamp01(1.0 - ad * 2.15), 1.5);
      const tx = isMobile ? d * 58 : d * 26;
      const ty = isMobile ? -ad * 16 : d * -10;
      const tz = -ad * (isMobile ? 280 : 520);
      const rotY = Math.max(-48, Math.min(48, d * (isMobile ? -30 : -40)));
      const rotX = Math.max(-16, Math.min(16, d * 8));
      const scale = Math.max(0.76, 1 - ad * 0.2);

      el.style.transform = `translate3d(${tx}%, ${ty}%, ${tz}px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${scale})`;
      el.style.opacity = String(vis);
      el.style.visibility = vis > 0.015 ? "visible" : "hidden";
      el.style.pointerEvents = ad < 0.35 ? "auto" : "none";
      el.style.zIndex = String(10 - Math.round(ad * 4));
      el.inert = !isCurrent;

      // Fade copy sharply so outgoing headlines never ghost behind incoming ones
      if (copyEl) {
        copyEl.style.opacity = String(copyVis);
        copyEl.style.visibility = copyVis > 0.02 ? "visible" : "hidden";
      }
      if (ghostEl) {
        ghostEl.style.opacity = String(copyVis * 0.9);
      }

      // Skip heavy inner updates for completely hidden slides
      if (vis <= 0.015) return;

      const bob = Math.sin(tNow * 1.2 + i * 1.7);

      if (mono) {
        const tiltY = -8 + px * (isMobile ? 8 : 22) + d * 12;
        const tiltX = 4 - py * (isMobile ? 6 : 16) + bob * 1.6;
        mono.style.transform = `translate3d(${px * 12}px, ${bob * 8 + py * 10}px, ${ad < 0.4 ? 36 : -40}px) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`;
      }
      if (ghostEl) {
        ghostEl.style.transform = `translate3d(${-px * 52 + d * 120}px, ${-py * 24 + bob * -6}px, -110px) rotateZ(${d * -4}deg)`;
      }
      if (img) {
        const zoom = 1.08 + Math.max(0, 0.06 * Math.sin(tNow * 0.6 + i)) + (1 - Math.min(1, ad)) * 0.02;
        img.style.transform = `scale(${zoom}) translate3d(${-px * 22}px, ${-py * 16}px, 0)`;
      }
      if (sheen) {
        const sx = 50 + px * 58;
        const sy = 50 + py * 48;
        sheen.style.background = `radial-gradient(circle at ${sx}% ${sy}%, rgba(255,255,255,0.28), rgba(255,255,255,0.06) 28%, transparent 56%)`;
      }
      if (fTop) {
        if (isInteractiveTop) {
          // Keep interactive size picker rock-steady under cursor so clicks always land accurately
          fTop.style.transform = `translate3d(0px, ${-bob * 4}px, 12px)`;
        } else {
          fTop.style.transform = `translate3d(${px * 28}px, ${py * 22 - bob * 7}px, 78px)`;
        }
      }
      if (fBot) {
        fBot.style.transform = `translate3d(${px * 18}px, ${py * 14 + bob * 5}px, 64px)`;
      }
    });

    if (aurora && !pausedMode) {
      aurora.style.transform = `translate3d(${px * -30}px, ${py * -18}px, 0) scale(${1.08 + 0.05 * Math.sin(tNow * 0.5)})`;
    }
    if (gridFloor && !pausedMode) {
      gridFloor.style.opacity = String(0.28 + 0.14 * Math.sin(tNow * 0.9));
    }
  }

  // Main update hook called by cinema.js RAF loop
  function update(s, t, x, y, pauseFlag) {
    isPaused = !!pauseFlag;
    clock = t;
    lastProgress = s;

    if (isPaused) {
      px = py = 0;
      currentMix = activeIdx;
      updateThemeColors(currentMix);
      renderGL(0);
      applySlides(activeIdx, activeIdx, 0, true);
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, t - lastT || 0.0083));
    lastT = t;
    const kPtr = 1 - Math.exp(-7.6 * dt);
    const kSlide = 1 - Math.exp(-16.0 * dt);

    targetPx = x;
    targetPy = y;
    px = lerp(px, targetPx, kPtr);
    py = lerp(py, targetPy, kPtr);

    // Smooth continuous slide position 0..2 from scroll progress (120Hz frame-rate independent)
    const targetPos = clamp01(s) * (slides.length - 1);
    currentMix = lerp(currentMix, targetPos, kSlide);
    if (Math.abs(currentMix - targetPos) < 0.004) currentMix = targetPos;
    const active = Math.min(slides.length - 1, Math.max(0, Math.round(targetPos)));

    updateThemeColors(currentMix);
    renderGL(t);
    applySlides(currentMix, active, t, false);
  }

  // Interactive controls
  jumpBtns.forEach((b) => {
    b.addEventListener("click", () => {
      jumpTo(Number(b.dataset.cxJump || 0));
    });
  });

  // Click on stage creates a WebGL energy shockwave
  hold.addEventListener(
    "pointerdown",
    (e) => {
      if (e.target.closest("a, button")) return;
      const r = hold.getBoundingClientRect();
      triggerPulse((e.clientX - r.left) / Math.max(1, r.width), 1 - (e.clientY - r.top) / Math.max(1, r.height));
      dragStartX = e.clientX;
      dragMoved = false;
    },
    { passive: true },
  );

  hold.addEventListener(
    "pointermove",
    (e) => {
      if (dragStartX != null && Math.abs(e.clientX - dragStartX) > 28) {
        dragMoved = true;
      }
    },
    { passive: true },
  );

  hold.addEventListener("pointerup", (e) => {
    if (dragStartX != null && dragMoved && Math.abs(e.clientX - dragStartX) > 54) {
      stepBy(e.clientX < dragStartX ? 1 : -1);
    }
    dragStartX = null;
    dragMoved = false;
  });

  // Interactive size buttons inside Form Run floating card (delegated so it works reliably in 3D layers)
  work.addEventListener("click", (e) => {
    const pill = e.target.closest(".cx-sizes button");
    if (!pill || !work.contains(pill)) return;
    e.stopPropagation();
    const parent = pill.parentElement;
    if (!parent) return;
    parent.querySelectorAll("button").forEach((s) => {
      const active = s === pill;
      s.classList.toggle("on", active);
      s.setAttribute("aria-pressed", String(active));
    });
    triggerPulse(0.76, 0.68);
  });

  window.addEventListener("resize", () => {
    resizeGL();
    update(lastProgress, clock, targetPx, targetPy, isPaused);
  });

  resizeGL();
  update(0, 0, 0, 0, isPaused);

  // Expose API so cinema.js routes scroll & arrow controls cleanly here
  window.__cxConcepts3D = {
    update,
    step: stepBy,
    jumpTo,
    hasGL,
  };
})();
