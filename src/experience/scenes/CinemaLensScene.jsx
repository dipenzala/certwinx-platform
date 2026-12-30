import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import StudioRig from '../lighting/StudioRig';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';

function CinemaLensMesh({ aperture = 0.7 }) {
  const ringRef = useRef();
  const bladeGroupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z = Math.sin(t * 0.4) * 0.25;
    }
    if (bladeGroupRef.current) {
      bladeGroupRef.current.rotation.z = t * 0.12;
    }
  });

  const blades = Array.from({ length: 8 }, (_, i) => i);

  return (
    <group rotation={[0.18, -0.35, 0]} scale={1.15}>
      {/* Outer anodized barrel */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.25, 1.32, 1.4, 48, 1, true]} />
        <meshStandardMaterial color="#111827" metalness={0.94} roughness={0.22} side={2} />
      </mesh>
      {/* Metallic Focus Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.25]}>
        <torusGeometry args={[1.28, 0.08, 16, 64]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.96} roughness={0.18} />
      </mesh>
      {/* Glowing Calibration Ring */}
      <mesh position={[0, 0, 0.71]}>
        <torusGeometry args={[1.12, 0.02, 12, 64]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00A8FF" emissiveIntensity={1.6} />
      </mesh>
      {/* Inner Aperture Blades */}
      <group ref={bladeGroupRef} position={[0, 0, 0.2]}>
        {blades.map((b) => {
          const ang = (b / 8) * Math.PI * 2;
          const dist = 0.25 + aperture * 0.55;
          return (
            <mesh
              key={b}
              position={[Math.cos(ang) * dist, Math.sin(ang) * dist, 0]}
              rotation={[0, 0, ang + 0.5]}
            >
              <boxGeometry args={[0.72, 0.24, 0.03]} />
              <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.3} />
            </mesh>
          );
        })}
      </group>
      {/* Front Optical Glass Element */}
      <mesh position={[0, 0, 0.62]}>
        <sphereGeometry args={[0.98, 32, 20, 0, Math.PI * 2, 0, 0.8]} />
        <meshPhysicalMaterial color="#64D8FF" transmission={0.85} roughness={0.05} metalness={0.1} clearcoat={1} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

export default function CinemaLensScene() {
  const [aperture, setAperture] = useState(0.75);

  return (
    <div className="space-y-4">
      <div className="relative h-[340px] sm:h-[400px] rounded-3xl border border-white/10 bg-[#020305] overflow-hidden">
        <WebGLBoundary fallback={<StaticShowcaseFallback title="3D Cinema Production Lens" />}>
          <Suspense fallback={<StaticShowcaseFallback title="Loading 3D Lens..." />}>
            <Canvas dpr={[1, 1.75]} camera={{ position: [0.5, 0.3, 4.3], fov: 38 }}>
              <StudioRig intensity={1.2} />
              <CinemaLensMesh aperture={aperture} />
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
          </Suspense>
        </WebGLBoundary>
      </div>
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span className="font-mono-tech text-[10px] uppercase text-cyanx">Interactive Aperture Iris</span>
        <input
          type="range"
          min="0.1"
          max="1"
          step="0.02"
          value={aperture}
          onChange={(e) => setAperture(Number(e.target.value))}
          className="w-36 accent-[#00E5FF]"
        />
      </div>
    </div>
  );
}
