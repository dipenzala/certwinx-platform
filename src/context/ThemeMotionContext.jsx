import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { getTranslation } from '../data/i18n';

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

function detectInitialSiteMode() {
  if (typeof window === 'undefined') return 'cinematic';
  try {
    const saved = window.localStorage.getItem('cwx_site_mode');
    if (saved && ['business', 'cinematic', 'explore', 'lab'].includes(saved)) return saved;
  } catch {}
  return window.innerWidth < 768 ? 'business' : 'cinematic';
}

function detectInitialLanguage() {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem('cwx_lang');
    if (saved && ['en', 'hi', 'gu'].includes(saved)) return saved;
  } catch {}
  return 'en';
}

export function ThemeMotionProvider({ children }) {
  const [experienceMode, setExperienceModeState] = useState(detectInitialMode);
  const [siteMode, setSiteModeState] = useState(detectInitialSiteMode); // 'business' | 'cinematic' | 'explore' | 'lab'
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [isTouch, setIsTouch] = useState(
    typeof window !== 'undefined' ? window.matchMedia('(pointer: coarse)').matches : false
  );
  const [language, setLanguageState] = useState(detectInitialLanguage);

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

  const setExperienceMode = useCallback((mode) => {
    if (!['standard', 'immersive', 'reduced'].includes(mode)) return;
    setExperienceModeState(mode);
    try {
      window.sessionStorage.setItem('cwx_experience_mode', mode);
    } catch {}
  }, []);

  const setSiteMode = useCallback((mode) => {
    if (!['business', 'cinematic', 'explore', 'lab'].includes(mode)) return;
    setSiteModeState(mode);
    try {
      window.localStorage.setItem('cwx_site_mode', mode);
    } catch {}
    if (mode === 'business') setExperienceMode('standard');
    if (mode === 'cinematic' || mode === 'explore' || mode === 'lab') setExperienceMode('immersive');
  }, [setExperienceMode]);

  const setLanguage = useCallback((code) => {
    if (!['en', 'hi', 'gu'].includes(code)) return;
    setLanguageState(code);
    try {
      window.localStorage.setItem('cwx_lang', code);
    } catch {}
    if (typeof document !== 'undefined') {
      document.documentElement.lang = code;
    }
  }, []);

  // Compute effective Motion Intensity Level (0, 1, 2, 3)
  let motionLevel = 2;
  if (experienceMode === 'reduced') motionLevel = 0;
  else if (isMobile) motionLevel = Math.min(settings.mobileAnimationLevel, 1);
  else if (siteMode === 'business') motionLevel = 1;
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
    root.dataset.siteMode = siteMode;
  }, [motionLevel, siteMode]);

  const t = getTranslation(language);

  return (
    <MotionContext.Provider
      value={{
        experienceMode,
        setExperienceMode,
        siteMode,
        setSiteMode,
        motionLevel,
        settings,
        isMobile,
        isTouch,
        language,
        setLanguage,
        t,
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
      siteMode: 'cinematic',
      setSiteMode: () => {},
      motionLevel: 2,
      settings: DEFAULT_SETTINGS,
      isMobile: false,
      isTouch: false,
      language: 'en',
      setLanguage: () => {},
      t: getTranslation('en'),
    };
  }
  return ctx;
}
