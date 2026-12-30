// ============================================================================
// CUSTOM GLSL SHADERS — Luxury Sci-Fi Fresnel Hologram, Scanline & Shockwave
// ============================================================================

export const HOLO_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const HOLO_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  void main() {
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.6);
    float scan = 0.65 + 0.35 * sin(vUv.y * 90.0 - uTime * 3.5);
    float alpha = clamp((fresnel * 0.95 + 0.08) * scan * uOpacity, 0.0, 0.95);
    gl_FragColor = vec4(uColor * (1.1 + fresnel * 0.6), alpha);
  }
`;

export const BEAM_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const BEAM_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec2 vUv;
  void main() {
    float vertical = smoothstep(0.0, 0.4, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
    float pulse = 0.78 + 0.22 * sin(uTime * 1.4 + vUv.y * 6.0);
    gl_FragColor = vec4(uColor, vertical * pulse * uIntensity);
  }
`;

export const PARTICLE_VERTEX = /* glsl */ `
  attribute float aScale;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.35 + position.x * 0.6 + position.z * 0.4) * 0.18;
    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aScale * uPixelRatio * (180.0 / -mvPos.z);
    vAlpha = clamp(1.2 - (-mvPos.z / 24.0), 0.12, 0.95);
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const PARTICLE_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 1.8);
    gl_FragColor = vec4(uColor, glow * vAlpha);
  }
`;
