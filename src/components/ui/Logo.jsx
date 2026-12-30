import React from 'react';

/**
 * Optimized original CertWinX logo wrapper.
 * Preserves exact original PNG identity while serving responsive AVIF/WebP formats.
 */
export default function Logo({
  size = 'md',
  className = '',
  showWordmark = false,
  alt = 'CertWinX Private Limited',
}) {
  const heights = {
    xs: 'h-7',
    sm: 'h-9',
    md: 'h-10 sm:h-11',
    lg: 'h-14',
    xl: 'h-20',
  };

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <picture className="inline-flex items-center">
        <source srcSet="/certwinx-logo-512.avif" type="image/avif" />
        <source srcSet="/certwinx-logo-256.webp 256w, /certwinx-logo-512.webp 512w" type="image/webp" />
        <img
          src="/certwinx-logo.png"
          alt={alt}
          className={`${heights[size] || heights.md} w-auto object-contain shrink-0`}
          draggable={false}
          loading="eager"
        />
      </picture>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display font-bold tracking-tight text-ice text-sm sm:text-base">
            CertWin<span className="text-cyanx">X</span>
          </span>
          <span className="font-mono-tech text-[9px] tracking-[0.2em] uppercase text-slatex mt-0.5">
            AI · IT Studio
          </span>
        </span>
      )}
    </span>
  );
}
