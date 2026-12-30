import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LIQUID_METAL_VERT, LIQUID_METAL_FRAG } from '../shaders/supernovaShaders';

// Custom beveled blade geometry for each of the 4 articulated mechanical arms
function createSingleArmShape() {
  const s = new THREE.Shape();
  s.moveTo(0.24, -0.17);
  s.lineTo(1.38, -0.24);
  s.lineTo(1.66, 0.0);
  s.lineTo(1.34, 0.26);
  s.lineTo(0.24, 0.18);
  s.closePath();
  return s;
}

const ARM_CONFIGS = [
  { id: 'NE', angle: Math.PI / 4, explodeDir: [1.35, 1.35, 0.45] },
  { id: 'NW', angle: (Math.PI * 3) / 4, explodeDir: [-1.35, 1.35, -0.35] },
  { id: 'SW', angle: (-Math.PI * 3) / 4, explodeDir: [-1.35, -1.35, 0.4] },
  { id: 'SE', angle: -Math.PI / 4, explodeDir: [1.35, -1.35, -0.45] },
];

export default function MechanicalX({ explosion = 0, pointer = { x: 0, y: 0 }, melt = 0.2 }) {
  const rootRef = useRef();
  const armRefs = useRef([]);
  const ringARef = useRef();
  const ringBRef = useRef();
  const ringCRef = useRef();
  const coreRef = useRef();
  const dropletGroupRef = useRef();

  const armGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createSingleArmShape(), {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.065,
      bevelSize: 0.045,
      bevelSegments: 4,
    });
    g.translate(0, 0, -0.13);
    return g;
  }, []);

  const ceramicGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createSingleArmShape(), {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    g.scale(0.84, 0.62, 1);
    g.translate(0.1, 0, 0.06);
    return g;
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
      Array.from({ length: 24 }, (_, i) => ({
        angle: (i / 24) * Math.PI * 2,
        r: 1.35 + (i % 4) * 0.28,
        y: ((i % 5) - 2) * 0.26,
        speed: 0.4 + (i % 3) * 0.22,
        size: 0.036 + (i % 3) * 0.02,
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
        pointer.x * 0.42 + Math.sin(t * 0.35) * 0.18,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        pointer.y * 0.2 + Math.cos(t * 0.28) * 0.05,
        0.05
      );
      rootRef.current.position.y = Math.sin(t * 1.05) * 0.07;
    }

    // Independently explode all 4 mechanical arms along their vectors
    for (let i = 0; i < ARM_CONFIGS.length; i++) {
      const grp = armRefs.current[i];
      if (!grp) continue;
      const [ex, ey, ez] = ARM_CONFIGS[i].explodeDir;
      grp.position.set(ex * explosion, ey * explosion, ez * explosion);
      grp.rotation.z = ARM_CONFIGS[i].angle + (i % 2 === 0 ? 1 : -1) * explosion * 0.22;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * (0.55 + explosion * 1.6);
      ringARef.current.scale.setScalar(1 + explosion * 0.55);
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= delta * (0.45 + explosion * 1.2);
      ringBRef.current.scale.setScalar(1 + explosion * 0.38);
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.y += delta * (0.65 + explosion * 2.0);
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 3.2) * 0.07 + explosion * 0.45;
      coreRef.current.scale.setScalar(pulse);
    }
    if (dropletGroupRef.current) {
      const kids = dropletGroupRef.current.children;
      for (let i = 0; i < kids.length; i++) {
        const d = droplets[i];
        const a = d.angle + t * d.speed;
        const spread = 1 + explosion * 1.55;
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
          {/* Outer Beveled Titanium Armor */}
          <mesh geometry={armGeo}>
            <meshPhysicalMaterial
              color="#0A1426"
              metalness={0.94}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.1}
              emissive="#003E80"
              emissiveIntensity={0.25 + explosion * 0.55}
            />
          </mesh>
          {/* Liquid Titanium Inner Plate */}
          <mesh geometry={ceramicGeo} material={liquidMat} />
          {/* Optical Glass Conduit Insert */}
          <mesh position={[0.92, 0, 0.19]}>
            <boxGeometry args={[0.96, 0.09, 0.05]} />
            <meshPhysicalMaterial
              color="#00E5FF"
              emissive="#00E5FF"
              emissiveIntensity={1.15 + explosion * 1.4}
              transparent
              opacity={0.75}
              roughness={0.05}
            />
          </mesh>
          {/* Hydraulic Collar Connector */}
          <mesh position={[0.38, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.14, 0.14, 0.18, 12]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.96} roughness={0.16} />
          </mesh>
          {/* Precision Fastener Studs */}
          {[0.65, 1.15].map((x) => (
            <mesh key={x} position={[x, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.042, 0.042, 0.08, 8]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.98} roughness={0.12} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Counter-Rotating Machined Energy Rings */}
      <mesh ref={ringARef} rotation={[0.35, 0.25, 0]}>
        <torusGeometry args={[0.98, 0.036, 16, 72]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.16} emissive="#005FFF" emissiveIntensity={0.45} />
      </mesh>
      <mesh ref={ringBRef} rotation={[1.15, 0.55, 0.25]}>
        <torusGeometry args={[1.28, 0.02, 12, 80]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.35} />
      </mesh>
      <mesh ref={ringCRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.72, 0.024, 10, 64]} />
        <meshStandardMaterial color="#64D8FF" emissive="#00A8FF" emissiveIntensity={1.1} />
      </mesh>

      {/* Embedded Intelligence Reactor Core */}
      <group ref={coreRef}>
        <mesh>
          <octahedronGeometry args={[0.34, 2]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#00E5FF" emissiveIntensity={2.8} roughness={0.05} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.52, 1]} />
          <meshBasicMaterial color="#64D8FF" wireframe transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Orbiting Magnetic Liquid Droplets */}
      <group ref={dropletGroupRef}>
        {droplets.map((d, i) => (
          <mesh key={i}>
            <sphereGeometry args={[d.size, 12, 12]} />
            <meshPhysicalMaterial
              color="#DDEBFF"
              metalness={0.98}
              roughness={0.05}
              emissive={i % 2 === 0 ? '#00E5FF' : '#005FFF'}
              emissiveIntensity={0.85}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
