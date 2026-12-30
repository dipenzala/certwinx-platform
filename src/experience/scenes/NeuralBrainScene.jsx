import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import StudioRig from '../lighting/StudioRig';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';

const REGIONS = [
  { id: 'chatbot', label: 'AI Chatbot', color: '#00E5FF' },
  { id: 'automation', label: 'Automation', color: '#00A8FF' },
  { id: 'voice', label: 'AI Voice', color: '#64D8FF' },
  { id: 'analytics', label: 'AI Analytics', color: '#005FFF' },
  { id: 'crm', label: 'AI CRM', color: '#DDEBFF' },
];

function NeuralBrainMesh({ region = 'chatbot', nodeCount = 120 }) {
  const groupRef = useRef();
  const nodesRef = useRef();

  const { nodes, lineGeo } = useMemo(() => {
    const pts = [];
    for (let i = 0; i < nodeCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      const r = 1.15 + Math.random() * 0.55;
      pts.push(new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta) * 1.18,
        r * Math.sin(phi) * Math.sin(theta) * 0.92,
        r * Math.cos(phi)
      ));
    }

    const linePts = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 0.72) {
          linePts.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(linePts, 3));
    return { nodes: pts, lineGeo: g };
  }, [nodeCount]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.22;
      groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.12;
    }
    if (nodesRef.current) {
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        const pulse = 0.032 + Math.sin(t * 2.5 + i * 0.7) * 0.014;
        dummy.position.copy(p);
        dummy.scale.setScalar(pulse);
        dummy.updateMatrix();
        nodesRef.current.setMatrixAt(i, dummy.matrix);
      }
      nodesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const activeColor = REGIONS.find((r) => r.id === region)?.color || '#00E5FF';

  return (
    <group ref={groupRef}>
      <instancedMesh ref={nodesRef} args={[null, null, nodes.length]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshStandardMaterial color={activeColor} emissive={activeColor} emissiveIntensity={1.6} />
      </instancedMesh>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color={activeColor} transparent opacity={0.32} />
      </lineSegments>
      <mesh>
        <icosahedronGeometry args={[0.58, 1]} />
        <meshStandardMaterial color="#005FFF" wireframe emissive="#00E5FF" emissiveIntensity={0.6} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

export default function NeuralBrainScene() {
  const [region, setRegion] = useState('chatbot');

  return (
    <div className="space-y-4">
      <div className="relative h-[340px] sm:h-[400px] rounded-3xl border border-white/10 bg-[#020305] overflow-hidden">
        <WebGLBoundary fallback={<StaticShowcaseFallback title="AI Neural Intelligence Core" />}>
          <Suspense fallback={<StaticShowcaseFallback title="Loading Neural Network..." />}>
            <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.2, 4.4], fov: 42 }}>
              <StudioRig intensity={1.0} />
              <NeuralBrainMesh region={region} nodeCount={110} />
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
          </Suspense>
        </WebGLBoundary>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {REGIONS.map((r) => (
          <button
            key={r.id}
            onClick={() => setRegion(r.id)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-medium border transition-colors ${
              region === r.id ? 'bg-[#005FFF] border-[#00E5FF] text-white' : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}
