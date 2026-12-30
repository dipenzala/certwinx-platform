import React, { createContext, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const MotionContext = createContext(null);

const DEFAULT_SETTINGS = {
  preloaderEnabled: true,
  cursorEnabled: true,
  smokeEnabled: true,
  particleDensity: 0.75,
  glowIntensity: 0.8,
  animationSpeed: 1.0,
  scrollEffectsEnabled: true,
  mobileAnimationLevel: 1,
};

function detectInitialMode() {
  if (typeof window === 'undefined') return 'standard';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'reduced';
  const saved = window.sessionStorage.getItem('cwx_experience_mode');
  if (saved && ['standard', 'immersive', 'reduced'].includes(saved)) return saved;
  return window.innerWidth < 768 ? 'standard' : 'immersive';
}

export function ThemeMotionProvider({ children }) {
  const [experienceMode, setExperienceModeState] = useState(detectInitialMode);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [isTouch, setIsTouch] = useState(
    typeof window !== 'undefined' ? window.matchMedia('(pointer: coarse)').matches : false
  );
  const [language, setLanguage] = useState('en');

  // Optional CMS override from Supabase animation_settings
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    supabase
      .from('animation_settings')
      .select('*')
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) return;
        setSettings({
          preloaderEnabled: data.preloader_enabled ?? true,
          cursorEnabled: data.cursor_enabled ?? true,
          smokeEnabled: data.smoke_enabled ?? true,
          particleDensity: Number(data.particle_density ?? 0.75),
          glowIntensity: Number(data.glow_intensity ?? 0.8),
          animationSpeed: Number(data.animation_speed ?? 1.0),
          scrollEffectsEnabled: data.scroll_effects_enabled ?? true,
          mobileAnimationLevel: Number(data.mobile_animation_level ?? 1),
        });
        if (data.reduced_motion_default) {
          setExperienceModeState('reduced');
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 1024);
      setIsTouch(window.matchMedia('(pointer: coarse)').matches);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const setExperienceMode = (mode) => {
    if (!['standard', 'immersive', 'reduced'].includes(mode)) return;
    setExperienceModeState(mode);
    try {
      window.sessionStorage.setItem('cwx_experience_mode', mode);
    } catch {}
  };

  // Compute effective Motion Intensity Level (0, 1, 2, 3)
  let motionLevel = 2;
  if (experienceMode === 'reduced') motionLevel = 0;
  else if (isMobile) motionLevel = Math.min(settings.mobileAnimationLevel, experienceMode === 'immersive' ? 1 : 1);
  else if (experienceMode === 'immersive') {
    const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
    motionLevel = cores >= 6 ? 3 : 2;
  } else {
    motionLevel = 2;
  }

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('motion-level-0', 'motion-level-1', 'motion-level-2', 'motion-level-3');
    root.classList.add(`motion-level-${motionLevel}`);
  }, [motionLevel]);

  return (
    <MotionContext.Provider
      value={{
        experienceMode,
        setExperienceMode,
        motionLevel,
        settings,
        isMobile,
        isTouch,
        language,
        setLanguage,
      }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    return {
      experienceMode: 'standard',
      setExperienceMode: () => {},
      motionLevel: 2,
      settings: DEFAULT_SETTINGS,
      isMobile: false,
      isTouch: false,
      language: 'en',
      setLanguage: () => {},
    };
  }
  return ctx;
}
