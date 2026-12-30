// ============================================================================
// CERTWINX OPTIONAL WEB AUDIO SYNTHESIZER (Original Procedural Soundscapes)
// - Disabled by default
// - Initializes strictly on explicit user gesture
// - Zero external audio assets or copyright dependencies
// ============================================================================

class SoundController {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientGain = null;
    this.ambientOsc = null;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(next) {
    this.enabled = Boolean(next);
    if (this.enabled) {
      const ctx = this.ensureContext();
      if (ctx) {
        this.startAmbient();
        this.playConfirm();
      }
    } else {
      this.stopAmbient();
    }
    return this.enabled;
  }

  startAmbient() {
    if (!this.ctx || this.ambientOsc) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 54;
    filter.type = 'lowpass';
    filter.frequency.value = 140;
    gain.gain.value = 0.018;
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    this.ambientOsc = osc;
    this.ambientGain = gain;
  }

  stopAmbient() {
    try {
      if (this.ambientOsc) {
        this.ambientOsc.stop();
        this.ambientOsc.disconnect();
        this.ambientOsc = null;
      }
      if (this.ambientGain) {
        this.ambientGain.disconnect();
        this.ambientGain = null;
      }
    } catch {}
  }

  playTone({ from = 260, to = 520, duration = 0.14, gainPeak = 0.04, type = 'sine' }) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, to), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playBoot() {
    this.playTone({ from: 110, to: 440, duration: 0.45, gainPeak: 0.045, type: 'triangle' });
  }
  playHover() {
    this.playTone({ from: 520, to: 680, duration: 0.06, gainPeak: 0.016, type: 'sine' });
  }
  playConfirm() {
    this.playTone({ from: 420, to: 840, duration: 0.16, gainPeak: 0.032, type: 'sine' });
  }
  playTransition() {
    this.playTone({ from: 180, to: 90, duration: 0.28, gainPeak: 0.03, type: 'sine' });
  }
}

export const soundController = new SoundController();
export default soundController;
