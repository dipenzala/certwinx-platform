// ============================================================================
// CERTWINX DIGITAL SUPERNOVA — CORE GLSL SHADERS
// Real GPU shaders: Domain-Warped fBM Nebula, Liquid Titanium Metal,
// Interactive Reflective Water Surface, and Volumetric God Rays.
// ============================================================================

export const NEBULA_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const NEBULA_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying vec3 vPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = (vUv - 0.5) * 2.4;
    uv += uPointer * 0.18;
    float t = uTime * 0.055;

    // Domain warping
    vec2 q = vec2(fbm(uv + vec2(0.0, t)), fbm(uv + vec2(5.2, 1.3 - t)));
    vec2 r = vec2(
      fbm(uv + 3.2 * q + vec2(1.7, 9.2) + 0.18 * uTime),
      fbm(uv + 3.0 * q + vec2(8.3, 2.8) + 0.12 * uTime)
    );
    float f = fbm(uv + 2.8 * r);

    vec3 deep = vec3(0.004, 0.010, 0.028);
    vec3 cobalt = vec3(0.00, 0.16, 0.48);
    vec3 electric = vec3(0.00, 0.58, 0.96);
    vec3 silver = vec3(0.62, 0.84, 0.98);
    vec3 cyan = vec3(0.00, 0.92, 1.00);

    vec3 col = mix(deep, cobalt, smoothstep(0.18, 0.72, f));
    col = mix(col, electric, smoothstep(0.45, 0.88, length(q) * 0.75) * 0.72);
    col = mix(col, cyan, smoothstep(0.62, 0.98, f * length(r)) * 0.55);
    col += silver * pow(clamp(f, 0.0, 1.0), 4.0) * 0.28;

    // Subtle radial focus behind Living X
    float vig = 1.0 - smoothstep(0.45, 1.85, length((vUv - vec2(0.58, 0.5)) * 1.45));
    col *= (0.45 + 0.75 * vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const LIQUID_METAL_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uMelt;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vDisp;

  void main() {
    vUv = uv;
    vec3 p = position;
    float wave =
      sin(p.y * 5.2 + uTime * 2.2) * cos(p.x * 4.5 - uTime * 1.7) * 0.045 +
      sin(p.z * 7.0 + uTime * 3.0) * 0.025;
    float disp = wave * (0.28 + uMelt * 1.45);
    p += normal * disp;
    vDisp = disp;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const LIQUID_METAL_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uMelt;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vDisp;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(vec3(3.0, 4.5, 4.0));
    vec3 H = normalize(L + V);

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);
    float diff = max(dot(N, L), 0.0);
    float spec = pow(max(dot(N, H), 0.0), 64.0);

    // Anisotropic liquid chrome band
    float band = sin((vWorldPos.y * 6.0 + vWorldPos.x * 3.0) - uTime * 2.0 + vDisp * 18.0) * 0.5 + 0.5;
    vec3 titanium = vec3(0.08, 0.14, 0.24);
    vec3 chrome = vec3(0.84, 0.93, 1.00);
    vec3 cyan = vec3(0.00, 0.90, 1.00);
    vec3 royal = vec3(0.05, 0.36, 1.00);

    vec3 col = titanium * (0.6 + diff * 0.8);
    col = mix(col, chrome, fresnel * 0.85 + pow(band, 3.0) * 0.45);
    col += cyan * (pow(fresnel, 1.8) * (0.65 + 0.45 * uMelt) + smoothstep(0.02, 0.05, abs(vDisp)) * 0.85);
    col += royal * pow(1.0 - abs(N.y), 2.0) * 0.35;
    col += vec3(1.0) * spec * 1.4;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const WATER_VERT = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uPulse;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 p = position;
    vec2 wp2 = (modelMatrix * vec4(p, 1.0)).xz;

    float d = length(wp2 - uPointer * 3.5);
    float ripple = sin(d * 6.5 - uTime * 4.5) * exp(-d * 0.55) * (0.08 + uPulse * 0.16);
    float swells =
      sin(wp2.x * 1.3 + uTime * 1.1) * 0.045 +
      cos(wp2.y * 1.7 - uTime * 0.9) * 0.04 +
      sin((wp2.x + wp2.y) * 2.8 + uTime * 1.8) * 0.018;

    p.y += swells + ripple;
    vWave = swells + ripple;
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const WATER_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vWave;

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    float dist = length(vWorldPos.xz);

    // Pseudo-normal from wave derivatives
    vec3 N = normalize(vec3(
      cos(vWorldPos.x * 2.5 + uTime * 1.4) * 0.18 + vWave * 2.2,
      1.0,
      sin(vWorldPos.z * 2.5 - uTime * 1.2) * 0.18
    ));

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    float caustics = pow(0.5 + 0.5 * sin(vWorldPos.x * 5.0 + vWorldPos.z * 4.0 + uTime * 2.2), 6.0);
    float glow = exp(-dist * 0.34);

    vec3 dark = vec3(0.004, 0.012, 0.032);
    vec3 cyan = vec3(0.00, 0.88, 1.00);
    vec3 royal = vec3(0.00, 0.40, 0.95);

    vec3 col = dark + royal * glow * 0.42 + cyan * (fresnel * 0.68 + caustics * 0.32 * glow);
    col += vec3(0.85, 0.96, 1.0) * smoothstep(0.055, 0.14, abs(vWave)) * 0.55;

    float fade = 1.0 - smoothstep(4.5, 11.5, dist);
    gl_FragColor = vec4(col, fade * 0.92);
  }
`;
