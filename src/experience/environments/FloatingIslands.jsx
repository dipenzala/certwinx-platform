import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';

function CloudPlatformRig() {
  const ref = useRef();
  const shieldRef = useRef();
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) ref.current.position.y = Math.sin(t * 0.9) * 0.14;
    if (shieldRef.current) shieldRef.current.rotation.y += delta * 0.35;
  });

  return (
    <group>
      {/* Floating Cloud Discs */}
      {[[-2.6, -1.2, -1.5, 1.4], [2.4, -1.0, -2.0, 1.7], [0, -1.5, -0.5, 2.2], [-1.6, -0.8, 1.2, 1.1], [2.0, -1.3, 1.1, 1.3]].map(([x, y, z, s], i) => (
        <mesh key={i} position={[x, y, z]} scale={[s, 0.25, s]}>
          <sphereGeometry args={[1, 18, 12]} />
          <meshStandardMaterial color="#102542" emissive="#003E80" emissiveIntensity={0.22} transparent opacity={0.78} roughness={0.9} />
        </mesh>
      ))}

      {/* Central Floating Server Island */}
      <group ref={ref} position={[0, -0.1, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[1.65, 1.15, 0.35, 8]} />
          <meshPhysicalMaterial color="#071426" metalness={0.85} roughness={0.25} clearcoat={0.7} />
        </mesh>
        {/* Server Racks */}
        {[-0.65, 0, 0.65].map((x, idx) => (
          <group key={idx} position={[x, 0.42, 0]}>
            <mesh>
              <boxGeometry args={[0.42, 1.12, 0.52]} />
              <meshStandardMaterial color="#0B1E38" metalness={0.88} roughness={0.2} />
            </mesh>
            {[0.25, 0, -0.25].map((ly) => (
              <mesh key={ly} position={[0, ly, 0.27]}>
                <boxGeometry args={[0.28, 0.045, 0.02]} />
                <meshBasicMaterial color="#00E5FF" />
              </mesh>
            ))}
          </group>
        ))}

        {/* Holographic Security Shield Dome */}
        <mesh ref={shieldRef} position={[0, 0.3, 0]}>
          <icosahedronGeometry args={[1.85, 1]} />
          <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.26} />
        </mesh>
      </group>
    </group>
  );
}

export default function FloatingIslands() {
  return (
    <div className="h-[360px] sm:h-[440px] rounded-3xl overflow-hidden border border-[#00E5FF]/25 bg-gradient-to-b from-[#040B1A] via-[#071833] to-[#02050D] relative">
      <WebGLBoundary fallback={<StaticShowcaseFallback title="Cloud Infrastructure & Security" />}>
        <Suspense fallback={<StaticShowcaseFallback title="Loading Cloud Platforms..." />}>
          <Canvas dpr={[1, 1.6]} camera={{ position: [0, 1.4, 5.2], fov: 42 }}>
            <fog attach="fog" args={['#040B1A', 5, 14]} />
            <ambientLight intensity={0.65} />
            <directionalLight position={[4, 6, 4]} intensity={1.9} color="#DDEBFF" />
            <pointLight position={[0, 1.5, 2]} intensity={2} color="#00E5FF" />
            <CloudPlatformRig />
          </Canvas>
        </Suspense>
      </WebGLBoundary>
      <div className="pointer-events-none absolute bottom-3 left-4 font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-cyanx">
        AWS · Azure · GCP · Security Shield · Zero-Trust Architecture
      </div>
    </div>
  );
}
