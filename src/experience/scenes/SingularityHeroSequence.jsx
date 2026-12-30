import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowUpRight, Compass, FlaskConical, Flame, ArrowDown } from 'lucide-react';
import MechanicalX from '../models/MechanicalX';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';
import { useMotion } from '../../context/ThemeMotionContext';
import { NEBULA_VERT, NEBULA_FRAG, WATER_VERT, WATER_FRAG } from '../shaders/supernovaShaders';
import { BLACK_HOLE_VERT, BLACK_HOLE_FRAG, TUNNEL_VERT, TUNNEL_FRAG } from '../shaders/singularityShaders';

const smooth = (edge0, edge1, x) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

function NebulaSky({ pointer, fade = 1 }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: NEBULA_VERT,
        fragmentShader: NEBULA_FRAG,
        uniforms: { uTime: { value: 0 }, uPointer: { value: new THREE.Vector2(0, 0) } },
        depthWrite: false,
        transparent: true,
        opacity: 1,
      }),
    []
  );
  useFrame((state) => {
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    mat.uniforms.uPointer.value.lerp(new THREE.Vector2(pointer.x, pointer.y), 0.04);
  });
  return (
    <mesh position={[0, 0.5, -10]} material={mat} visible={fade > 0.02}>
      <planeGeometry args={[38, 22]} />
    </mesh>
  );
}

function DistantOrbitalRig({ opacity = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.getElapsedTime() * 0.03;
  });
  return (
    <group ref={ref} position={[0.4, 0.35, -4.4]} visible={opacity > 0.04}>
      <mesh rotation={[0.24, 0.16, 0]}>
        <torusGeometry args={[4.2, 0.035, 10, 120]} />
        <meshStandardMaterial color="#64D8FF" emissive="#005FFF" emissiveIntensity={0.55} metalness={0.95} roughness={0.18} transparent opacity={0.45 * opacity} />
      </mesh>
      <mesh rotation={[-0.3, 0.25, 0.5]}>
        <torusGeometry args={[5.1, 0.018, 8, 120]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.28 * opacity} />
      </mesh>
      {/* Subtle Volumetric Light Shafts */}
      {[-0.42, 0.0, 0.42].map((ang, i) => (
        <mesh key={i} position={[0, 1.8, 0.6]} rotation={[0, 0, ang]}>
          <coneGeometry args={[1.5 + i * 0.3, 10, 20, 1, true]} />
          <meshBasicMaterial
            color={i === 1 ? '#00E5FF' : '#005FFF'}
            transparent
            opacity={0.055 * opacity}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

function WaterFloor({ pointer, opacity = 1, pulse = 0 }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: WATER_VERT,
        fragmentShader: WATER_FRAG,
        uniforms: { uTime: { value: 0 }, uPointer: { value: new THREE.Vector2(0, 0) }, uPulse: { value: 0.2 } },
        transparent: true,
        depthWrite: false,
      }),
    []
  );
  useFrame((state) => {
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    mat.uniforms.uPointer.value.lerp(new THREE.Vector2(pointer.x, -pointer.y), 0.08);
    mat.uniforms.uPulse.value = THREE.MathUtils.lerp(mat.uniforms.uPulse.value, 0.2 + pulse * 0.9, 0.09);
  });
  return (
    <group visible={opacity > 0.02}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.7, 0]} material={mat}>
        <planeGeometry args={[30, 20, 96, 72]} />
      </mesh>
      {/* Glowing Reflection Core Pool Directly Beneath Mechanical X */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.4, -1.68, 0]}>
        <circleGeometry args={[2.35, 48]} />
        <meshBasicMaterial color="#00A8FF" transparent opacity={0.14 * opacity} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

function StarField({ count = 1200, progress = 0 }) {
  const ref = useRef();
  const pos = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 26;
      arr[i * 3 + 1] = (Math.random() - 0.45) * 15;
      arr[i * 3 + 2] = -9 + Math.random() * 14;
    }
    return arr;
  }, [count]);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.getElapsedTime() * 0.02 + progress * 1.1;
    }
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#9EE8FF" size={0.04} transparent opacity={0.82} sizeAttenuation />
    </points>
  );
}

function BlackHoleLens({ opacity = 0, scale = 1 }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: BLACK_HOLE_VERT,
        fragmentShader: BLACK_HOLE_FRAG,
        uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );
  useFrame((state) => {
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    mat.uniforms.uOpacity.value = opacity;
  });
  return (
    <mesh position={[0, 0.1, -0.4]} scale={scale} material={mat} visible={opacity > 0.01}>
      <planeGeometry args={[5.8, 5.8]} />
    </mesh>
  );
}

function EnergyTunnel({ opacity = 0 }) {
  const ref = useRef();
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: TUNNEL_VERT,
        fragmentShader: TUNNEL_FRAG,
        uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 } },
        transparent: true,
        side: THREE.BackSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );
  useFrame((state, delta) => {
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    mat.uniforms.uOpacity.value = opacity;
    if (ref.current) ref.current.rotation.z += delta * 0.28;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -2]} material={mat} visible={opacity > 0.01}>
      <cylinderGeometry args={[3.4, 1.4, 16, 40, 20, true]} />
    </mesh>
  );
}

function MiniDigitalCity({ opacity = 0 }) {
  const meshRef = useRef();
  const trafficRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const towers = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 64; i++) {
      const gx = (i % 8) - 3.5;
      const gz = Math.floor(i / 8) - 3.5;
      if (Math.abs(gx) < 0.8 && Math.abs(gz) < 0.8) continue;
      const h = 1.0 + Math.abs(Math.sin(i * 1.7)) * 4.6;
      arr.push({ x: gx * 1.55, z: gz * 1.55 - 2.0, h, w: 0.72 + (i % 3) * 0.14 });
    }
    return arr;
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;
    towers.forEach((t, i) => {
      dummy.position.set(t.x, t.h / 2 - 2.6, t.z);
      dummy.scale.set(t.w, t.h, t.w);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [towers, dummy]);

  useFrame((state) => {
    if (!trafficRef.current) return;
    const t = state.clock.getElapsedTime();
    const kids = trafficRef.current.children;
    for (let i = 0; i < kids.length; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      kids[i].position.x = (((t * (1.8 + (i % 3) * 0.5) * dir + i * 2.4) % 14) + 14) % 14 - 7;
    }
  });

  return (
    <group visible={opacity > 0.02}>
      <instancedMesh ref={meshRef} args={[null, null, towers.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0A2246" emissive="#008CFF" emissiveIntensity={0.68} metalness={0.88} roughness={0.2} transparent opacity={Math.max(0.05, opacity)} />
      </instancedMesh>
      {/* Autonomous Flying Data Vehicles Along City Corridors */}
      <group ref={trafficRef}>
        {[-1.5, -0.3, 0.9, 1.8, 2.5].map((y, i) => (
          <mesh key={i} position={[0, y - 1.2, -3.5 + (i % 3) * 1.4]}>
            <boxGeometry args={[0.45, 0.04, 0.08]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#00E5FF' : '#DDEBFF'} />
          </mesh>
        ))}
      </group>
      <gridHelper args={[28, 28, '#00E5FF', '#0A2850']} position={[0, -2.6, -2]} />
    </group>
  );
}

function SingularityRig({ progress, pointer, melt, pulse, isMobile }) {
  const { camera } = useThree();
  const xGroupRef = useRef();

  // Pure deterministic timeline values from normalized scroll progress ∈ [0, 1]
  const explosion = smooth(0.12, 0.44, progress);
  const blackHoleIn = smooth(0.46, 0.60, progress);
  const blackHoleOut = 1 - smooth(0.70, 0.80, progress);
  const blackHoleOpacity = blackHoleIn * blackHoleOut;

  const tunnelIn = smooth(0.64, 0.74, progress);
  const tunnelOut = 1 - smooth(0.84, 0.94, progress);
  const tunnelOpacity = tunnelIn * tunnelOut;

  const cityOpacity = smooth(0.80, 0.94, progress);
  const waterOpacity = 1 - smooth(0.32, 0.50, progress);
  const xOffset = isMobile ? 0 : THREE.MathUtils.lerp(1.45, 0, smooth(0.08, 0.34, progress));
  const xVisible = progress < 0.72;

  useFrame(() => {
    const camZ =
      progress < 0.48
        ? THREE.MathUtils.lerp(isMobile ? 6.6 : 5.7, 1.55, smooth(0.0, 0.48, progress))
        : progress < 0.80
        ? THREE.MathUtils.lerp(1.55, 0.9, smooth(0.48, 0.80, progress))
        : THREE.MathUtils.lerp(1.2, 8.8, smooth(0.80, 1.0, progress));

    const camY =
      progress < 0.80
        ? THREE.MathUtils.lerp(0.35, 0.12, smooth(0.0, 0.60, progress))
        : THREE.MathUtils.lerp(0.12, 3.6, smooth(0.80, 1.0, progress));

    camera.position.lerp(new THREE.Vector3(isMobile ? 0 : THREE.MathUtils.lerp(-0.6, 0, smooth(0.08, 0.4, progress)), camY, camZ), 0.1);
    camera.lookAt(0, progress > 0.80 ? -0.6 : 0.15, progress > 0.80 ? -2.0 : 0);
    if (xGroupRef.current) {
      xGroupRef.current.position.x = THREE.MathUtils.lerp(xGroupRef.current.position.x, xOffset, 0.08);
    }
  });

  return (
    <>
      <color attach="background" args={['#02040a']} />
      <fog attach="fog" args={['#02040a', 14, 36]} />

      {/* Procedural Studio Softbox Environment Map — Instant Mirror-Chrome PBR Reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3.2} position={[6, 7, 6]} rotation={[-0.6, 0.7, 0]} scale={[10, 4, 1]} color="#FFFFFF" />
        <Lightformer form="rect" intensity={2.6} position={[-7, 3, -2]} rotation={[0, Math.PI / 2.2, 0]} scale={[8, 6, 1]} color="#00A8FF" />
        <Lightformer form="ring" intensity={2.2} position={[0, 8, -4]} rotation={[Math.PI / 2, 0, 0]} scale={10} color="#00E5FF" />
        <Lightformer form="rect" intensity={1.4} position={[0, -5, 4]} rotation={[-Math.PI / 2, 0, 0]} scale={[12, 8, 1]} color="#003E80" />
      </Environment>

      <ambientLight intensity={0.42} />
      <directionalLight position={[5, 7, 5]} intensity={2.6} color="#FFFFFF" />
      <directionalLight position={[-5, 2, -2]} intensity={1.5} color="#00A8FF" />
      <pointLight position={[0, 0.4, 2.5]} intensity={2.4 + explosion * 2.2 + pulse * 2.0} color="#00E5FF" distance={11} />

      <NebulaSky pointer={pointer} fade={1 - cityOpacity * 0.6} />
      <StarField count={isMobile ? 550 : 1200} progress={progress} />
      <DistantOrbitalRig opacity={1 - cityOpacity * 0.85} />

      {xVisible && (
        <group ref={xGroupRef} position={[xOffset, 0.25, 0]} scale={isMobile ? 0.72 : 0.96}>
          <MechanicalX explosion={explosion} pointer={pointer} melt={melt + pulse * 0.45} />
        </group>
      )}

      <WaterFloor pointer={pointer} opacity={waterOpacity} pulse={pulse} />
      <BlackHoleLens opacity={blackHoleOpacity} scale={1 + smooth(0.50, 0.74, progress) * 1.15} />
      <EnergyTunnel opacity={tunnelOpacity} />
      <MiniDigitalCity opacity={cityOpacity} />
    </>
  );
}

const PHASE_LABELS = [
  [0.12, '01 // GENESIS'],
  [0.25, '02 // DISASSEMBLY'],
  [0.42, '03 // EXPLODED MACHINE'],
  [0.56, '04 // REACTOR ENTRY'],
  [0.72, '05 // SINGULARITY LENS'],
  [0.86, '06 // ENERGY TUNNEL'],
  [1.01, '07 // DIGITAL CITY ARRIVAL'],
];

export default function SingularityHeroSequence() {
  const { motionLevel, isMobile, siteMode, setSiteMode } = useMotion();
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [melt, setMelt] = useState(0.24);
  const [pulse, setPulse] = useState(0);

  const triggerPulse = () => {
    setPulse(1);
    setTimeout(() => setPulse(0), 650);
  };

  useEffect(() => {
    const onScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / maxScroll;
      setProgress(Math.max(0, Math.min(1, raw)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - r.left) / r.width) * 2 - 1,
      y: -(((e.clientY - r.top) / r.height) * 2 - 1),
    });
  };

  const skipSequence = () => {
    const el = trackRef.current;
    if (!el) return;
    window.scrollTo({ top: el.offsetTop + el.offsetHeight, behavior: 'smooth' });
  };

  const phaseLabel = (PHASE_LABELS.find(([lim]) => progress < lim) || PHASE_LABELS[PHASE_LABELS.length - 1])[1];
  const hero1Opacity = Math.max(0, 1 - smooth(0.08, 0.22, progress));
  const hero2Opacity = smooth(0.22, 0.30, progress) * (1 - smooth(0.42, 0.50, progress));
  const midLabelOpacity = smooth(0.52, 0.60, progress) * (1 - smooth(0.76, 0.84, progress));
  const cityOpacityUI = smooth(0.84, 0.94, progress);

  if (motionLevel === 0) {
    return (
      <section className="min-h-[85vh] bg-[#02040a] flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto w-full grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <h1 className="font-display text-5xl sm:text-7xl font-bold uppercase text-white leading-[0.94]">
              ENGINEERING <span className="text-gradient-electric">THE IMPOSSIBLE.</span>
            </h1>
            <p className="text-base text-slate-300 max-w-lg">Artificial Intelligence. Digital Experiences. Limitless Possibilities.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="px-7 py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold">Start Your Project</Link>
              <Link to="/experience/city" className="px-6 py-3.5 rounded-full border border-white/25 text-white text-sm font-semibold">Enter 3D City</Link>
            </div>
          </div>
          <StaticShowcaseFallback title="CertWinX Mechanical X" subtitle="Interactive scroll sequence paused in Reduced Motion mode." />
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      onMouseMove={handleMove}
      onClick={triggerPulse}
      className={`relative w-full bg-[#02040a] ${isMobile ? 'h-[210vh]' : 'h-[360vh]'}`}
      aria-label="Project Singularity — Scroll-Controlled 3D Hero Journey"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Shared Single WebGL2 Canvas */}
        <div className="absolute inset-0 z-0">
          <WebGLBoundary fallback={<StaticShowcaseFallback title="CertWinX Mechanical X" />}>
            <Suspense fallback={<div className="w-full h-full bg-[#02040a]" />}>
              <Canvas dpr={isMobile ? [1, 1.35] : [1, 1.8]} camera={{ position: [-0.6, 0.35, 5.7], fov: 42 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
                <SingularityRig progress={progress} pointer={pointer} melt={melt} pulse={pulse} isMobile={isMobile} />
              </Canvas>
            </Suspense>
          </WebGLBoundary>
        </div>

        {/* Left readability scrim (fades as camera flies inward) */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#02040a]/85 via-[#02040a]/30 to-transparent transition-opacity duration-300"
          style={{ opacity: hero1Opacity }}
        />

        {/* PHASE 1 (0–22%): INITIAL HERO TYPOGRAPHY */}
        <div
          className="absolute inset-0 z-10 flex items-center pointer-events-none"
          style={{ opacity: hero1Opacity, transform: `translateY(${-progress * 120}px)` }}
        >
          <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16">
            <div className={`max-w-2xl space-y-5 ${hero1Opacity > 0.15 ? 'pointer-events-auto' : 'pointer-events-none'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00E5FF]/40 bg-[#040B18]/75 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
                <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#DDEBFF]">
                  PROJECT SINGULARITY · CERTWINX
                </span>
              </div>

              <h1 className="font-display text-5xl sm:text-7xl lg:text-[86px] font-bold tracking-[-0.045em] leading-[0.9] uppercase text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.7)]">
                ENGINEERING<br />
                <span className="text-gradient-electric">THE</span><br />
                IMPOSSIBLE.
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-200 max-w-lg leading-relaxed">
                Artificial Intelligence. Digital Experiences. Limitless Possibilities.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/contact" className="px-7 py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow inline-flex items-center gap-2">
                  <span>Start Your Project</span>
                  <ArrowUpRight size={16} />
                </Link>
                <a href="#chapter-01" className="px-6 py-3.5 rounded-full border border-[#00E5FF]/45 bg-[#040B18]/70 backdrop-blur-md text-[#DDEBFF] text-sm font-semibold inline-flex items-center gap-2">
                  <Compass size={15} className="text-[#00E5FF]" />
                  <span>Explore Our Universe</span>
                </a>
                <Link to="/creative-lab" className="px-5 py-3.5 rounded-full border border-white/20 bg-white/5 text-white text-sm font-semibold inline-flex items-center gap-2">
                  <FlaskConical size={15} />
                  <span>Creative Lab</span>
                </Link>
              </div>

              <div className="max-w-xs space-y-2 pt-2">
                <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-slate-300">
                  <span className="inline-flex items-center gap-1 text-[#00E5FF]"><Flame size={11} /> Liquid Metal</span>
                  <span>{Math.round(melt * 100)}%</span>
                </div>
                <input type="range" min="0" max="1" step="0.02" value={melt} onChange={(e) => setMelt(Number(e.target.value))} className="w-full accent-[#00E5FF]" />
              </div>
            </div>
          </div>
        </div>

        {/* PHASE 3 (22–50%): EXPLODED MACHINE STATEMENT */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center text-center px-6" style={{ opacity: hero2Opacity }}>
          <div className="max-w-3xl space-y-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#00E5FF]">EXPLODED ARCHITECTURE</p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase text-white leading-tight drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
              INSIDE EVERY GREAT IDEA IS THE <span className="text-gradient-electric">POWER TO TRANSFORM.</span>
            </h2>
          </div>
        </div>

        {/* PHASE 5–6 (52–84%): BLACK HOLE & ENERGY TUNNEL */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center pb-24 text-center px-6" style={{ opacity: midLabelOpacity }}>
          <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.34em] text-[#9EE8FF] bg-[#02040a]/60 backdrop-blur-md px-5 py-2 rounded-full border border-[#00E5FF]/35">
            {phaseLabel}
          </p>
        </div>

        {/* PHASE 7 (84–100%): DIGITAL CITY ARRIVAL */}
        <div className="absolute inset-0 z-10 flex items-center justify-center text-center px-6 pointer-events-none" style={{ opacity: cityOpacityUI }}>
          <div className={`max-w-2xl space-y-4 rounded-3xl px-6 py-7 backdrop-blur-sm bg-[#02040a]/45 border border-[#00E5FF]/20 ${cityOpacityUI > 0.25 ? 'pointer-events-auto' : 'pointer-events-none'}`}>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#9EE8FF]">ARRIVAL · DIGITAL METROPOLIS</p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
              WELCOME TO <span className="text-[#00E5FF]">CERTWINX CITY.</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <Link to="/experience/city" className="px-7 py-3.5 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-glow inline-flex items-center gap-2">
                <span>Enter Interactive 3D City</span>
                <ArrowUpRight size={16} />
              </Link>
              <Link to="/contact" className="px-6 py-3.5 rounded-full border border-white/30 bg-[#040B18]/75 text-white text-sm font-semibold">
                Start Your Project
              </Link>
            </div>
          </div>
        </div>

        {/* SCROLL TELEMETRY & SKIP CONTROL — top below header on mobile (never touches slider/FAB), bottom center on desktop */}
        <div className="absolute top-[74px] lg:top-auto lg:bottom-6 left-4 right-4 z-20 flex items-center justify-center gap-2 sm:gap-3 pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#00E5FF]/30 bg-[#040B18]/85 backdrop-blur-md text-[10px] font-mono-tech uppercase tracking-wider text-slate-200">
            <span className="text-[#00E5FF]">{phaseLabel}</span>
            <span className="text-slate-400">{String(Math.round(progress * 100)).padStart(3, '0')}%</span>
          </div>

          <button
            type="button"
            onClick={skipSequence}
            className="pointer-events-auto px-3.5 py-1.5 rounded-full border border-white/20 bg-[#040B18]/85 hover:border-[#00E5FF] text-[10px] font-mono-tech uppercase tracking-wider text-slate-200"
          >
            Skip Sequence
          </button>
        </div>
      </div>
    </section>
  );
}
