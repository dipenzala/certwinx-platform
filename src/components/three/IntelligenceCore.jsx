import React, { Component, Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useMotion } from '../../context/ThemeMotionContext';

const SERVICE_NODES = [
  { id: 'ai', label: 'AI Core', angle: 0, color: '#00E5FF' },
  { id: 'web', label: 'Web', angle: (Math.PI * 2) / 9, color: '#008CFF' },
  { id: 'app', label: 'Mobile', angle: ((Math.PI * 2) / 9) * 2, color: '#64D8FF' },
  { id: 'software', label: 'Software', angle: ((Math.PI * 2) / 9) * 3, color: '#174BFF' },
  { id: 'cloud', label: 'Cloud', angle: ((Math.PI * 2) / 9) * 4, color: '#00E5FF' },
  { id: 'server', label: 'Servers', angle: ((Math.PI * 2) / 9) * 5, color: '#CBD5E1' },
  { id: 'marketing', label: 'Analytics', angle: ((Math.PI * 2) / 9) * 6, color: '#008CFF' },
  { id: 'video', label: 'Creative', angle: ((Math.PI * 2) / 9) * 7, color: '#64D8FF' },
  { id: 'security', label: 'Security', angle: ((Math.PI * 2) / 9) * 8, color: '#174BFF' },
];

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function OrbitObject({ node, activeId, onSelect, radius }) {
  const ref = useRef();
  const isActive = activeId === node.id;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() * 0.22 + node.angle;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
    ref.current.position.y = Math.sin(t * 2) * 0.38;
    ref.current.rotation.y += isActive ? 0.025 : 0.008;
    const s = isActive ? 1.38 : 0.92;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.1);
  });

  const renderShape = () => {
    switch (node.id) {
      case 'web': // Laptop silhouette
        return (
          <group>
            <mesh position={[0, 0.06, -0.06]}>
              <boxGeometry args={[0.38, 0.24, 0.025]} />
              <meshStandardMaterial color="#0F172A" metalness={0.85} roughness={0.2} emissive={node.color} emissiveIntensity={isActive ? 0.8 : 0.25} />
            </mesh>
            <mesh position={[0, -0.07, 0.05]} rotation={[-0.2, 0, 0]}>
              <boxGeometry args={[0.38, 0.02, 0.26]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.25} />
            </mesh>
          </group>
        );
      case 'app': // Smartphone silhouette
        return (
          <mesh>
            <boxGeometry args={[0.2, 0.38, 0.03]} />
            <meshStandardMaterial color="#071426" metalness={0.9} roughness={0.18} emissive={node.color} emissiveIntensity={isActive ? 0.9 : 0.3} />
          </mesh>
        );
      case 'security': // Octahedral Shield
        return (
          <mesh>
            <octahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color={node.color} metalness={0.7} roughness={0.2} emissive={node.color} emissiveIntensity={isActive ? 0.8 : 0.3} />
          </mesh>
        );
      case 'marketing': // Ascending mini bars
        return (
          <group>
            {[-0.1, 0, 0.1].map((x, i) => (
              <mesh key={x} position={[x, (i + 1) * 0.05 - 0.1, 0]}>
                <boxGeometry args={[0.065, 0.12 + i * 0.1, 0.065]} />
                <meshStandardMaterial color={i % 2 === 0 ? '#00E5FF' : '#CBD5E1'} metalness={0.8} roughness={0.2} emissive={node.color} emissiveIntensity={isActive ? 0.7 : 0.2} />
              </mesh>
            ))}
          </group>
        );
      case 'video': // Camera Lens
        return (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.16, 0.18, 0.16, 20]} />
            <meshStandardMaterial color="#0B1628" metalness={0.92} roughness={0.15} emissive={node.color} emissiveIntensity={isActive ? 0.7 : 0.25} />
          </mesh>
        );
      case 'cloud': // Layered Cloud Cluster
        return (
          <group>
            <mesh position={[0, 0.03, 0]}>
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.4} roughness={0.25} emissive={node.color} emissiveIntensity={isActive ? 0.65 : 0.2} />
            </mesh>
            <mesh position={[-0.13, -0.02, 0]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.4} roughness={0.3} />
            </mesh>
            <mesh position={[0.13, -0.02, 0]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial color="#64D8FF" metalness={0.4} roughness={0.25} />
            </mesh>
          </group>
        );
      case 'server': // Server Rack
        return (
          <group>
            {[0.1, 0, -0.1].map((y) => (
              <mesh key={y} position={[0, y, 0]}>
                <boxGeometry args={[0.26, 0.07, 0.18]} />
                <meshStandardMaterial color="#0F172A" metalness={0.85} roughness={0.25} emissive="#008CFF" emissiveIntensity={isActive ? 0.6 : 0.18} />
              </mesh>
            ))}
          </group>
        );
      default: // AI Core & Software Interface
        return (
          <mesh>
            <icosahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial color={node.color} wireframe emissive={node.color} emissiveIntensity={isActive ? 1.1 : 0.45} />
          </mesh>
        );
    }
  };

  return (
    <group
      ref={ref}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(node.id);
      }}
    >
      {renderShape()}
    </group>
  );
}

function IntelligenceEngineScene({ activeService, onSelectService, pointer, density = 1, speed = 1 }) {
  const rootRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const coreRef = useRef();

  const starCount = useMemo(() => Math.round(90 * density), [density]);

  useFrame((state, delta) => {
    const dt = delta * speed;
    if (rootRef.current) {
      rootRef.current.rotation.y += (pointer.x * 0.45 - rootRef.current.rotation.y) * 0.05;
      rootRef.current.rotation.x += (-pointer.y * 0.25 - rootRef.current.rotation.x) * 0.05;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.25;
      coreRef.current.rotation.x += dt * 0.12;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.35;
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x += dt * 0.22;
      ring2Ref.current.rotation.y -= dt * 0.18;
    }
    if (ring3Ref.current) ring3Ref.current.rotation.z -= dt * 0.14;
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 5]} intensity={1.8} color="#F8FAFC" />
      <pointLight position={[-4, -2, 3]} intensity={2.2} color="#008CFF" />
      <pointLight position={[3, 2, -2]} intensity={2.0} color="#00E5FF" />

      <group ref={rootRef}>
        <Float speed={1.6 * speed} rotationIntensity={0.22} floatIntensity={0.45}>
          {/* Central Dark Chrome Sphere */}
          <mesh ref={coreRef}>
            <icosahedronGeometry args={[0.92, 4]} />
            <meshPhysicalMaterial
              color="#071426"
              metalness={0.95}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.08}
              emissive="#008CFF"
              emissiveIntensity={0.24}
            />
          </mesh>

          {/* Inner Holographic Wire Shell */}
          <mesh scale={1.08}>
            <icosahedronGeometry args={[0.92, 2]} />
            <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.3} />
          </mesh>

          {/* Layered Glass & Metallic Rings */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 2.2, 0.2, 0]}>
            <torusGeometry args={[1.48, 0.032, 16, 100]} />
            <meshStandardMaterial color="#00E5FF" metalness={0.8} roughness={0.18} emissive="#008CFF" emissiveIntensity={0.65} />
          </mesh>
          <mesh ref={ring2Ref} rotation={[Math.PI / 3.2, -0.5, 0.3]}>
            <torusGeometry args={[1.78, 0.022, 16, 100]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.92} roughness={0.15} />
          </mesh>
          <mesh ref={ring3Ref} rotation={[0.45, 0.15, 0]}>
            <torusGeometry args={[2.12, 0.012, 12, 120]} />
            <meshBasicMaterial color="#64D8FF" transparent opacity={0.45} />
          </mesh>

          {/* Subtle ascending energy bars echoing original CertWinX logo */}
          <group position={[0, -0.32, 0.98]} scale={0.26}>
            {[-0.9, -0.3, 0.3, 0.9].map((x, i) => (
              <mesh key={x} position={[x, (i === 3 ? 0.65 : i * 0.28 + 0.25), 0]}>
                <boxGeometry args={[0.38, i === 3 ? 1.5 : 0.65 + i * 0.55, 0.22]} />
                <meshStandardMaterial
                  color={i % 2 === 0 ? '#008CFF' : '#CBD5E1'}
                  metalness={0.9}
                  roughness={0.18}
                  emissive={i % 2 === 0 ? '#00E5FF' : '#000000'}
                  emissiveIntensity={i % 2 === 0 ? 0.45 : 0}
                />
              </mesh>
            ))}
          </group>
        </Float>

        {/* 9 Orbiting Service Objects */}
        {SERVICE_NODES.map((node) => (
          <OrbitObject
            key={node.id}
            node={node}
            activeId={activeService}
            onSelect={onSelectService}
            radius={2.55}
          />
        ))}

        {/* Controlled orbital particles */}
        <Sparkles
          count={Math.max(20, starCount)}
          scale={[6.5, 4.5, 6.5]}
          size={1.6}
          speed={0.35 * speed}
          color="#64D8FF"
          opacity={0.55}
        />
      </group>
    </>
  );
}

function StaticFallback({ activeService }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#071426]/60 overflow-hidden p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,140,255,0.22),transparent_65%)]" />
      <img
        src="/certwinx-logo-512.webp"
        onError={(e) => {
          e.currentTarget.src = '/certwinx-logo.png';
        }}
        alt="CertWinX Intelligence Core"
        className="relative z-10 h-44 sm:h-56 w-auto object-contain drop-shadow-[0_0_40px_rgba(0,140,255,0.45)] animate-float-slow"
      />
      <span className="relative z-10 mt-4 font-mono-tech text-[10px] tracking-[0.22em] uppercase text-cyanx-soft">
        Focus: {activeService?.toUpperCase() || 'AI CORE'}
      </span>
    </div>
  );
}

export default function IntelligenceCore({ activeService = 'ai', onSelectService }) {
  const { motionLevel, settings } = useMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const shouldUseWebGL = motionLevel >= 1;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({ x, y });
  };

  if (!shouldUseWebGL) {
    return <StaticFallback activeService={activeService} />;
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative w-full h-[360px] sm:h-[460px] lg:h-[540px] cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D CertWinX Digital Intelligence Engine"
    >
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,140,255,0.18),transparent_62%)] blur-2xl" />
      <WebGLErrorBoundary fallback={<StaticFallback activeService={activeService} />}>
        <Suspense fallback={<StaticFallback activeService={activeService} />}>
          <Canvas
            dpr={motionLevel === 1 ? [1, 1.25] : [1, 2]}
            camera={{ position: [0, 0.35, 6.4], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <IntelligenceEngineScene
              activeService={activeService}
              onSelectService={onSelectService}
              pointer={pointer}
              density={motionLevel === 1 ? 0.45 : settings.particleDensity}
              speed={settings.animationSpeed}
            />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}

export { SERVICE_NODES };
