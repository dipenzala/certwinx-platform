# Motion System

- **Smooth Scroll:** Lenis (`useSmoothScroll.js`) + normalized scroll progress listener (zero duplicate ScrollTriggers).
- **Cursor:** `WebGLFluidSmoke.jsx` (curl-vortex offscreen dye canvas with velocity-scaled cyan/silver smoke + radial click shockwaves; disabled on touch & Reduced Motion).
- **Quality Modes:** `business` / `cinematic` / `explore` / `lab` + `reduced` (`prefers-reduced-motion: reduce`).
- **Reverse Scrolling:** Every transform (`explosion`, `cameraPos`, `tunnelOpacity`, `blackHoleScale`, `cityOpacity`) is a pure deterministic function of normalized `progress ∈ [0, 1]`.
