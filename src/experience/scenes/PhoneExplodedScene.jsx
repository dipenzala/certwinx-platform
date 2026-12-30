import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import StudioRig from '../lighting/StudioRig';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';

const APP_DEMOS = ['Ordering', 'Shopping', 'Booking', 'CRM', 'HRMS'];

function ExplodedPhoneMesh({ explode = 0.65, demo = 'Ordering' }) {
  const groupRef = useRef();
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.45) * 0.35 - 0.35;
    }
  });

  const z = (offset) => THREE.MathUtils.lerp(offset * 0.08, offset, explode);

  return (
    <group ref={groupRef} scale={1.15}>
      {/* Layer 1: Optical Front Glass */}
      <mesh position={[0, 0, z(0.95)]}>
        <boxGeometry args={[1.45, 2.95, 0.03]} />
        <meshPhysicalMaterial color="#DDEBFF" transparent opacity={0.28} roughness={0.05} metalness={0.1} clearcoat={1} />
      </mesh>
      {/* Layer 2: OLED Display Panel */}
      <mesh position={[0, 0, z(0.5)]}>
        <boxGeometry args={[1.38, 2.86, 0.04]} />
        <meshStandardMaterial
          color="#071426"
          emissive={demo === 'CRM' ? '#005FFF' : demo === 'Booking' ? '#00A8FF' : '#00E5FF'}
          emissiveIntensity={0.45}
          roughness={0.15}
        />
      </mesh>
      {/* Layer 3: Titanium Outer Chassis Frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 3.0, 0.14]} />
        <meshStandardMaterial color="#334155" metalness={0.94} roughness={0.2} />
      </mesh>
      {/* Side Buttons */}
      <mesh position={[0.78, 0.5, 0]}>
        <boxGeometry args={[0.04, 0.35, 0.05]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.15} />
      </mesh>
      {/* Layer 4: Battery Pack */}
      <mesh position={[-0.12, -0.35, z(-0.55)]}>
        <boxGeometry args={[0.92, 1.38, 0.08]} />
        <meshStandardMaterial color="#0F172A" metalness={0.5} roughness={0.4} emissive="#005FFF" emissiveIntensity={0.18} />
      </mesh>
      {/* Layer 5: Logic PCB Board */}
      <mesh position={[0.25, 0.65, z(-0.55)]}>
        <boxGeometry args={[0.75, 0.92, 0.04]} />
        <meshStandardMaterial color="#00325A" metalness={0.75} roughness={0.3} emissive="#00E5FF" emissiveIntensity={0.25} />
      </mesh>
      {/* Layer 6: Triple Camera Module */}
      <group position={[-0.36, 0.92, z(-1.0)]}>
        <mesh>
          <boxGeometry args={[0.56, 0.62, 0.12]} />
          <meshStandardMaterial color="#111827" metalness={0.92} roughness={0.18} />
        </mesh>
        {[[0.12, 0.14], [-0.12, 0.14], [0, -0.14]].map(([cx, cy], idx) => (
          <mesh key={idx} position={[cx, cy, -0.07]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.06, 20]} />
            <meshStandardMaterial color="#00E5FF" emissive="#00A8FF" emissiveIntensity={0.6} metalness={0.9} roughness={0.1} />
          </mesh>
        ))}
      </group>
      {/* Layer 7: Back Glass Plate */}
      <mesh position={[0, 0, z(-1.15)]}>
        <boxGeometry args={[1.45, 2.95, 0.05]} />
        <meshPhysicalMaterial color="#0B1628" metalness={0.6} roughness={0.14} clearcoat={1} />
      </mesh>
    </group>
  );
}

export default function PhoneExplodedScene() {
  const [explode, setExplode] = useState(0.65);
  const [demo, setDemo] = useState('Ordering');

  return (
    <div className="space-y-4">
      <div className="relative h-[340px] sm:h-[400px] rounded-3xl border border-white/10 bg-[#020305] overflow-hidden">
        <WebGLBoundary fallback={<StaticShowcaseFallback title="Exploded Smartphone Architecture" />}>
          <Suspense fallback={<StaticShowcaseFallback title="Loading 3D Smartphone..." />}>
            <Canvas dpr={[1, 1.75]} camera={{ position: [2.4, 0.8, 5.4], fov: 38 }}>
              <StudioRig intensity={1.15} />
              <ExplodedPhoneMesh explode={explode} demo={demo} />
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
          </Suspense>
        </WebGLBoundary>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {APP_DEMOS.map((d) => (
            <button
              key={d}
              onClick={() => setDemo(d)}
              className={`px-3 py-1 rounded-full text-[11px] font-medium border ${
                demo === d ? 'bg-[#005FFF] border-[#00E5FF] text-white' : 'bg-white/5 border-white/10 text-slate-300'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[11px] text-slate-300">
          <span>Explode View</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={explode}
            onChange={(e) => setExplode(Number(e.target.value))}
            className="w-24 accent-[#00E5FF]"
          />
        </label>
      </div>
    </div>
  );
}
