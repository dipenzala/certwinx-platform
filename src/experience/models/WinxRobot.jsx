import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HOLO_VERTEX, HOLO_FRAGMENT, BEAM_VERTEX, BEAM_FRAGMENT, PARTICLE_VERTEX, PARTICLE_FRAGMENT } from '../shaders/holoShaders';

/**
 * WINX — Original Procedural 3D Humanoid AI Brand Ambassador
 * White ceramic armor, gunmetal titanium anatomy, optical glass visor,
 * blinking cursor-tracking eyes, articulated neck/shoulders/hands,
 * CertWinX chest emblem, holographic project/service projections.
 */
export function WinxCharacter({ state = 'idle', pointer = { x: 0, y: 0 }, scrollProgress = 0, speed = 1 }) {
  const rootRef = useRef();
  const torsoRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const eyeLidScale = useRef(1);
  const nextBlink = useRef(2.4);
  const leftShoulderRef = useRef();
  const rightShoulderRef = useRef();
  const rightForearmRef = useRef();
  const holoRef = useRef();
  const holoServicesRef = useRef();

  // Shared PBR Materials
  const materials = useMemo(() => {
    const ceramic = new THREE.MeshPhysicalMaterial({
      color: '#EEF4FA',
      metalness: 0.14,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });
    const gunmetal = new THREE.MeshStandardMaterial({
      color: '#111827',
      metalness: 0.92,
      roughness: 0.28,
    });
    const titanium = new THREE.MeshStandardMaterial({
      color: '#94A3B8',
      metalness: 0.95,
      roughness: 0.18,
    });
    const visor = new THREE.MeshPhysicalMaterial({
      color: '#030712',
      metalness: 0.2,
      roughness: 0.06,
      transmission: 0.35,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.92,
    });
    const glowCyan = new THREE.MeshStandardMaterial({
      color: '#00E5FF',
      emissive: '#00E5FF',
      emissiveIntensity: 2.0,
      roughness: 0.1,
    });
    const glowBlue = new THREE.MeshStandardMaterial({
      color: '#008CFF',
      emissive: '#005FFF',
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });
    return { ceramic, gunmetal, titanium, visor, glowCyan, glowBlue };
  }, []);

  const holoMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: HOLO_VERTEX,
        fragmentShader: HOLO_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#00E5FF') },
          uOpacity: { value: 0.85 },
        },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    []
  );

  useFrame((clockState, delta) => {
    const t = clockState.clock.getElapsedTime() * speed;
    holoMat.uniforms.uTime.value = t;

    // Breathing + scroll tilt on root
    if (rootRef.current) {
      rootRef.current.position.y = -0.78 + Math.sin(t * 1.4) * 0.055;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointer.x * 0.18 + scrollProgress * 0.65 - 0.15,
        0.05
      );
    }

    // Subtle chest breathing expansion
    if (torsoRef.current) {
      const breath = 1 + Math.sin(t * 1.4) * 0.012;
      torsoRef.current.scale.set(breath, 1, breath);
    }

    // Smooth cursor head tracking with damping & natural constraints
    if (headRef.current) {
      const targetYaw =
        state === 'thinking'
          ? -0.22 + Math.sin(t * 0.7) * 0.08
          : state === 'listening'
            ? 0.12
            : THREE.MathUtils.clamp(pointer.x * 0.55, -0.58, 0.58);
      const targetPitch =
        state === 'thinking'
          ? -0.18
          : state === 'boot'
            ? 0.28
            : THREE.MathUtils.clamp(-pointer.y * 0.34, -0.35, 0.32);

      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetYaw, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetPitch, 0.08);
      headRef.current.rotation.z = THREE.MathUtils.lerp(
        headRef.current.rotation.z,
        state === 'listening' ? 0.1 : -pointer.x * 0.06,
        0.06
      );
    }

    // Natural eye blinking
    if (t > nextBlink.current) {
      const blinkPhase = (t - nextBlink.current) / 0.16;
      if (blinkPhase < 1) {
        eyeLidScale.current = Math.max(0.08, Math.abs(Math.cos(blinkPhase * Math.PI)));
      } else {
        eyeLidScale.current = 1;
        nextBlink.current = t + 2.6 + Math.random() * 2.8;
      }
    }
    const eyeYScale = state === 'boot' ? 0.08 : eyeLidScale.current;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, eyeYScale, 0.35);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, eyeYScale, 0.35);
      const eyeX = THREE.MathUtils.clamp(pointer.x * 0.035, -0.04, 0.04);
      const eyeY = THREE.MathUtils.clamp(pointer.y * 0.025, -0.025, 0.025);
      leftEyeRef.current.position.x = -0.175 + eyeX;
      rightEyeRef.current.position.x = 0.175 + eyeX;
      leftEyeRef.current.position.y = 0.06 + eyeY;
      rightEyeRef.current.position.y = 0.06 + eyeY;
    }

    // Shoulder & articulated arm presentation poses
    if (rightShoulderRef.current && rightForearmRef.current) {
      const raising = state === 'presenting' || state === 'services' || state === 'greeting';
      const targetArmX = raising ? -0.95 : -0.12 + Math.sin(t * 1.1) * 0.03;
      const targetArmZ = raising ? -0.22 : -0.18;
      rightShoulderRef.current.rotation.x = THREE.MathUtils.lerp(rightShoulderRef.current.rotation.x, targetArmX, 0.08);
      rightShoulderRef.current.rotation.z = THREE.MathUtils.lerp(rightShoulderRef.current.rotation.z, targetArmZ, 0.08);
      rightForearmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightForearmRef.current.rotation.x,
        raising ? -0.55 + Math.sin(t * 2.2) * 0.05 : -0.18,
        0.08
      );
    }
    if (leftShoulderRef.current) {
      leftShoulderRef.current.rotation.x = THREE.MathUtils.lerp(
        leftShoulderRef.current.rotation.x,
        state === 'services' ? -0.65 : -0.08 + Math.cos(t * 1.0) * 0.03,
        0.07
      );
    }

    // Holographic projection panels
    if (holoRef.current) {
      const active = state === 'presenting' || state === 'listening' || state === 'thinking';
      const s = active ? 1 : 0.001;
      holoRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
      holoRef.current.rotation.y += delta * 0.9;
    }
    if (holoServicesRef.current) {
      const active = state === 'services';
      const s = active ? 1 : 0.001;
      holoServicesRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
      holoServicesRef.current.rotation.y += delta * 1.1;
    }
  });

  return (
    <group ref={rootRef} scale={1.18}>
      {/* ============ TORSO / CHEST ARMOR ============ */}
      <group ref={torsoRef} position={[0, 0.35, 0]}>
        {/* Inner gunmetal core chassis */}
        <mesh material={materials.gunmetal}>
          <cylinderGeometry args={[0.72, 0.46, 1.35, 24]} />
        </mesh>

        {/* Sculpted white ceramic chest carapace */}
        <mesh position={[0, 0.22, 0.16]} scale={[1.18, 0.85, 0.72]} material={materials.ceramic}>
          <sphereGeometry args={[0.68, 32, 24]} />
        </mesh>

        {/* Lower abdominal titanium segments */}
        <mesh position={[0, -0.35, 0.04]} material={materials.titanium}>
          <cylinderGeometry args={[0.48, 0.38, 0.42, 20]} />
        </mesh>
        <mesh position={[0, -0.18, 0.05]} material={materials.gunmetal}>
          <torusGeometry args={[0.46, 0.028, 12, 32]} />
        </mesh>

        {/* Glowing Collar Energy Conduit */}
        <mesh position={[0, 0.74, 0.06]} rotation={[Math.PI / 2, 0, 0]} material={materials.glowBlue}>
          <torusGeometry args={[0.44, 0.024, 14, 48]} />
        </mesh>

        {/* Chest Core Plate & CertWinX 4-Bar Emblem */}
        <group position={[0, 0.26, 0.61]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.gunmetal}>
            <cylinderGeometry args={[0.24, 0.24, 0.055, 32]} />
          </mesh>
          <mesh position={[0, 0, 0.032]} material={materials.glowCyan}>
            <torusGeometry args={[0.19, 0.012, 12, 48]} />
          </mesh>
          {/* Mini ascending bars from original CertWinX logo */}
          {[-0.085, -0.028, 0.028, 0.085].map((bx, i) => {
            const h = i === 3 ? 0.16 : 0.06 + i * 0.05;
            return (
              <mesh
                key={bx}
                position={[bx, -0.07 + h / 2, 0.036]}
                material={i % 2 === 0 ? materials.glowCyan : materials.titanium}
              >
                <boxGeometry args={[0.036, h, 0.025]} />
              </mesh>
            );
          })}
        </group>

        {/* Side rib energy lines */}
        {[-0.58, 0.58].map((sx) => (
          <mesh
            key={sx}
            position={[sx, 0.12, 0.25]}
            rotation={[0.2, sx > 0 ? -0.35 : 0.35, sx > 0 ? 0.2 : -0.2]}
            material={materials.glowBlue}
          >
            <boxGeometry args={[0.025, 0.56, 0.04]} />
          </mesh>
        ))}
      </group>

      {/* ============ MECHANICAL NECK ASSEMBLY ============ */}
      <group position={[0, 1.18, 0.02]}>
        <mesh material={materials.gunmetal}>
          <cylinderGeometry args={[0.16, 0.22, 0.42, 20]} />
        </mesh>
        {[-0.12, 0.12].map((px) => (
          <mesh key={px} position={[px, -0.02, 0.06]} rotation={[0.08, 0, px > 0 ? 0.18 : -0.18]} material={materials.titanium}>
            <cylinderGeometry args={[0.032, 0.032, 0.4, 12]} />
          </mesh>
        ))}
        <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.glowCyan}>
          <torusGeometry args={[0.19, 0.012, 10, 32]} />
        </mesh>
      </group>

      {/* ============ ARTICULATED HEAD & OPTICAL VISOR ============ */}
      <group ref={headRef} position={[0, 1.66, 0.05]}>
        {/* Sculpted white ceramic cranium */}
        <mesh scale={[0.88, 1.06, 0.96]} material={materials.ceramic}>
          <sphereGeometry args={[0.48, 36, 28]} />
        </mesh>

        {/* Chin/jaw armor plate */}
        <mesh position={[0, -0.22, 0.14]} scale={[0.72, 0.55, 0.72]} material={materials.ceramic}>
          <boxGeometry args={[0.52, 0.42, 0.46]} />
        </mesh>

        {/* Curved Optical Glass Facial Visor */}
        <mesh position={[0, 0.04, 0.22]} scale={[0.84, 0.62, 0.68]} material={materials.visor}>
          <sphereGeometry args={[0.46, 32, 24]} />
        </mesh>

        {/* Expressive Glowing Twin Eye Assemblies (Track Cursor + Blink) */}
        <group ref={leftEyeRef} position={[-0.175, 0.06, 0.495]}>
          <mesh material={materials.glowCyan}>
            <torusGeometry args={[0.068, 0.014, 12, 32]} />
          </mesh>
          <mesh position={[0, 0, 0.008]} material={materials.glowCyan}>
            <circleGeometry args={[0.034, 24]} />
          </mesh>
        </group>

        <group ref={rightEyeRef} position={[0.175, 0.06, 0.495]}>
          <mesh material={materials.glowCyan}>
            <torusGeometry args={[0.068, 0.014, 12, 32]} />
          </mesh>
          <mesh position={[0, 0, 0.008]} material={materials.glowCyan}>
            <circleGeometry args={[0.034, 24]} />
          </mesh>
        </group>

        {/* Brow Titanium Seam */}
        <mesh position={[0, 0.26, 0.37]} rotation={[0.25, 0, 0]} material={materials.glowBlue}>
          <boxGeometry args={[0.44, 0.016, 0.03]} />
        </mesh>

        {/* Ear-Pod Acoustic Sensor Halos */}
        {[-0.44, 0.44].map((ex) => (
          <group key={ex} position={[ex, 0.03, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} material={materials.titanium}>
              <cylinderGeometry args={[0.12, 0.14, 0.09, 24]} />
            </mesh>
            <mesh position={[ex > 0 ? 0.05 : -0.05, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.glowCyan}>
              <torusGeometry args={[0.09, 0.012, 10, 28]} />
            </mesh>
          </group>
        ))}

        {/* Holographic Aura Ring behind head */}
        <mesh position={[0, 0.05, -0.35]} material={holoMat}>
          <torusGeometry args={[0.66, 0.018, 12, 64]} />
        </mesh>
      </group>

      {/* ============ LEFT SHOULDER & ARM ============ */}
      <group ref={leftShoulderRef} position={[-0.92, 0.8, 0.04]}>
        <mesh material={materials.gunmetal}>
          <sphereGeometry args={[0.22, 20, 16]} />
        </mesh>
        <mesh position={[-0.08, 0.06, 0.02]} scale={[1.1, 0.8, 1]} material={materials.ceramic}>
          <sphereGeometry args={[0.24, 24, 18]} />
        </mesh>
        <mesh position={[-0.12, -0.44, 0]} rotation={[0, 0, -0.08]} material={materials.ceramic}>
          <cylinderGeometry args={[0.13, 0.105, 0.72, 18]} />
        </mesh>
      </group>

      {/* ============ RIGHT SHOULDER, FOREARM & ARTICULATED HAND ============ */}
      <group ref={rightShoulderRef} position={[0.92, 0.8, 0.04]}>
        <mesh material={materials.gunmetal}>
          <sphereGeometry args={[0.22, 20, 16]} />
        </mesh>
        <mesh position={[0.08, 0.06, 0.02]} scale={[1.1, 0.8, 1]} material={materials.ceramic}>
          <sphereGeometry args={[0.24, 24, 18]} />
        </mesh>
        <mesh position={[0.12, -0.4, 0]} rotation={[0, 0, 0.08]} material={materials.ceramic}>
          <cylinderGeometry args={[0.13, 0.105, 0.68, 18]} />
        </mesh>

        {/* Forearm + Articulated Hand */}
        <group ref={rightForearmRef} position={[0.14, -0.76, 0]}>
          <mesh material={materials.gunmetal}>
            <sphereGeometry args={[0.105, 16, 16]} />
          </mesh>
          <mesh position={[0, -0.32, 0.04]} material={materials.ceramic}>
            <cylinderGeometry args={[0.095, 0.072, 0.56, 16]} />
          </mesh>
          {/* Wrist Holographic Emitter */}
          <mesh position={[0, -0.58, 0.06]} rotation={[Math.PI / 2, 0, 0]} material={materials.glowCyan}>
            <torusGeometry args={[0.075, 0.01, 10, 24]} />
          </mesh>
          {/* Palm + 4 articulated fingers */}
          <group position={[0, -0.68, 0.06]}>
            <mesh material={materials.titanium}>
              <boxGeometry args={[0.13, 0.12, 0.045]} />
            </mesh>
            {[-0.048, -0.016, 0.016, 0.048].map((fx, fi) => (
              <mesh key={fx} position={[fx, -0.1, 0.015]} rotation={[0.25, 0, 0]} material={materials.ceramic}>
                <cylinderGeometry args={[0.012, 0.009, 0.1 + (fi === 1 || fi === 2 ? 0.025 : 0), 8]} />
              </mesh>
            ))}
          </group>

          {/* Holographic Project Interface (Visible on "Start a Project" hover / AI active) */}
          <group ref={holoRef} position={[0.05, -0.95, 0.35]} scale={0.001}>
            <mesh material={holoMat}>
              <planeGeometry args={[0.72, 0.46]} />
            </mesh>
            <mesh position={[0, 0, 0.01]} material={materials.glowCyan}>
              <torusGeometry args={[0.24, 0.008, 8, 48]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Miniature Technology Objects Orbit (Visible when hovering "Explore Our Universe") */}
      <group ref={holoServicesRef} position={[0, 0.9, 0.9]} scale={0.001}>
        {[0, 1, 2, 3].map((i) => {
          const ang = (i * Math.PI) / 2;
          return (
            <mesh key={i} position={[Math.cos(ang) * 0.78, Math.sin(ang) * 0.25, Math.sin(ang) * 0.4]} material={i % 2 === 0 ? materials.glowCyan : materials.titanium}>
              <octahedronGeometry args={[0.13, 0]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/** Atmospheric volumetric light shafts + GPU point-cloud starfield */
export function AtmosphereRig({ particleCount = 2400 }) {
  const beamMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: BEAM_VERTEX,
        fragmentShader: BEAM_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#00A8FF') },
          uIntensity: { value: 0.16 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    []
  );

  const { geo, mat } = useMemo(() => {
    const count = Math.max(200, particleCount);
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = -2 - Math.random() * 14;
      scales[i] = 0.6 + Math.random() * 1.4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    g.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));

    const m = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uColor: { value: new THREE.Color('#64D8FF') },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geo: g, mat: m };
  }, [particleCount]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    beamMat.uniforms.uTime.value = t;
    mat.uniforms.uTime.value = t;
  });

  return (
    <>
      <points geometry={geo} material={mat} />
      {/* Angled volumetric light shafts */}
      <mesh position={[-2.2, 2.2, -3.5]} rotation={[0, 0, -0.35]} material={beamMat}>
        <planeGeometry args={[2.8, 12]} />
      </mesh>
      <mesh position={[2.6, 2.0, -4.2]} rotation={[0, 0, 0.28]} material={beamMat}>
        <planeGeometry args={[2.2, 11]} />
      </mesh>
    </>
  );
}
