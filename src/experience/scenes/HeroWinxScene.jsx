import React, { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useMotion } from '../../context/ThemeMotionContext';
import { useExperience } from '../core/ExperienceContext';
import { getQualityProfile } from '../core/QualityManager';
import { WebGLBoundary, StaticShowcaseFallback } from '../core/WebGLFallback';
import StudioRig from '../lighting/StudioRig';
import { WinxCharacter, AtmosphereRig } from '../models/WinxRobot';

export default function HeroWinxScene({ scrollProgress = 0 }) {
  const { motionLevel, settings } = useMotion();
  const { winxState } = useExperience();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const profile = getQualityProfile(motionLevel);

  const handleMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    });
  };

  if (!profile.webglEnabled) {
    return (
      <StaticShowcaseFallback
        title="WINX — CertWinX Digital Ambassador"
        subtitle="3D robot scene paused in Reduced Motion mode."
      />
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative w-full h-[380px] sm:h-[480px] lg:h-[600px]"
      aria-label="Interactive 3D WINX AI Brand Ambassador"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(0,168,255,0.22),transparent_60%)]" />
      <WebGLBoundary fallback={<StaticShowcaseFallback title="WINX AI Ambassador" />}>
        <Suspense fallback={<StaticShowcaseFallback title="Initializing WINX..." />}>
          <Canvas
            dpr={profile.dpr}
            camera={{ position: [0, 0.25, 6.45], fov: 38 }}
            gl={{ antialias: profile.antialias, alpha: true, powerPreference: 'high-performance' }}
          >
            <fog attach="fog" args={['#020305', 7, 22]} />
            <StudioRig intensity={1.05} />
            <AtmosphereRig particleCount={profile.particles} />
            <WinxCharacter
              state={winxState}
              pointer={pointer}
              scrollProgress={scrollProgress}
              speed={settings.animationSpeed}
            />
          </Canvas>
        </Suspense>
      </WebGLBoundary>
    </div>
  );
}
