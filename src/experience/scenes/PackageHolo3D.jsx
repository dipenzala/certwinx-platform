import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import StudioRig from '../lighting/StudioRig';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';

/**
 * 3D Holographic Package Product Models:
 * starter -> crystal cube
 * business -> layered tech structure
 * premium -> rotating intelligence reactor
 * elite -> metallic energy core
 * enterprise -> interconnected digital ecosystem
 */
function PackageArtifact({ tier = 'starter' }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.012;
    ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.6) * 0.14;
  });

  if (tier === 'starter') {
    return (
      <group ref={ref}>
        <mesh>
          <boxGeometry args={[1.45, 1.45, 1.45]} />
          <meshPhysicalMaterial color="#64D8FF" transmission={0.65} roughness={0.08} metalness={0.15} clearcoat={1} transparent opacity={0.8} />
        </mesh>
        <mesh scale={0.7}>
          <boxGeometry args={[1.45, 1.45, 1.45]} />
          <meshStandardMaterial color="#00E5FF" wireframe emissive="#008CFF" emissiveIntensity={1.2} />
        </mesh>
      </group>
    );
  }
  if (tier === 'business') {
    return (
      <group ref={ref}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, (i - 1) * 0.56, 0]}>
            <cylinderGeometry args={[1.1 - i * 0.14, 1.1 - i * 0.14, 0.28, 6]} />
            <meshStandardMaterial color={i === 1 ? '#008CFF' : '#CBD5E1'} metalness={0.9} roughness={0.2} emissive="#005FFF" emissiveIntensity={i === 1 ? 0.65 : 0.15} />
          </mesh>
        ))}
      </group>
    );
  }
  if (tier === 'premium') {
    return (
      <group ref={ref}>
        <mesh>
          <torusKnotGeometry args={[0.72, 0.2, 96, 16]} />
          <meshStandardMaterial color="#00A8FF" metalness={0.9} roughness={0.16} emissive="#005FFF" emissiveIntensity={0.6} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.38, 0.03, 12, 64]} />
          <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.8} />
        </mesh>
      </group>
    );
  }
  if (tier === 'elite') {
    return (
      <group ref={ref}>
        <mesh>
          <icosahedronGeometry args={[0.85, 2]} />
          <meshPhysicalMaterial color="#111827" metalness={0.96} roughness={0.12} clearcoat={1} emissive="#008CFF" emissiveIntensity={0.45} />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.28, 0.05, 16, 64]} />
          <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.7} />
        </mesh>
        <mesh rotation={[-Math.PI / 3, 0.5, 0]}>
          <torusGeometry args={[1.46, 0.03, 12, 64]} />
          <meshStandardMaterial color="#DDEBFF" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>
    );
  }
  // Enterprise interconnected ecosystem
  return (
    <group ref={ref}>
      <mesh>
        <dodecahedronGeometry args={[0.75, 0]} />
        <meshStandardMaterial color="#005FFF" metalness={0.92} roughness={0.18} emissive="#00E5FF" emissiveIntensity={0.75} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const ang = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(ang) * 1.45, Math.sin(ang * 2) * 0.35, Math.sin(ang) * 1.45]}>
            <octahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#DDEBFF" metalness={0.9} roughness={0.2} emissive="#00A8FF" emissiveIntensity={0.5} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function PackageHolo3D({ tier = 'starter' }) {
  return (
    <div className="relative h-[220px] sm:h-[260px] w-full rounded-2xl border border-white/10 bg-[#020305] overflow-hidden">
      <WebGLBoundary fallback={<StaticShowcaseFallback title={tier.toUpperCase()} />}>
        <Suspense fallback={<StaticShowcaseFallback title="Loading 3D Artifact..." />}>
          <Canvas dpr={[1, 1.65]} camera={{ position: [0, 0.8, 4.2], fov: 38 }}>
            <StudioRig intensity={1.15} />
            <PackageArtifact tier={tier} />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </Suspense>
      </WebGLBoundary>
    </div>
  );
}
