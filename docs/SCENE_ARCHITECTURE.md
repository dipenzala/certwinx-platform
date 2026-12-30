# Scene Architecture

- **Single Shared Hero Canvas:** `src/experience/scenes/SingularityHeroSequence.jsx` mounts ONE WebGL2 `<Canvas>` inside a sticky `100vh` viewport across a `360vh` (desktop) / `180vh` (mobile) scroll track.
- **Models (`src/experience/models/`):**
  - `MechanicalX.jsx`: 4 independently pivoted beveled titanium armor arms, glass inserts, fastener studs, hydraulic collars, counter-rotating machined rings, reactor core, magnetic droplets.
  - `LivingX.jsx`: Earlier compact Living Titanium X sculpture preserved for alternate views.
- **Shaders (`src/experience/shaders/`):**
  - `supernovaShaders.js`: fBM domain-warped cosmic nebula, liquid titanium metal, interactive water ripples.
  - `singularityShaders.js`: GLSL Black Hole accretion ring & radial gravitational lensing shader, Energy Tunnel speed-streak shader.
- **Environments:** `NebulaEnvironment`, `NeuralUniverse`, `LiquidChromeEnvironment`, `FloatingIslands`, `FinalSupernova`, `ExperienceCity`.
- **Disposal & Safety:** Reduced Motion (`motionLevel === 0`) renders static premium artwork without WebGL loops; `WebGLBoundary` handles context loss gracefully.
