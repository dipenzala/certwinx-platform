// ============================================================================
// CERTWINX PROJECT SINGULARITY — BLACK HOLE & ENERGY TUNNEL GLSL SHADERS
// Zero strobing, smooth additive falloff, GPU-accelerated fragment math.
// ============================================================================

export const BLACK_HOLE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const BLACK_HOLE_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = (vUv - 0.5) * 2.4;
    float r = length(uv);
    float ang = atan(uv.y, uv.x);

    // Gravitational lensing swirl
    float swirl = ang + (1.4 / max(r, 0.14)) * 0.45 - uTime * 1.15;
    float streak = noise(vec2(r * 10.0 - uTime * 2.2, swirl * 3.0));
    float streak2 = noise(vec2(r * 18.0 - uTime * 3.4, swirl * 5.0 + 4.2));

    // Accretion ring band around event horizon (r ~ 0.34 -> 0.85)
    float ring = exp(-pow((r - 0.44) * 5.8, 2.0));
    float outer = exp(-pow((r - 0.62) * 3.2, 2.0)) * (0.45 + 0.55 * streak);
    float horizon = smoothstep(0.24, 0.36, r);

    vec3 deep = vec3(0.0, 0.0, 0.0);
    vec3 cobalt = vec3(0.00, 0.32, 0.98);
    vec3 cyan = vec3(0.00, 0.92, 1.00);
    vec3 silver = vec3(0.88, 0.96, 1.00);

    vec3 col = deep;
    col += cobalt * outer * (0.85 + streak2 * 0.55);
    col += cyan * ring * (0.9 + 0.7 * streak);
    col += silver * pow(ring, 2.4) * 0.95;

    // Chromatic rim edge
    float edgeGlow = exp(-pow((r - 0.38) * 14.0, 2.0));
    col += vec3(0.25, 0.85, 1.0) * edgeGlow * 0.75;

    float alpha = clamp((ring * 1.1 + outer * 0.75 + (1.0 - horizon) * 0.92) * smoothstep(1.22, 0.78, r), 0.0, 1.0) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

export const TUNNEL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const TUNNEL_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    float z = vUv.y * 8.0 - uTime * 3.8;
    float a = vUv.x * 28.0;
    float cell = hash(vec2(floor(a), floor(z * 0.5)));
    float streak = smoothstep(0.68, 0.98, fract(a)) * smoothstep(0.0, 0.5, fract(z)) * step(0.35, cell);
    float ring = smoothstep(0.92, 0.99, sin(z * 3.14159) * 0.5 + 0.5);

    vec3 col = vec3(0.00, 0.38, 1.00) * (0.28 + 0.75 * ring) + vec3(0.00, 0.94, 1.00) * (streak * 1.6 + ring * 0.45);
    float alpha = clamp((streak * 0.92 + ring * 0.42 + 0.08) * uOpacity, 0.0, 0.95);
    gl_FragColor = vec4(col, alpha);
  }
`;
