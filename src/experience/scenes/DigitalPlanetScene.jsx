import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useMotion } from '../../context/ThemeMotionContext';
import { getQualityProfile } from '../core/QualityManager';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';
import StudioRig from '../lighting/StudioRig';
import {
  PLANET_ATMOS_VERTEX,
  PLANET_ATMOS_FRAGMENT,
  CIRCUIT_SHELL_VERTEX,
  CIRCUIT_SHELL_FRAGMENT,
} from '../shaders/advancedShaders';

export const PLANET_LAYERS = [
  { id: 'all', label: 'All 5 Layers' },
  { id: 'atmosphere', label: '01 Atmosphere' },
  { id: 'surface', label: '02 Tech Surface' },
  { id: 'mechanism', label: '03 Mechanism' },
  { id: 'core', label: '04 AI Core' },
  { id: 'brand', label: '05 CertWinX Motif' },
];

function DigitalPlanetRig({ activeLayer = 'all', pointer = { x: 0, y: 0 }, particleCount = 1200 }) {
  const rootRef = useRef();
  const mechRingA = useRef();
  const mechRingB = useRef();
  const coreRef = useRef();
  const satRef = useRef();
  const vehicleRef = useRef();

  const show = (id) => activeLayer === 'all' || activeLayer === id;

  // Starfield / cosmic dust around planet
  const stars = useMemo(() => {
    const count = Math.min(particleCount, 1800);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 5.2;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.cos(p);
      pos[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
    }
    return pos;
  }, [particleCount]);

  // Surface city towers distributed on Fibonacci sphere
  const surfaceTowers = useMemo(() => {
    const arr = [];
    const n = 42;
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phi * i;
      const dir = new THREE.Vector3(Math.cos(theta) * rad, y, Math.sin(theta) * rad);
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      const h = 0.14 + (i % 5) * 0.055;
      const w = 0.055 + (i % 3) * 0.015;
      arr.push({ pos: dir.clone().multiplyScalar(1.42 + h / 2), quat, h, w, color: i % 3 === 0 ? '#00E5FF' : '#008CFF' });
    }
    return arr;
  }, []);

  // Shader uniforms
  const atmosMat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: PLANET_ATMOS_VERTEX,
    fragmentShader: PLANET_ATMOS_FRAGMENT,
    uniforms: {
      uColor: { value: new THREE.Color('#00E5FF') },
      uIntensity: { value: 1.05 },
      uTime: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  }), []);

  const circuitMat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: CIRCUIT_SHELL_VERTEX,
    fragmentShader: CIRCUIT_SHELL_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uBaseColor: { value: new THREE.Color('#001C38') },
      uPulseColor: { value: new THREE.Color('#00E5FF') },
    },
    transparent: true,
    side: THREE.DoubleSide,
  }), []);

  // Orbital Growth Arrow path (Layer 05)
  const arrowCurve = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 32; i++) {
      const a = -0.8 + (i / 32) * Math.PI * 1.45;
      pts.push(new THREE.Vector3(Math.cos(a) * 2.18, Math.sin(a) * 0.95 + (i / 32) * 0.65 - 0.3, Math.sin(a) * 1.72));
    }
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    atmosMat.uniforms.uTime.value = t;
    circuitMat.uniforms.uTime.value = t;
    if (rootRef.current) {
      rootRef.current.rotation.y += delta * 0.14;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, pointer.y * 0.25, 0.04);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, -pointer.x * 0.12, 0.04);
    }
    if (mechRingA.current) mechRingA.current.rotation.z += delta * 0.42;
    if (mechRingB.current) mechRingB.current.rotation.x -= delta * 0.36;
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.55;
      const s = 1 + Math.sin(t * 2.4) * 0.04;
      coreRef.current.scale.setScalar(s);
    }
    if (satRef.current) satRef.current.rotation.y = t * 0.45;
    if (vehicleRef.current) vehicleRef.current.rotation.x = t * 0.6;
  });

  return (
    <group ref={rootRef}>
      {/* LAYER 04 — Central Luminous AI Intelligence Core & Neural Lattice */}
      {show('core') && (
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[0.72, 2]} />
            <meshStandardMaterial color="#005FFF" emissive="#00E5FF" emissiveIntensity={1.6} roughness={0.18} metalness={0.5} />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshBasicMaterial color="#64D8FF" wireframe transparent opacity={0.55} />
          </mesh>
        </group>
      )}

      {/* LAYER 03 — Internal Rotating Mechanical Rings & Conduits */}
      {show('mechanism') && (
        <group>
          <mesh ref={mechRingA} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.18, 0.045, 12, 64]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.92} roughness={0.2} emissive="#005FFF" emissiveIntensity={0.35} />
          </mesh>
          <mesh ref={mechRingB} rotation={[0.6, 0.2, 0]}>
            <torusGeometry args={[1.28, 0.032, 10, 64]} />
            <meshStandardMaterial color="#008CFF" metalness={0.9} roughness={0.22} emissive="#00E5FF" emissiveIntensity={0.6} />
          </mesh>
        </group>
      )}

      {/* LAYER 02 — Technology Surface: Circuit Shell, Towers, Highways & Autonomous Pods */}
      {show('surface') && (
        <group>
          <mesh material={circuitMat}>
            <sphereGeometry args={[1.42, 48, 36]} />
          </mesh>
          <mesh>
            <sphereGeometry args={[1.38, 32, 24]} />
            <meshPhysicalMaterial color="#030712" metalness={0.9} roughness={0.24} clearcoat={0.85} transparent opacity={activeLayer === 'mechanism' || activeLayer === 'core' ? 0.15 : 0.88} />
          </mesh>
          {surfaceTowers.map((tw, idx) => (
            <mesh key={idx} position={tw.pos} quaternion={tw.quat}>
              <boxGeometry args={[tw.w, tw.h, tw.w]} />
              <meshStandardMaterial color="#071426" emissive={tw.color} emissiveIntensity={0.85} metalness={0.8} roughness={0.2} />
            </mesh>
          ))}
          {/* Autonomous Light Pods Orbiting Surface Highways */}
          <group ref={vehicleRef}>
            {[0, 2.1, 4.2].map((a) => (
              <mesh key={a} position={[Math.cos(a) * 1.62, Math.sin(a) * 1.62, 0]}>
                <sphereGeometry args={[0.045, 10, 10]} />
                <meshBasicMaterial color="#00E5FF" />
              </mesh>
            ))}
          </group>
        </group>
      )}

      {/* LAYER 05 — CertWinX Brand Motif: 3D Metallic X Core + Supporting Cradle + Orbital Growth Arrow */}
      {show('brand') && (
        <group>
          {/* Central 3D X Energy Generator */}
          <group position={[0, 0, 1.52]} scale={0.5}>
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.16, 0.92, 0.12]} />
              <meshStandardMaterial color="#008CFF" emissive="#00E5FF" emissiveIntensity={1.3} metalness={0.9} roughness={0.18} />
            </mesh>
            <mesh rotation={[0, 0, -Math.PI / 4]}>
              <boxGeometry args={[0.16, 0.92, 0.12]} />
              <meshStandardMaterial color="#DDEBFF" emissive="#00A8FF" emissiveIntensity={0.9} metalness={0.92} roughness={0.16} />
            </mesh>
          </group>
          {/* Symbolic Supporting Cradle Arc beneath Planet */}
          <mesh position={[0, -0.35, 0]} rotation={[0.18, 0, Math.PI]}>
            <torusGeometry args={[1.95, 0.055, 12, 64, Math.PI * 0.92]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.18} emissive="#005FFF" emissiveIntensity={0.4} />
          </mesh>
          {/* Dynamic Orbital Growth Arrow */}
          <mesh>
            <tubeGeometry args={[arrowCurve, 48, 0.032, 8, false]} />
            <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.4} metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={arrowCurve.getPoint(1)} rotation={[0.2, 0.6, -0.5]}>
            <coneGeometry args={[0.11, 0.28, 12]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#00E5FF" emissiveIntensity={1.8} />
          </mesh>
        </group>
      )}

      {/* LAYER 01 — Outer Atmosphere Fresnel Shell, Satellites & Cosmic Dust */}
      {show('atmosphere') && (
        <group>
          <mesh material={atmosMat}>
            <sphereGeometry args={[1.82, 48, 36]} />
          </mesh>
          <group ref={satRef}>
            <mesh rotation={[Math.PI / 2.2, 0.35, 0]}>
              <torusGeometry args={[2.55, 0.012, 8, 96]} />
              <meshBasicMaterial color="#64D8FF" transparent opacity={0.42} />
            </mesh>
            {[0, Math.PI * 0.66, Math.PI * 1.33].map((ang, i) => (
              <mesh key={i} position={[Math.cos(ang) * 2.55, Math.sin(ang) * 0.4, Math.sin(ang) * 2.55]}>
                <boxGeometry args={[0.12, 0.06, 0.16]} />
                <meshStandardMaterial color="#DDEBFF" emissive="#00E5FF" emissiveIntensity={1.1} metalness={0.9} roughness={0.2} />
              </mesh>
            ))}
          </group>
          <points>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[stars, 3]} />
            </bufferGeometry>
            <pointsMaterial color="#64D8FF" size={0.032} transparent opacity={0.68} sizeAttenuation />
          </points>
        </group>
      )}
    </group>
  );
}

export default function DigitalPlanetScene({ heightClass = 'h-[440px] sm:h-[520px] lg:h-[600px]', showControls = true, compact = false }) {
  const { motionLevel } = useMotion();
  const profile = getQualityProfile(motionLevel);
  const [layer, setLayer] = useState('all');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const wrapRef = useRef(null);

  const handleMove = (e) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    setPointer({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 });
  };

  if (!profile.webglEnabled) {
    return <StaticShowcaseFallback title="CertWinX Mechanical Digital Planet" subtitle="5-layer ecosystem paused in Reduced Motion mode." />;
  }

  return (
    <div className="space-y-3">
      <div
        ref={wrapRef}
        onMouseMove={handleMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className={`relative w-full ${heightClass} rounded-3xl overflow-hidden bg-[#020305] border border-[#00E5FF]/20`}
        aria-label="Interactive 3D Mechanical Digital Planet"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,95,255,0.22),transparent_62%)]" />
        <WebGLBoundary fallback={<StaticShowcaseFallback title="Digital Planet" />}>
          <Suspense fallback={<StaticShowcaseFallback title="Rendering Digital Planet..." />}>
            <Canvas dpr={profile.dpr} camera={{ position: [0, 0.8, compact ? 6.6 : 5.9], fov: 40 }} gl={{ antialias: profile.antialias, alpha: true }}>
              <StudioRig intensity={1.1} />
              <DigitalPlanetRig activeLayer={layer} pointer={pointer} particleCount={profile.particles} />
              <OrbitControls enableZoom={!compact} enablePan={false} enableDamping autoRotate={false} />
            </Canvas>
          </Suspense>
        </WebGLBoundary>
        <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#030712]/80 border border-white/15 font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-cyanx">
          Drag to Orbit · Layer: {layer.toUpperCase()}
        </div>
      </div>

      {showControls && (
        <div className="flex flex-wrap gap-1.5">
          {PLANET_LAYERS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLayer(l.id)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors border ${
                layer === l.id
                  ? 'bg-[#005FFF] border-[#00E5FF]/60 text-white'
                  : 'bg-[#071426]/80 border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
