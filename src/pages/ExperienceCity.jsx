import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  ArrowUpRight, Compass, RotateCcw, Search, Play, Pause, X, List,
} from 'lucide-react';
import StudioRig from '../experience/lighting/StudioRig';
import { WebGLBoundary, StaticShowcaseFallback } from '../experience/core/WebGLFallback';
import { useMotion } from '../context/ThemeMotionContext';
import { getQualityProfile } from '../experience/core/QualityManager';

const CITY_BUILDINGS = [
  { id: 'ai-tower', name: 'AI Intelligence Tower', pos: [0, 0, 0], h: 6.2, w: 1.4, color: '#00E5FF', route: '/ai-solutions', desc: 'AI chatbots, voice agents, document intelligence & custom LLM systems.' },
  { id: 'web-studio', name: 'Website Development Studio', pos: [-3.2, 0, -1.5], h: 4.1, w: 1.25, color: '#008CFF', route: '/website-development', desc: 'Corporate sites, e-commerce, SaaS & 3D WebGL flagships.' },
  { id: 'mobile-lab', name: 'Mobile Application Lab', pos: [3.2, 0, -1.4], h: 4.3, w: 1.15, color: '#64D8FF', route: '/app-development', desc: 'Android, iOS, Flutter & React Native cross-platform products.' },
  { id: 'software-hq', name: 'Software Engineering HQ', pos: [-2.6, 0, 2.4], h: 4.8, w: 1.35, color: '#005FFF', route: '/software-development', desc: 'CRM, ERP, HRMS, billing & bespoke enterprise platforms.' },
  { id: 'marketing-district', name: 'Digital Marketing District', pos: [2.8, 0, 2.5], h: 3.7, w: 1.3, color: '#00A8FF', route: '/digital-marketing', desc: 'Meta Ads, Google Ads, SEO & transparent campaign management.' },
  { id: 'creative-studio', name: 'Creative Media Studio', pos: [-5.6, 0, 1.0], h: 3.4, w: 1.15, color: '#DDEBFF', route: '/video-production', desc: 'Reels, motion graphics, corporate films & 3D product animation.' },
  { id: 'automation-factory', name: 'Automation Factory', pos: [5.5, 0, 0.8], h: 3.6, w: 1.35, color: '#00E5FF', route: '/automation', desc: 'WhatsApp Business API, n8n, Zapier, Make & custom webhooks.' },
  { id: 'cloud-centre', name: 'Cloud Infrastructure Centre', pos: [-4.4, 0, -4.6], h: 4.5, w: 1.2, color: '#008CFF', route: '/cloud-services', desc: 'AWS, Azure, GCP, DevOps, CI/CD & database reliability.' },
  { id: 'security-fortress', name: 'Cyber Security Fortress', pos: [4.3, 0, -4.4], h: 4.0, w: 1.3, color: '#005FFF', route: '/cyber-security', desc: 'Secure architecture, access control & compliance readiness.' },
  { id: 'ecommerce-plaza', name: 'E-Commerce Plaza', pos: [0, 0, 4.6], h: 3.2, w: 1.7, color: '#64D8FF', route: '/packages', desc: 'Online stores, multi-vendor marketplaces & checkout flows.' },
  { id: 'pricing-centre', name: 'Pricing Centre', pos: [-1.4, 0, -4.9], h: 3.0, w: 1.15, color: '#00E5FF', route: '/cost-calculator', desc: 'Smart cost calculator, package builder & transparent INR quotes.' },
  { id: 'consult-office', name: 'Consultation Office', pos: [1.8, 0, -5.0], h: 3.0, w: 1.15, color: '#DDEBFF', route: '/contact', desc: 'Direct project discovery, roadmap planning & team contact.' },
];

function BackgroundSkyline({ count = 120 }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const items = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 8.5 + Math.random() * 14;
      const h = 1.2 + Math.random() * 7.5;
      const w = 0.55 + Math.random() * 0.9;
      arr.push({ x: Math.cos(ang) * dist, z: Math.sin(ang) * dist, h, w });
    }
    return arr;
  }, [count]);

  React.useLayoutEffect(() => {
    if (!meshRef.current) return;
    items.forEach((it, i) => {
      dummy.position.set(it.x, it.h / 2, it.z);
      dummy.scale.set(it.w, it.h, it.w);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [items, dummy]);

  return (
    <instancedMesh ref={meshRef} args={[null, null, items.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#071426" metalness={0.85} roughness={0.32} />
    </instancedMesh>
  );
}

function DataTrafficStreams() {
  const groupRef = useRef();
  useFrame((state) => {
    if (groupRef.current) groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
  });
  return (
    <group ref={groupRef}>
      {[6.2, 8.2, 10.6].map((r, i) => (
        <mesh key={r} position={[0, 1.4 + i * 0.9, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r, 0.02, 8, 96]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#00E5FF' : '#005FFF'} transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function CameraController({ targetBuilding, resetKey, controlsRef, isMobile }) {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(isMobile ? 0 : 0, isMobile ? 12.5 : 8.5, isMobile ? 21 : 14.5));
  const desiredTarget = useRef(new THREE.Vector3(0, 1.8, 0));

  React.useEffect(() => {
    if (targetBuilding) {
      const [x, , z] = targetBuilding.pos;
      const dist = isMobile ? 8.2 : 5.2;
      const heightBoost = isMobile ? 3.2 : 2.2;
      desiredPos.current.set(x + dist * 0.65, targetBuilding.h * 0.72 + heightBoost, z + dist);
      desiredTarget.current.set(x, targetBuilding.h * 0.46, z);
    } else {
      desiredPos.current.set(0, isMobile ? 12.5 : 8.5, isMobile ? 21 : 14.5);
      desiredTarget.current.set(0, 1.8, 0);
    }
  }, [targetBuilding, resetKey, isMobile]);

  useFrame(() => {
    camera.position.lerp(desiredPos.current, 0.045);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, 0.05);
      controlsRef.current.update();
    }
  });
  return null;
}

export default function ExperienceCity() {
  const { motionLevel } = useMotion();
  const profile = getQualityProfile(motionLevel);
  const [isMobile, setIsMobile] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 768 : false));
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [touring, setTouring] = useState(false);
  const [showList, setShowList] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const controlsRef = useRef();

  React.useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  React.useEffect(() => {
    if (!touring) return undefined;
    const id = setInterval(() => {
      setSelected((prev) => {
        const idx = CITY_BUILDINGS.findIndex((b) => b.id === prev?.id);
        return CITY_BUILDINGS[(idx + 1) % CITY_BUILDINGS.length];
      });
    }, 3800);
    return () => clearInterval(id);
  }, [touring]);

  const filtered = CITY_BUILDINGS.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative h-screen w-screen bg-[#020305] text-white overflow-hidden">
      <Helmet>
        <title>CertWinX City — Interactive 3D Technology Universe</title>
        <meta name="description" content="Explore CertWinX City: 12 interactive 3D buildings connecting AI, Websites, Mobile Apps, Software, Marketing, Cloud, and Security." />
      </Helmet>

      {/* Full-Viewport 3D City */}
      <div className="absolute inset-0">
        {profile.webglEnabled ? (
          <WebGLBoundary fallback={<StaticShowcaseFallback title="CertWinX City" subtitle="Use the building directory panel to navigate services." />}>
            <Suspense fallback={<StaticShowcaseFallback title="Constructing CertWinX City..." />}>
              <Canvas dpr={profile.dpr} camera={{ position: [0, isMobile ? 12.5 : 8.5, isMobile ? 21 : 14.5], fov: isMobile ? 48 : 44 }} gl={{ antialias: profile.antialias }}>
                <color attach="background" args={['#020305']} />
                <fog attach="fog" args={['#020305', 10, 32]} />
                <StudioRig intensity={1.1} />

                {/* Reflective Ground Grid */}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
                  <planeGeometry args={[80, 80]} />
                  <meshStandardMaterial color="#030712" metalness={0.9} roughness={0.22} />
                </mesh>
                <gridHelper args={[48, 48, '#005FFF', '#081A31']} position={[0, 0.01, 0]} />

                <BackgroundSkyline count={profile.cityInstances || 100} />
                <DataTrafficStreams />

                {/* 12 Interactive Hero Buildings */}
                {CITY_BUILDINGS.map((b) => {
                  const active = selected?.id === b.id;
                  return (
                    <group
                      key={b.id}
                      position={b.pos}
                      onClick={(e) => {
                        e.stopPropagation();
                        setTouring(false);
                        setSelected(b);
                      }}
                    >
                      <mesh position={[0, b.h / 2, 0]}>
                        <boxGeometry args={[b.w, b.h, b.w]} />
                        <meshPhysicalMaterial
                          color={active ? '#0B2850' : '#081A31'}
                          metalness={0.88}
                          roughness={0.18}
                          emissive={b.color}
                          emissiveIntensity={active ? 0.34 : 0.12}
                          clearcoat={0.85}
                        />
                      </mesh>
                      {/* Architectural Light Ribs */}
                      {[0.28, 0.52, 0.76].map((pct) => (
                        <mesh key={pct} position={[0, b.h * pct, 0]}>
                          <boxGeometry args={[b.w * 1.03, 0.055, b.w * 1.03]} />
                          <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={active ? 1.8 : 0.7} />
                        </mesh>
                      ))}
                      {/* Vertical Edge Trims */}
                      <mesh position={[b.w * 0.51, b.h / 2, b.w * 0.51]}>
                        <boxGeometry args={[0.04, b.h, 0.04]} />
                        <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={active ? 1.6 : 0.55} />
                      </mesh>
                      <mesh position={[-b.w * 0.51, b.h / 2, b.w * 0.51]}>
                        <boxGeometry args={[0.04, b.h, 0.04]} />
                        <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={active ? 1.6 : 0.55} />
                      </mesh>
                      {/* Roof Beacon */}
                      <mesh position={[0, b.h + 0.08, 0]}>
                        <boxGeometry args={[b.w * 0.72, 0.12, b.w * 0.72]} />
                        <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={active ? 2.2 : 1.0} />
                      </mesh>
                      {active && (
                        <Html position={[0, b.h + 0.85, 0]} center distanceFactor={14}>
                          <div className="px-3 py-1 rounded-full bg-[#030712]/90 border border-[#00E5FF]/70 text-[10px] font-mono-tech uppercase tracking-wider text-white whitespace-nowrap shadow-glow">
                            {b.name}
                          </div>
                        </Html>
                      )}
                    </group>
                  );
                })}

                <OrbitControls ref={controlsRef} enableDamping maxPolarAngle={Math.PI / 2.1} minDistance={4} maxDistance={28} />
                <CameraController targetBuilding={selected} resetKey={resetKey} controlsRef={controlsRef} isMobile={isMobile} />
              </Canvas>
            </Suspense>
          </WebGLBoundary>
        ) : (
          <StaticShowcaseFallback title="CertWinX City Directory Mode" />
        )}
      </div>

      {/* Top HUD */}
      <div className="pointer-events-none absolute top-20 sm:top-24 left-4 right-4 z-20 flex flex-wrap items-start justify-between gap-3">
        <div className="pointer-events-auto rounded-2xl bg-[#030712]/80 backdrop-blur-xl border border-white/15 px-4 py-3">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-cyanx flex items-center gap-1.5">
            <Compass size={12} /> Interactive Experience
          </p>
          <h1 className="font-display text-lg font-bold text-white">CertWinX City</h1>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTouring((v) => !v)}
            className="px-3.5 py-2 rounded-full bg-[#005FFF]/85 hover:bg-[#008CFF] text-xs font-semibold inline-flex items-center gap-1.5 border border-cyanx/40"
          >
            {touring ? <Pause size={13} /> : <Play size={13} />}
            <span>{touring ? 'Pause Tour' : 'Guided Tour'}</span>
          </button>
          <button
            onClick={() => {
              setTouring(false);
              setSelected(null);
              setResetKey((k) => k + 1);
            }}
            className="px-3.5 py-2 rounded-full bg-[#030712]/85 border border-white/15 text-xs inline-flex items-center gap-1.5"
          >
            <RotateCcw size={13} /> Overview
          </button>
          <button
            onClick={() => setShowList((v) => !v)}
            className="px-3.5 py-2 rounded-full bg-[#030712]/85 border border-white/15 text-xs inline-flex items-center gap-1.5"
          >
            <List size={13} /> Directory
          </button>
        </div>
      </div>

      {/* Building Directory Drawer */}
      {showList && (
        <div
          className="absolute top-44 sm:top-36 right-3 left-3 sm:left-auto sm:right-4 sm:w-72 z-30 max-h-[55vh] rounded-2xl backdrop-blur-xl border border-white/20 p-3 flex flex-col shadow-2xl"
          style={{ backgroundColor: 'rgba(7, 20, 38, 0.96)' }}
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-cyanx px-1">City Directory</span>
            <button
              type="button"
              onClick={() => setShowList(false)}
              className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
              aria-label="Close directory"
            >
              <X size={14} />
            </button>
          </div>
          <div className="relative mb-2">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search buildings..."
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#030712] border border-white/15 text-xs text-white"
            />
          </div>
          <div className="overflow-y-auto space-y-1">
            {filtered.map((b) => (
              <button
                key={b.id}
                onClick={() => {
                  setTouring(false);
                  setSelected(b);
                  setShowList(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors ${
                  selected?.id === b.id ? 'bg-[#005FFF] text-white font-medium' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Building Info Panel — positioned above WinX AI FAB & mobile sticky bar */}
      {selected && (
        <div
          className="absolute bottom-[136px] lg:bottom-6 left-3 right-3 sm:left-4 sm:right-auto sm:w-[372px] z-20 rounded-3xl backdrop-blur-2xl border border-[#00E5FF]/50 p-4 sm:p-5 shadow-glow-lg space-y-2.5 sm:space-y-3"
          style={{ backgroundColor: 'rgba(4, 11, 24, 0.94)' }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-cyanx">Selected Structure</p>
              <h2 className="font-display text-base sm:text-lg font-bold text-white mt-0.5">{selected.name}</h2>
            </div>
            <button onClick={() => setSelected(null)} className="p-1 text-slate-300 hover:text-white" aria-label="Close panel">
              <X size={16} />
            </button>
          </div>
          <p className="text-xs text-slate-100 leading-relaxed">{selected.desc}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to={selected.route}
              className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span>Enter Service</span>
              <ArrowUpRight size={13} />
            </Link>
            <Link to="/services" className="text-[11px] font-semibold text-[#9EE8FF] hover:text-white underline underline-offset-4">
              Standard Directory
            </Link>
          </div>
        </div>
      )}

      {/* Subtle hint when overview is active */}
      {!selected && (
        <div
          className="pointer-events-none absolute bottom-[140px] lg:bottom-6 left-4 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/20 text-[11px] text-slate-100 backdrop-blur-xl"
          style={{ backgroundColor: 'rgba(4, 11, 24, 0.9)' }}
        >
          <span>Tap any glowing tower or open Directory to explore</span>
        </div>
      )}
    </div>
  );
}
