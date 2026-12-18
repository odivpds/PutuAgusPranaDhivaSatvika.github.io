import React, { createContext, useContext, useEffect } from 'react';

const AudioContext = createContext(null);

export const AudioProvider = ({ children }) => {
  // Clean up legacy music local storage
  useEffect(() => {
    try {
      localStorage.removeItem('musicWasPlaying');
      localStorage.removeItem('musicCurrentTime');
    } catch {
      // Ignore storage errors on restricted environments
    }
  }, []);

  const playClickSFX = () => {};

  const playSwooshSFX = () => {};

  const startExperience = () => {};

  return (
    <AudioContext.Provider value={{
      isMusicPlaying: false,
      toggleMusic: () => {},
      playClickSFX,
      playSwooshSFX,
      startExperience
    }}>
      {children}
    </AudioContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAudio = () => useContext(AudioContext);
