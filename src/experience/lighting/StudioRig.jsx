import React from 'react';

/**
 * Shared luxury science-fiction lighting rig:
 * Crisp ice-white key light, electric-blue rim, cyan fill, deep midnight hemisphere.
 */
export default function StudioRig({ intensity = 1 }) {
  return (
    <>
      <hemisphereLight args={['#DDEBFF', '#020305', 0.45 * intensity]} />
      <directionalLight position={[5, 7, 6]} intensity={2.2 * intensity} color="#FFFFFF" />
      <directionalLight position={[-6, 3, -4]} intensity={1.8 * intensity} color="#00A8FF" />
      <pointLight position={[3, 1.2, 3.5]} intensity={3.2 * intensity} distance={14} color="#00E5FF" />
      <pointLight position={[-3.5, -2, 2]} intensity={2.4 * intensity} distance={12} color="#005FFF" />
    </>
  );
}
