import React, { createContext, useContext, useState, useCallback } from 'react';
import { soundController } from './SoundController';

const ExperienceContext = createContext(null);

export function ExperienceProvider({ children }) {
  // WINX character animation states: idle | presenting | services | listening | thinking | greeting
  const [winxState, setWinxState] = useState('idle');
  const [activeSceneLabel, setActiveSceneLabel] = useState('01 / WINX ACTIVATION');
  const [soundEnabled, setSoundEnabled] = useState(false);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundController.setEnabled(next);
      return next;
    });
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        winxState,
        setWinxState,
        activeSceneLabel,
        setActiveSceneLabel,
        soundEnabled,
        toggleSound,
        sound: soundController,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    return {
      winxState: 'idle',
      setWinxState: () => {},
      activeSceneLabel: '01 / WINX ACTIVATION',
      setActiveSceneLabel: () => {},
      soundEnabled: false,
      toggleSound: () => {},
      sound: soundController,
    };
  }
  return ctx;
}
