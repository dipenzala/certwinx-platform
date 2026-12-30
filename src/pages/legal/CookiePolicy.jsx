import React from 'react';
import LegalShell from './LegalShell';

export default function CookiePolicy() {
  return (
    <LegalShell title="Cookie & Local Storage Policy">
      <p>This website uses essential session storage strictly for interface preferences such as whether the cinematic introduction has already played, selected experience mode (Standard / Immersive / Reduced), and active authentication sessions.</p>
      <p>We do not rely on browser localStorage as a primary database for leads, client data, authentication, or billing records.</p>
    </LegalShell>
  );
}
