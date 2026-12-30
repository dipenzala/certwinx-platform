// ============================================================================
// ADVANCED GLSL SHADERS — Fresnel, Noise, Domain Warp, Circuit, Hologram,
// Dissolve, Shockwave & Vertex Wave Displacement.
// Pure Three.js ShaderMaterial configs with graceful fallback params.
// ============================================================================

export const PLANET_ATMOS_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const PLANET_ATMOS_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.8);
    float shimmer = 0.88 + 0.12 * sin(vWorldPos.y * 4.5 + uTime * 1.4);
    float alpha = clamp(fresnel * uIntensity * shimmer, 0.0, 0.92);
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export const CIRCUIT_SHELL_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const CIRCUIT_SHELL_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uBaseColor;
  uniform vec3 uPulseColor;
  varying vec2 vUv;
  varying vec3 vPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 grid = abs(fract(vUv * vec2(26.0, 14.0) - 0.5) - 0.5) / 0.04;
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);
    float pulse = smoothstep(0.65, 1.0, sin(vUv.x * 32.0 - uTime * 2.1 + vUv.y * 12.0));
    float scan = smoothstep(0.0, 0.08, abs(fract(vUv.y - uTime * 0.12) - 0.5));
    float band = 1.0 - scan;
    vec3 col = uBaseColor * 0.25 + uPulseColor * (line * (0.28 + 0.85 * pulse) + band * 0.35);
    gl_FragColor = vec4(col, clamp(line * 0.55 + band * 0.25 + 0.08, 0.0, 0.92));
  }
`;

export const HOLO_RING_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float wave = 0.5 + 0.5 * sin(vUv.x * 40.0 - uTime * 3.0);
    gl_FragColor = vec4(uColor * (0.7 + 0.6 * wave), 0.35 + 0.45 * wave);
  }
`;
