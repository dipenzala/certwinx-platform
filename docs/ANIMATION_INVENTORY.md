# ANIMATION & SHADER INVENTORY

| Module | File | Engine | Reduced-Motion Safe |
| --- | --- | --- | --- |
| The Genesis Protocol Preloader | `src/components/ui/Preloader.jsx` | Canvas 2D Particles & Shockwave | Yes (bypasses cleanly) |
| Mechanical Digital Planet (5-Layer) | `src/experience/scenes/DigitalPlanetScene.jsx` | Three.js / R3F + GLSL | Yes (`StaticShowcaseFallback`) |
| WINX 3D Humanoid Ambassador | `src/experience/scenes/HeroWinxScene.jsx` + `WinxRobot.jsx` | Procedural Three.js Articulated Rig | Yes |
| CertWinX City 3D Skyline | `src/pages/ExperienceCity.jsx` | Three.js `InstancedMesh` + Light Ribs | Yes |
| Laptop Workstation Scene | `src/experience/scenes/LaptopScene.jsx` | Three.js + CanvasTexture | Yes |
| Exploded Smartphone Scene | `src/experience/scenes/PhoneExplodedScene.jsx` | Three.js 7-Layer Explode | Yes |
| AI Neural Brain Scene | `src/experience/scenes/NeuralBrainScene.jsx` | Three.js Instanced Nodes | Yes |
| Cinema Camera Lens Scene | `src/experience/scenes/CinemaLensScene.jsx` | Three.js 8-Blade Iris | Yes |
| Holographic Package Artifacts | `src/experience/scenes/PackageHolo3D.jsx` | 5 Unique Procedural Geometries | Yes |
| Fluid Smoke & Shockwave Cursor | `src/experience/effects/FluidCursor.jsx` | Lightweight 2D Curl-Swirl Dye Pool | Disabled on touch & reduced |
| GLSL Shaders (Atmosphere, Circuit, Holo) | `src/experience/shaders/holoShaders.js`, `advancedShaders.js` | GLSL `ShaderMaterial` | Standard fallbacks |
| Technology Periodic Table (5 Layouts) | `src/components/sections/TechPeriodicTable.jsx` | GPU CSS 3D Transforms | Instant switch |
| 20 Creative Lab Engines | `src/pages/CreativeLab.jsx` | Demand-loaded Canvas 2D | Adjustable speed & density |
| Optional Web Audio Synth | `src/experience/core/SoundController.js` | Web Audio API (Off by default) | User gesture gated |
