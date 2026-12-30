import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LIQUID_METAL_VERT, LIQUID_METAL_FRAG } from '../shaders/supernovaShaders';

function createArmorArmShape(length = 2.65, width = 0.48) {
  const s = new THREE.Shape();
  const hl = length / 2;
  const hw = width / 2;
  s.moveTo(-hl, -hw * 0.65);
  s.lineTo(-hl + 0.32, -hw);
  s.lineTo(hl - 0.18, -hw * 0.82);
  s.lineTo(hl, 0);
  s.lineTo(hl - 0.32, hw);
  s.lineTo(-hl + 0.18, hw * 0.82);
  s.closePath();
  return s;
}

export default function LivingX({ pointer = { x: 0, y: 0 }, melt = 0.25, pulse = 0 }) {
  const rootRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const coreRef = useRef();
  const dropletsRef = useRef();

  const armGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createArmorArmShape(2.95, 0.52), {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.055,
      bevelSegments: 4,
    });
    g.center();
    return g;
  }, []);

  const innerGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createArmorArmShape(2.6, 0.2), {
      depth: 0.36,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    g.center();
    return g;
  }, []);

  const liquidMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: LIQUID_METAL_VERT,
        fragmentShader: LIQUID_METAL_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uMelt: { value: 0.25 },
        },
      }),
    []
  );

  // Orbiting metallic liquid droplets
  const droplets = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      angle: (i / 24) * Math.PI * 2,
      radius: 1.45 + (i % 4) * 0.26,
      yOff: ((i % 5) - 2) * 0.28,
      speed: 0.45 + (i % 3) * 0.25,
      size: 0.04 + (i % 4) * 0.022,
    }));
  }, []);

  // Precision mechanical fastener studs
  const fasteners = useMemo(() => {
    const pts = [];
    for (const ang of [Math.PI / 4, -Math.PI / 4]) {
      for (const d of [-1.05, -0.58, 0.58, 1.05]) {
        pts.push({
          x: Math.cos(ang) * d,
          y: Math.sin(ang) * d,
        });
      }
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    liquidMat.uniforms.uTime.value = t;
    liquidMat.uniforms.uMelt.value = THREE.MathUtils.lerp(
      liquidMat.uniforms.uMelt.value,
      melt + pulse * 0.85,
      0.08
    );

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointer.x * 0.45 + Math.sin(t * 0.42) * 0.22,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        pointer.y * 0.22 + Math.cos(t * 0.35) * 0.06,
        0.05
      );
      rootRef.current.position.y = 0.55 + Math.sin(t * 1.1) * 0.09;
    }

    if (ringARef.current) ringARef.current.rotation.z += delta * 0.55;
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= delta * 0.4;
      ringBRef.current.rotation.y += delta * 0.25;
    }
    if (coreRef.current) {
      const s = 1 + Math.sin(t * 3.0) * 0.06 + pulse * 0.25;
      coreRef.current.scale.setScalar(s);
    }

    if (dropletsRef.current) {
      const kids = dropletsRef.current.children;
      for (let i = 0; i < kids.length; i++) {
        const d = droplets[i];
        const a = d.angle + t * d.speed;
        const spread = 1 + melt * 0.55 + pulse * 0.85;
        kids[i].position.set(
          Math.cos(a) * d.radius * spread,
          d.yOff + Math.sin(t * 1.6 + i) * 0.16,
          Math.sin(a) * d.radius * 0.58 * spread
        );
      }
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.55, 0]}>
      {/* Armor Arm A — Solid Brushed Titanium + Liquid Metal Energy Core */}
      <group rotation={[0, 0, Math.PI / 4]}>
        <mesh geometry={armGeo}>
          <meshPhysicalMaterial
            color="#0A1424"
            metalness={0.95}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.12}
            emissive="#003E80"
            emissiveIntensity={0.28}
          />
        </mesh>
        <mesh geometry={innerGeo} material={liquidMat} position={[0, 0, 0.06]} />
        {/* Optical Glass Plate */}
        <mesh position={[0, 0, 0.22]}>
          <boxGeometry args={[2.1, 0.14, 0.05]} />
          <meshPhysicalMaterial color="#64D8FF" transparent opacity={0.42} roughness={0.05} metalness={0.2} emissive="#00E5FF" emissiveIntensity={0.9} />
        </mesh>
      </group>

      {/* Armor Arm B — Liquid Chrome / Electric Cyan Counter-Blade */}
      <group rotation={[0, 0, -Math.PI / 4]} position={[0, 0, 0.14]}>
        <mesh geometry={armGeo} material={liquidMat} />
        <mesh geometry={innerGeo} position={[0, 0, 0.05]}>
          <meshStandardMaterial color="#FFFFFF" emissive="#00E5FF" emissiveIntensity={1.65} roughness={0.1} metalness={0.4} />
        </mesh>
      </group>

      {/* Precision Mechanical Fasteners */}
      {fasteners.map((f, i) => (
        <mesh key={i} position={[f.x, f.y, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.08, 8]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.96} roughness={0.14} />
        </mesh>
      ))}

      {/* Counter-Rotating Inner Machined Rings */}
      <mesh ref={ringARef} rotation={[0.4, 0.2, 0]}>
        <torusGeometry args={[1.08, 0.04, 16, 72]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.18} emissive="#005FFF" emissiveIntensity={0.45} />
      </mesh>
      <mesh ref={ringBRef} rotation={[1.2, 0.6, 0.3]}>
        <torusGeometry args={[1.38, 0.022, 12, 80]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.35} />
      </mesh>

      {/* Embedded Pulsating Intelligence Reactor Core */}
      <group ref={coreRef} position={[0, 0, 0.1]}>
        <mesh>
          <octahedronGeometry args={[0.38, 2]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#00E5FF" emissiveIntensity={2.6} roughness={0.08} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.56, 1]} />
          <meshBasicMaterial color="#64D8FF" wireframe transparent opacity={0.55} />
        </mesh>
      </group>

      {/* Orbiting Detached Liquid Metallic Droplets */}
      <group ref={dropletsRef}>
        {droplets.map((d, i) => (
          <mesh key={i}>
            <sphereGeometry args={[d.size, 14, 14]} />
            <meshPhysicalMaterial
              color="#DDEBFF"
              metalness={0.98}
              roughness={0.06}
              emissive={i % 2 === 0 ? '#00E5FF' : '#005FFF'}
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
