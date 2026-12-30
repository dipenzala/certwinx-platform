/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Digital Intelligence Universe Design System
        void: '#030712',
        midnight: '#071426',
        navy: '#081A31',
        surface: {
          DEFAULT: '#0B1628',
          elevated: '#10203A',
          card: '#0D1B30',
        },
        electric: {
          DEFAULT: '#008CFF',
          hover: '#1BA0FF',
          glow: 'rgba(0, 140, 255, 0.35)',
        },
        royal: {
          DEFAULT: '#174BFF',
          hover: '#2F5EFF',
        },
        cyanx: {
          DEFAULT: '#00E5FF',
          soft: '#64D8FF',
        },
        silver: '#CBD5E1',
        ice: '#F8FAFC',
        slatex: '#94A3B8',

        // Compatibility aliases mapped cleanly to the new palette
        canvas: '#030712',
        paper: '#071426',
        ink: '#F8FAFC',
        graphite: '#CBD5E1',
        muted: '#94A3B8',
        line: 'rgba(148, 163, 184, 0.16)',
        blue: {
          DEFAULT: '#008CFF',
          soft: 'rgba(0, 140, 255, 0.14)',
          deep: '#081A31',
          hover: '#174BFF',
          light: '#64D8FF',
        },
        deepblue: {
          DEFAULT: '#081A31',
          hover: '#0D2647',
          soft: '#174BFF',
        },
        sky: {
          DEFAULT: '#64D8FF',
          soft: 'rgba(100, 216, 255, 0.12)',
          deep: '#008CFF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Sora', 'system-ui', 'sans-serif'],
        sora: ['Sora', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'hero-xl': ['clamp(2.5rem, 6.2vw, 6.75rem)', { lineHeight: '0.96', letterSpacing: '-0.04em' }],
        'display-xl': ['clamp(2.25rem, 5vw, 4.75rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(1.85rem, 4vw, 3.5rem)', { lineHeight: '1.06', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(1.5rem, 2.8vw, 2.5rem)', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
        'display-sm': ['clamp(1.2rem, 2vw, 1.75rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(0, 140, 255, 0.45)',
        'glow-cyan': '0 0 36px -8px rgba(0, 229, 255, 0.4)',
        'glow-lg': '0 24px 80px -20px rgba(0, 140, 255, 0.35)',
        metallic: '0 1px 0 rgba(255,255,255,0.08) inset, 0 20px 50px -20px rgba(0,0,0,0.8)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #00E5FF 0%, #008CFF 48%, #174BFF 100%)',
        'metal-gradient': 'linear-gradient(180deg, #F8FAFC 0%, #CBD5E1 60%, #64748B 100%)',
        'midnight-radial': 'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(0,140,255,0.16), transparent 65%)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'shimmer-sweep': 'shimmerSweep 3.2s linear infinite',
        'marquee-slow': 'marqueeScroll 36s linear infinite',
        'spin-slow': 'spin 24s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        shimmerSweep: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
        marqueeScroll: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
