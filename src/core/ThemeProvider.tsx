import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { type ThemeName, THEMES } from './types';

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    const saved = localStorage.getItem('cnc-pres-theme');
    return (saved as ThemeName) || 'blue';
  });

  const setTheme = useCallback((t: ThemeName) => {
    setThemeState(t);
    localStorage.setItem('cnc-pres-theme', t);
  }, []);

  const cycleTheme = useCallback(() => {
    const names = THEMES.map(t => t.name);
    const idx = names.indexOf(theme);
    const next = names[(idx + 1) % names.length];
    setTheme(next);
  }, [theme, setTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
