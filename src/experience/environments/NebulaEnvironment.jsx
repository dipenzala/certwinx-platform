import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import LivingX from '../models/LivingX';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';
import { useMotion } from '../../context/ThemeMotionContext';
import {
  NEBULA_VERT,
  NEBULA_FRAG,
  WATER_VERT,
  WATER_FRAG,
} from '../shaders/supernovaShaders';

function NebulaBackdrop({ pointer }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: NEBULA_VERT,
        fragmentShader: NEBULA_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
        },
        depthWrite: false,
      }),
    []
  );
  useFrame((state) => {
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    mat.uniforms.uPointer.value.lerp(new THREE.Vector2(pointer.x, pointer.y), 0.04);
  });
  return (
    <mesh position={[0, 0.8, -8]} material={mat}>
      <planeGeometry args={[32, 18]} />
    </mesh>
  );
}

function MultiDepthStars({ count = 1400 }) {
  const ref = useRef();
  const [pos, colors] = useMemo(() => {
    const p = new Float32Array(count * 3);
    const c = new Float32Array(count * 3);
    const palette = [new THREE.Color('#FFFFFF'), new THREE.Color('#64D8FF'), new THREE.Color('#008CFF'), new THREE.Color('#CBD5E1')];
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 26;
      p[i * 3 + 1] = (Math.random() - 0.25) * 14;
      p[i * 3 + 2] = -7 + Math.random() * 11;
      const col = palette[i % palette.length];
      c[i * 3] = col.r;
      c[i * 3 + 1] = col.g;
      c[i * 3 + 2] = col.b;
    }
    return [p, c];
  }, [count]);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.getElapsedTime() * 0.015;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.042} vertexColors transparent opacity={0.82} sizeAttenuation />
    </points>
  );
}

function DistantArchitecture() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.getElapsedTime() * 0.035;
  });
  return (
    <group ref={ref} position={[0, 0.7, -3.6]}>
      <mesh rotation={[0.18, 0.2, 0]}>
        <torusGeometry args={[3.9, 0.035, 10, 120]} />
        <meshStandardMaterial color="#64D8FF" emissive="#005FFF" emissiveIntensity={0.6} metalness={0.9} roughness={0.2} transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[-0.35, 0.1, 0.5]}>
        <torusGeometry args={[4.6, 0.018, 8, 120]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function VolumetricGodRays() {
  return (
    <group position={[0.4, 2.2, -2.8]}>
      {[-0.45, 0, 0.45].map((ang, i) => (
        <mesh key={i} rotation={[0, 0, ang]}>
          <coneGeometry args={[1.4 + i * 0.35, 9, 24, 1, true]} />
          <meshBasicMaterial
            color={i === 1 ? '#00E5FF' : '#005FFF'}
            transparent
            opacity={0.055}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

function ReflectiveWater({ pointer, pulse }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: WATER_VERT,
        fragmentShader: WATER_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uPulse: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
      }),
    []
  );
  useFrame((state) => {
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    mat.uniforms.uPointer.value.lerp(new THREE.Vector2(pointer.x, -pointer.y), 0.08);
    mat.uniforms.uPulse.value = THREE.MathUtils.lerp(mat.uniforms.uPulse.value, pulse, 0.1);
  });
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.65, 0]} material={mat}>
      <planeGeometry args={[26, 18, 96, 72]} />
    </mesh>
  );
}

export default function NebulaEnvironment({ melt = 0.25, onPulseTrigger }) {
  const { motionLevel, isMobile } = useMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [pulse, setPulse] = useState(0);
  const wrapRef = useRef(null);

  const handleMove = (e) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    setPointer({
      x: ((e.clientX - r.left) / r.width) * 2 - 1,
      y: -(((e.clientY - r.top) / r.height) * 2 - 1),
    });
  };

  const triggerPulse = () => {
    setPulse(1);
    onPulseTrigger?.();
    setTimeout(() => setPulse(0), 650);
  };

  if (motionLevel === 0) {
    return (
      <StaticShowcaseFallback
        title="CertWinX — Liquid Titanium X"
        subtitle="Real-time WebGL supernova paused in Reduced Motion mode."
      />
    );
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onClick={triggerPulse}
      className="relative w-full h-full min-h-[640px] lg:min-h-screen cursor-pointer"
      aria-label="Interactive 10-layer Nebula & Liquid Titanium Living X Hero"
    >
      <WebGLBoundary fallback={<StaticShowcaseFallback title="CertWinX Living X" />}>
        <Suspense fallback={<div className="w-full h-full bg-[#020510]" />}>
          <Canvas
            dpr={isMobile ? [1, 1.35] : [1, 1.8]}
            camera={{ position: [isMobile ? 0 : -1.0, 0.35, isMobile ? 6.6 : 5.5], fov: 42 }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            <color attach="background" args={['#02040a']} />
            <ambientLight intensity={0.45} />
            <directionalLight position={[5, 7, 5]} intensity={2.4} color="#DDEBFF" />
            <directionalLight position={[-5, 2, -2]} intensity={1.5} color="#00A8FF" />
            <pointLight position={[0, 0.5, 2.5]} intensity={2.2} color="#00E5FF" distance={9} />

            {/* Layers 01–04: Nebula, Stars, God Rays, Distant Orbital Architecture */}
            <NebulaBackdrop pointer={pointer} />
            <MultiDepthStars count={isMobile ? 600 : 1500} />
            <VolumetricGodRays />
            <DistantArchitecture />

            {/* Layer 06–07: Liquid Titanium Living X (offset right on desktop for typography) */}
            <group position={[isMobile ? 0 : 1.35, isMobile ? -0.2 : 0.05, 0]} scale={isMobile ? 0.78 : 1.0}>
              <LivingX pointer={pointer} melt={melt} pulse={pulse} />
            </group>

            {/* Layer 08: Interactive Reflective Liquid Water Surface */}
            <ReflectiveWater pointer={pointer} pulse={pulse} />
          </Canvas>
        </Suspense>
      </WebGLBoundary>
    </div>
  );
}
