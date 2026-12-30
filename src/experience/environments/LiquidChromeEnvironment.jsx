import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';

const PALETTES = [
  { id: 'cobalt', name: 'Electric Cobalt', hex: '#005FFF', accent: '#00E5FF' },
  { id: 'obsidian', name: 'Midnight Titanium', hex: '#0F172A', accent: '#38BDF8' },
  { id: 'emerald', name: 'Precision Emerald', hex: '#047857', accent: '#34D399' },
  { id: 'amber', name: 'Luxury Bronze', hex: '#B45309', accent: '#FBBF24' },
  { id: 'crimson', name: 'Editorial Crimson', hex: '#9F1239', accent: '#FB7185' },
];

function ChromeSculpture({ color, accent }) {
  const ref = useRef();
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.45;
      ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.7) * 0.25;
    }
  });
  return (
    <group ref={ref}>
      <mesh>
        <torusKnotGeometry args={[0.92, 0.3, 128, 24]} />
        <meshPhysicalMaterial color={color} metalness={0.92} roughness={0.08} clearcoat={1} clearcoatRoughness={0.05} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.65, 0.035, 16, 96]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.65} metalness={0.85} roughness={0.18} />
      </mesh>
    </group>
  );
}

export default function LiquidChromeEnvironment() {
  const [pal, setPal] = useState(PALETTES[0]);

  return (
    <section className="py-20 lg:py-28 bg-[#F4F6FA] text-[#030712] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em]" style={{ color: pal.hex }}>
            LUXURY MATERIAL &amp; LIQUID COLOR LAB
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[0.98]">
            BUILT TO<br />
            <span style={{ color: pal.hex }}>STAND OUT.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed">
            Branding, packaging, and graphic design demand deliberate material contrast. Switch palettes below to update the live 3D liquid chrome sculpture, packaging box, and brand card together.
          </p>

          {/* Palette Selector */}
          <div className="flex flex-wrap gap-2">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPal(p)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                  pal.id === p.id ? 'bg-[#030712] text-white border-[#030712]' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.hex }} />
                <span>{p.name}</span>
              </button>
            ))}
          </div>

          {/* Live Synchronized Packaging & Brand Card Mockup */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-3xl p-5 text-white shadow-xl transition-colors duration-500" style={{ background: `linear-gradient(135deg, ${pal.hex}, #030712)` }}>
              <p className="font-mono-tech text-[9px] uppercase tracking-[0.22em] opacity-80">BRAND CARD</p>
              <p className="font-display text-xl font-bold mt-4">CertWinX</p>
              <p className="text-[11px] opacity-85 mt-1">www.certwinx.com</p>
              <div className="h-1 w-14 rounded-full mt-4" style={{ backgroundColor: pal.accent }} />
            </div>
            <div className="rounded-3xl p-5 bg-white border border-slate-200 shadow-lg flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-slate-500">PACKAGING SPEC</span>
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: pal.accent }} />
              </div>
              <p className="font-display text-lg font-bold mt-3" style={{ color: pal.hex }}>{pal.name}</p>
              <p className="text-[11px] text-slate-500 mt-1">Primary {pal.hex} · Accent {pal.accent}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 h-[380px] sm:h-[480px] rounded-[2rem] bg-gradient-to-br from-white via-[#EDF2F9] to-[#DCE7F5] border border-slate-200 shadow-2xl overflow-hidden">
          <WebGLBoundary fallback={<StaticShowcaseFallback title="Liquid Chrome Studio" />}>
            <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-xs text-slate-500">Loading Material Studio...</div>}>
              <Canvas dpr={[1, 1.8]} camera={{ position: [0, 0, 4.7], fov: 40 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[5, 6, 5]} intensity={2.2} color="#FFFFFF" />
                <directionalLight position={[-4, -2, 3]} intensity={1.1} color={pal.accent} />
                <ChromeSculpture color={pal.hex} accent={pal.accent} />
              </Canvas>
            </Suspense>
          </WebGLBoundary>
        </div>
      </div>
    </section>
  );
}
