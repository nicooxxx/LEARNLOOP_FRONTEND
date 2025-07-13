import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type DarkModeContextType = {
  darkMode: boolean;
  toggleDarkMode: () => void;
};

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined);

export const DarkModeProvider = ({ children }: { children: ReactNode }) => {
  const [darkMode, setDarkMode] = useState(true); // Default: Darkmode

  useEffect(() => {
    // Prüfen auf gespeicherten Modus im localStorage
    const saved = localStorage.getItem('darkMode');
    const savedMode = saved !== null ? saved === 'true' : true; // Standard auf Darkmode
    setDarkMode(savedMode);

    // Body-Klasse setzen
    document.body.classList.add(savedMode ? 'dark-mode' : 'light-mode');
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', String(newMode));

    document.body.classList.remove(newMode ? 'light-mode' : 'dark-mode');
    document.body.classList.add(newMode ? 'dark-mode' : 'light-mode');
  };

  return (
    <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export const useDarkMode = () => {
  const context = useContext(DarkModeContext);
  if (context === undefined) {
    throw new Error('useDarkMode must be used within a DarkModeProvider');
  }
  return context;
};
