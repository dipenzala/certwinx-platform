// ============================================================================
// CERTWINX EXPERIENCE ENGINE — QUALITY & HARDWARE BUDGET MANAGER
// Scales particle counts, DPR, shader precision & fluid sim safely per device
// ============================================================================

export function getQualityProfile(motionLevel = 2) {
  switch (motionLevel) {
    case 0:
      return {
        level: 0,
        label: 'Reduced Motion',
        webglEnabled: false,
        dpr: [1, 1],
        particles: 0,
        cityInstances: 0,
        neuralNodes: 0,
        fluidEnabled: false,
        fluidSimRes: 0,
        fluidDyeRes: 0,
        shadows: false,
        antialias: false,
      };
    case 1:
      return {
        level: 1,
        label: 'Lightweight Mobile',
        webglEnabled: true,
        dpr: [1, 1.35],
        particles: 1200,
        cityInstances: 80,
        neuralNodes: 70,
        fluidEnabled: false,
        fluidSimRes: 0,
        fluidDyeRes: 0,
        shadows: false,
        antialias: false,
      };
    case 3:
      return {
        level: 3,
        label: 'High-Performance Desktop',
        webglEnabled: true,
        dpr: [1, 2],
        particles: 6500,
        cityInstances: 260,
        neuralNodes: 200,
        fluidEnabled: true,
        fluidSimRes: 128,
        fluidDyeRes: 512,
        shadows: true,
        antialias: true,
      };
    default:
      return {
        level: 2,
        label: 'Standard Desktop',
        webglEnabled: true,
        dpr: [1, 1.65],
        particles: 2800,
        cityInstances: 160,
        neuralNodes: 130,
        fluidEnabled: true,
        fluidSimRes: 96,
        fluidDyeRes: 384,
        shadows: false,
        antialias: true,
      };
  }
}

export function detectWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}
