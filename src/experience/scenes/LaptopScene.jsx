import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import StudioRig from '../lighting/StudioRig';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';

const MODES = [
  { id: 'wireframe', label: 'Wireframe', color: '#64D8FF' },
  { id: 'ui', label: 'UI System', color: '#008CFF' },
  { id: 'ecommerce', label: 'E-Commerce', color: '#00E5FF' },
  { id: '3d', label: '3D Flagship', color: '#005FFF' },
];

function LaptopMesh({ openAmount = 1, mode = 'ui' }) {
  const lidRef = useRef();
  const groupRef = useRef();

  const screenTexture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 320;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#030712';
    ctx.fillRect(0, 0, 512, 320);

    // Header chrome
    ctx.fillStyle = '#071426';
    ctx.fillRect(0, 0, 512, 32);
    ['#EF4444', '#F59E0B', '#10B981'].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(18 + i * 16, 16, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    const activeAccent = MODES.find((m) => m.id === mode)?.color || '#00E5FF';
    if (mode === 'wireframe') {
      ctx.strokeStyle = 'rgba(100,216,255,0.6)';
      ctx.lineWidth = 2;
      ctx.strokeRect(24, 52, 260, 140);
      ctx.strokeRect(300, 52, 188, 140);
      for (let i = 0; i < 3; i++) ctx.strokeRect(24 + i * 160, 212, 144, 82);
    } else {
      const grad = ctx.createLinearGradient(0, 32, 512, 320);
      grad.addColorStop(0, '#071426');
      grad.addColorStop(1, '#001C38');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 32, 512, 288);

      ctx.fillStyle = activeAccent;
      ctx.fillRect(32, 66, 90, 10);
      ctx.fillStyle = '#F8FAFC';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(mode === 'ecommerce' ? 'STOREFRONT OS' : mode === '3d' ? 'DIGITAL WORLDS' : 'CERTWINX WEB', 32, 114);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '13px sans-serif';
      ctx.fillText('Responsive • Fast • SEO-Ready • Custom Built', 32, 140);

      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(32 + i * 154, 178, 140, 106);
        ctx.fillStyle = activeAccent;
        ctx.fillRect(46 + i * 154, 194, 44, 6);
        ctx.fillStyle = 'rgba(221,235,255,0.4)';
        ctx.fillRect(46 + i * 154, 214, 108, 8);
        ctx.fillRect(46 + i * 154, 232, 82, 8);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }, [mode]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.06;
    }
    if (lidRef.current) {
      const targetAngle = THREE.MathUtils.lerp(Math.PI / 2, -0.28, openAmount);
      lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, targetAngle, 0.08);
    }
  });

  return (
    <group ref={groupRef} rotation={[0.18, -0.35, 0]} scale={0.95}>
      {/* Brushed Aluminum Base */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[3.4, 0.1, 2.25]} />
        <meshStandardMaterial color="#1F2937" metalness={0.92} roughness={0.22} />
      </mesh>
      {/* Keyboard Recess & Keys */}
      <mesh position={[0, 0.006, -0.22]}>
        <boxGeometry args={[2.95, 0.015, 1.25]} />
        <meshStandardMaterial color="#030712" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Trackpad */}
      <mesh position={[0, 0.008, 0.72]}>
        <boxGeometry args={[1.05, 0.01, 0.56]} />
        <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.18} />
      </mesh>
      {/* Hinge Mechanism */}
      <mesh position={[0, 0.02, -1.08]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 2.8, 18]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.95} roughness={0.15} />
      </mesh>
      {/* Hinged Lid */}
      <group ref={lidRef} position={[0, 0.02, -1.08]}>
        <mesh position={[0, 1.08, 0]}>
          <boxGeometry args={[3.4, 2.16, 0.07]} />
          <meshStandardMaterial color="#111827" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Glowing Display Panel */}
        <mesh position={[0, 1.08, 0.04]}>
          <planeGeometry args={[3.16, 1.94]} />
          <meshBasicMaterial map={screenTexture} />
        </mesh>
      </group>
    </group>
  );
}

export default function LaptopScene() {
  const [openAmount, setOpenAmount] = useState(1);
  const [mode, setMode] = useState('ui');

  return (
    <div className="space-y-4">
      <div className="relative h-[340px] sm:h-[400px] rounded-3xl border border-white/10 bg-[#020305] overflow-hidden">
        <WebGLBoundary fallback={<StaticShowcaseFallback title="3D Website Workstation" />}>
          <Suspense fallback={<StaticShowcaseFallback title="Loading 3D Workstation..." />}>
            <Canvas dpr={[1, 1.75]} camera={{ position: [0, 1.4, 5.2], fov: 38 }}>
              <StudioRig intensity={1.1} />
              <LaptopMesh openAmount={openAmount} mode={mode} />
              <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} />
            </Canvas>
          </Suspense>
        </WebGLBoundary>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium border transition-colors ${
                mode === m.id ? 'bg-[#005FFF] border-[#00E5FF] text-white' : 'bg-white/5 border-white/10 text-slate-300'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[11px] text-slate-300">
          <span>Hinge</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={openAmount}
            onChange={(e) => setOpenAmount(Number(e.target.value))}
            className="w-24 accent-[#00E5FF]"
          />
        </label>
      </div>
    </div>
  );
}
