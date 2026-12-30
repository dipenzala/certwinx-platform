import React, { Component } from 'react';
import { detectWebGLSupport } from './QualityManager';

export class WebGLBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    console.warn('WebGL scene fell back cleanly:', err?.message || err);
  }
  render() {
    if (this.state.hasError || (typeof window !== 'undefined' && !detectWebGLSupport())) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export function StaticShowcaseFallback({ title = 'Interactive 3D View', subtitle = 'Lightweight fallback active for your device or WebGL settings.' }) {
  return (
    <div className="relative w-full h-full min-h-[280px] rounded-3xl border border-white/10 bg-gradient-to-br from-[#020305] via-[#071426] to-[#001C38] flex flex-col items-center justify-center p-8 text-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,168,255,0.22),transparent_60%)]" />
      <img
        src="/certwinx-logo-512.webp"
        onError={(e) => { e.currentTarget.src = '/certwinx-logo.png'; }}
        alt="CertWinX"
        className="relative z-10 h-28 sm:h-36 w-auto object-contain drop-shadow-[0_0_32px_rgba(0,229,255,0.4)] mb-4"
      />
      <p className="relative z-10 font-display text-sm font-bold text-white">{title}</p>
      <p className="relative z-10 text-xs text-slate-400 mt-1 max-w-xs">{subtitle}</p>
    </div>
  );
}
