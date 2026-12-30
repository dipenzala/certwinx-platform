import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LIQUID_METAL_VERT, LIQUID_METAL_FRAG } from '../shaders/supernovaShaders';

// Custom beveled blade geometry for each of the 4 articulated mechanical arms
function createSingleArmShape() {
  const s = new THREE.Shape();
  s.moveTo(0.24, -0.17);
  s.lineTo(1.38, -0.26);
  s.lineTo(1.72, 0.0);
  s.lineTo(1.36, 0.28);
  s.lineTo(0.24, 0.19);
  s.closePath();
  return s;
}

const ARM_CONFIGS = [
  { id: 'NE', angle: Math.PI / 4, explodeDir: [1.38, 1.38, 0.48] },
  { id: 'NW', angle: (Math.PI * 3) / 4, explodeDir: [-1.38, 1.38, -0.38] },
  { id: 'SW', angle: (-Math.PI * 3) / 4, explodeDir: [-1.38, -1.38, 0.42] },
  { id: 'SE', angle: -Math.PI / 4, explodeDir: [1.38, -1.38, -0.48] },
];

export default function MechanicalX({ explosion = 0, pointer = { x: 0, y: 0 }, melt = 0.2 }) {
  const rootRef = useRef();
  const armRefs = useRef([]);
  const ringARef = useRef();
  const ringBRef = useRef();
  const ringCRef = useRef();
  const coreRef = useRef();
  const arcsRef = useRef();
  const dropletGroupRef = useRef();

  const armGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createSingleArmShape(), {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.075,
      bevelSize: 0.052,
      bevelSegments: 5,
    });
    g.translate(0, 0, -0.14);
    return g;
  }, []);

  const innerPlateGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createSingleArmShape(), {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.024,
      bevelSize: 0.022,
      bevelSegments: 3,
    });
    g.scale(0.84, 0.62, 1);
    g.translate(0.1, 0, 0.08);
    return g;
  }, []);

  // Internal curved power conduit wiring tube per arm
  const conduitGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.12, 0.06, -0.05),
      new THREE.Vector3(0.45, 0.12, -0.16),
      new THREE.Vector3(0.95, 0.04, -0.18),
      new THREE.Vector3(1.38, 0.0, -0.05),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.022, 8, false);
  }, []);

  // Thin electric arc curve between adjacent arm roots during disassembly
  const arcGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.4, 0.4, 0),
      new THREE.Vector3(0.0, 0.62, 0.12),
      new THREE.Vector3(-0.4, 0.4, 0),
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.014, 6, false);
  }, []);

  const liquidMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: LIQUID_METAL_VERT,
        fragmentShader: LIQUID_METAL_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uMelt: { value: 0.2 },
        },
      }),
    []
  );

  const droplets = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        angle: (i / 30) * Math.PI * 2,
        r: 1.38 + (i % 5) * 0.24,
        y: ((i % 7) - 3) * 0.22,
        speed: 0.38 + (i % 4) * 0.18,
        size: 0.032 + (i % 4) * 0.018,
      })),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    liquidMat.uniforms.uTime.value = t;
    liquidMat.uniforms.uMelt.value = THREE.MathUtils.lerp(
      liquidMat.uniforms.uMelt.value,
      melt + explosion * 0.85,
      0.08
    );

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointer.x * 0.46 + Math.sin(t * 0.36) * 0.22,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        pointer.y * 0.24 + Math.cos(t * 0.28) * 0.06,
        0.05
      );
      rootRef.current.position.y = Math.sin(t * 1.05) * 0.075;
    }

    for (let i = 0; i < ARM_CONFIGS.length; i++) {
      const grp = armRefs.current[i];
      if (!grp) continue;
      const [ex, ey, ez] = ARM_CONFIGS[i].explodeDir;
      grp.position.set(ex * explosion, ey * explosion, ez * explosion);
      grp.rotation.z = ARM_CONFIGS[i].angle + (i % 2 === 0 ? 1 : -1) * explosion * 0.24;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * (0.55 + explosion * 1.7);
      ringARef.current.scale.setScalar(1 + explosion * 0.58);
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= delta * (0.45 + explosion * 1.3);
      ringBRef.current.scale.setScalar(1 + explosion * 0.42);
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.y += delta * (0.72 + explosion * 2.2);
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 3.4) * 0.07 + explosion * 0.48;
      coreRef.current.scale.setScalar(pulse);
    }
    if (arcsRef.current) {
      arcsRef.current.rotation.z = t * 1.4;
      arcsRef.current.scale.setScalar(1 + explosion * 1.15);
    }
    if (dropletGroupRef.current) {
      const kids = dropletGroupRef.current.children;
      for (let i = 0; i < kids.length; i++) {
        const d = droplets[i];
        const a = d.angle + t * d.speed;
        const spread = 1 + explosion * 1.6;
        kids[i].position.set(
          Math.cos(a) * d.r * spread,
          d.y + Math.sin(t * 1.7 + i) * 0.14,
          Math.sin(a) * d.r * 0.65 * spread
        );
      }
    }
  });

  return (
    <group ref={rootRef}>
      {/* 4 Independently Articulated Mechanical Titanium Arms */}
      {ARM_CONFIGS.map((cfg, idx) => (
        <group key={cfg.id} ref={(el) => { armRefs.current[idx] = el; }} rotation={[0, 0, cfg.angle]}>
          {/* Outer Beveled Brushed Titanium Armor (Catches Lightformer Studio Reflections) */}
          <mesh geometry={armGeo}>
            <meshPhysicalMaterial
              color="#1A2940"
              metalness={0.96}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.08}
              envMapIntensity={1.9}
              emissive="#003E80"
              emissiveIntensity={0.2 + explosion * 0.55}
            />
          </mesh>
          {/* Liquid Chrome Inner Plate (GLSL Displacement Shader) */}
          <mesh geometry={innerPlateGeo} material={liquidMat} />
          {/* Exposed Rear Conduit Wiring Tube */}
          <mesh geometry={conduitGeo}>
            <meshStandardMaterial color="#00E5FF" emissive="#00A8FF" emissiveIntensity={0.95 + explosion * 1.1} metalness={0.7} roughness={0.2} />
          </mesh>
          {/* Optical Glass Cover Strip */}
          <mesh position={[0.94, 0, 0.215]}>
            <boxGeometry args={[1.02, 0.1, 0.045]} />
            <meshPhysicalMaterial
              color="#9EE8FF"
              emissive="#00E5FF"
              emissiveIntensity={1.15 + explosion * 1.4}
              transparent
              opacity={0.78}
              roughness={0.04}
              metalness={0.15}
              clearcoat={1}
            />
          </mesh>
          {/* Precision Edge Trim Rails */}
          <mesh position={[0.88, 0.23, 0.12]}>
            <boxGeometry args={[0.92, 0.025, 0.04]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.98} roughness={0.1} envMapIntensity={2.2} />
          </mesh>
          {/* Hydraulic Collar Connector */}
          <mesh position={[0.38, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.15, 0.15, 0.2, 16]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.98} roughness={0.12} envMapIntensity={2.2} />
          </mesh>
          {/* Precision Fastener Studs */}
          {[0.62, 1.12, 1.38].map((x) => (
            <mesh key={x} position={[x, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.042, 0.042, 0.09, 8]} />
              <meshStandardMaterial color="#F8FAFC" metalness={0.98} roughness={0.08} envMapIntensity={2.2} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Internal Energy Arcs (Ignite During Disassembly) */}
      <group ref={arcsRef} visible={explosion > 0.06}>
        {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((a) => (
          <mesh key={a} geometry={arcGeo} rotation={[0, 0, a]}>
            <meshBasicMaterial color="#00E5FF" transparent opacity={Math.min(0.9, explosion * 1.1)} blending={THREE.AdditiveBlending} />
          </mesh>
        ))}
      </group>

      {/* Counter-Rotating Machined Energy Rings */}
      <mesh ref={ringARef} rotation={[0.35, 0.25, 0]}>
        <torusGeometry args={[1.0, 0.04, 18, 84]} />
        <meshPhysicalMaterial color="#E2E8F0" metalness={0.98} roughness={0.12} envMapIntensity={2.2} emissive="#005FFF" emissiveIntensity={0.35} />
      </mesh>
      <mesh ref={ringBRef} rotation={[1.15, 0.55, 0.25]}>
        <torusGeometry args={[1.32, 0.02, 14, 84]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.45} />
      </mesh>
      <mesh ref={ringCRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.74, 0.025, 12, 64]} />
        <meshStandardMaterial color="#9EE8FF" emissive="#00A8FF" emissiveIntensity={1.2} />
      </mesh>

      {/* Embedded Intelligence Reactor Core */}
      <group ref={coreRef}>
        <mesh>
          <octahedronGeometry args={[0.34, 2]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#00E5FF" emissiveIntensity={2.8} roughness={0.05} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.52, 1]} />
          <meshBasicMaterial color="#64D8FF" wireframe transparent opacity={0.62} />
        </mesh>
      </group>

      {/* Orbiting Magnetic Liquid Droplets (High-Gloss Chrome) */}
      <group ref={dropletGroupRef}>
        {droplets.map((d, i) => (
          <mesh key={i}>
            <sphereGeometry args={[d.size, 14, 14]} />
            <meshPhysicalMaterial
              color="#F8FAFC"
              metalness={0.99}
              roughness={0.04}
              envMapIntensity={2.4}
              emissive={i % 2 === 0 ? '#00E5FF' : '#005FFF'}
              emissiveIntensity={0.65}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
