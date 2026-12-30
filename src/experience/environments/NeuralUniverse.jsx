import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';

const MODES = [
  { id: 'brain', label: 'AI Brain', desc: 'Conversational RAG, reasoning pipelines, and knowledge grounding.' },
  { id: 'galaxy', label: 'Neural Galaxy', desc: 'Multi-channel AI agents orchestrated across sales, support & ops.' },
  { id: 'x', label: 'CertWinX X', desc: 'Unified brand intelligence core powering every digital touchpoint.' },
  { id: 'workflow', label: 'Automation Flow', desc: 'Trigger → LLM Reasoning → WhatsApp / CRM / Email action chains.' },
  { id: 'core', label: 'AI Core', desc: 'Low-latency inference nodes with usage limits & human handoff.' },
];

function MorphingPointCloud({ mode }) {
  const count = 900;
  const geomRef = useRef();
  const pointsRef = useRef();

  const targets = useMemo(() => {
    const mk = (fn) => {
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const [x, y, z] = fn(i);
        arr[i * 3] = x;
        arr[i * 3 + 1] = y;
        arr[i * 3 + 2] = z;
      }
      return arr;
    };
    return {
      brain: mk((i) => {
        const phi = Math.acos(-1 + (2 * i + 1) / count);
        const theta = Math.sqrt(count * Math.PI) * phi;
        const hemi = i % 2 === 0 ? 0.32 : -0.32;
        const r = 1.45 + 0.18 * Math.sin(theta * 4) * Math.cos(phi * 3);
        return [r * Math.sin(phi) * Math.cos(theta) * 0.8 + hemi, r * Math.cos(phi) * 0.82, r * Math.sin(phi) * Math.sin(theta)];
      }),
      galaxy: mk((i) => {
        const arm = i % 4;
        const r = 0.3 + ((i / count) ** 0.85) * 3.1;
        const a = arm * (Math.PI / 2) + r * 1.45 + (Math.random() - 0.5) * 0.45;
        return [Math.cos(a) * r, (Math.random() - 0.5) * 0.38 * (1 - r / 3.8), Math.sin(a) * r];
      }),
      x: mk((i) => {
        const blade = i % 2 === 0 ? 1 : -1;
        const t = ((i / count) * 2 - 1) * 2.2;
        const spread = (Math.random() - 0.5) * 0.48;
        return [t + spread * 0.5, blade * t * 0.88 + spread * 0.5, (Math.random() - 0.5) * 0.55];
      }),
      workflow: mk((i) => {
        const col = i % 5;
        const row = Math.floor(i / 5) / (count / 5);
        return [(col - 2) * 1.1 + (Math.random() - 0.5) * 0.25, Math.sin(row * Math.PI * 2 + col) * 1.2, (Math.random() - 0.5) * 0.45];
      }),
      core: mk((i) => {
        const phi = Math.acos(-1 + (2 * i + 1) / count);
        const theta = Math.sqrt(count * Math.PI) * phi;
        const shell = i % 3 === 0 ? 1.1 : i % 3 === 1 ? 1.75 : 2.3;
        return [shell * Math.sin(phi) * Math.cos(theta), shell * Math.cos(phi), shell * Math.sin(phi) * Math.sin(theta)];
      }),
    };
  }, []);

  const currentPos = useMemo(() => new Float32Array(targets.brain), [targets]);

  useFrame((state, delta) => {
    const tgt = targets[mode] || targets.brain;
    const attr = geomRef.current?.attributes?.position;
    if (attr) {
      const arr = attr.array;
      for (let i = 0; i < arr.length; i++) {
        arr[i] += (tgt[i] - arr[i]) * Math.min(1, delta * 3.8);
      }
      attr.needsUpdate = true;
    }
    if (pointsRef.current) pointsRef.current.rotation.y += delta * 0.18;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geomRef}>
        <bufferAttribute attach="attributes-position" args={[currentPos, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#00E5FF" size={0.052} transparent opacity={0.92} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

export default function NeuralUniverse() {
  const [mode, setMode] = useState('galaxy');
  const active = MODES.find((m) => m.id === mode) || MODES[0];

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-5 space-y-5">
        <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-cyanx">
          GPU Point-Cloud Morphing · Illustrative AI Demo
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.02]">
          INTELLIGENCE <span className="text-gradient-electric">IN MOTION.</span>
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">{active.desc}</p>
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                mode === m.id
                  ? 'bg-[#005FFF] border-[#00E5FF] text-white shadow-glow'
                  : 'bg-[#071426] border-white/15 text-slate-300 hover:text-white'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7 h-[380px] sm:h-[460px] rounded-3xl overflow-hidden border border-[#00E5FF]/30 bg-[#020510] relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,115,255,0.22),transparent_65%)]" />
        <WebGLBoundary fallback={<StaticShowcaseFallback title="Neural Galaxy" />}>
          <Suspense fallback={<StaticShowcaseFallback title="Loading Neural Universe..." />}>
            <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0.5, 5.4], fov: 45 }}>
              <MorphingPointCloud mode={mode} />
            </Canvas>
          </Suspense>
        </WebGLBoundary>
        <span className="pointer-events-none absolute bottom-3 left-4 font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-cyanx">
          Formation: {active.label}
        </span>
      </div>
    </div>
  );
}
