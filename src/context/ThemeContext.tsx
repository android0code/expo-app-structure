import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getString, saveString, STORAGE_KEYS } from '../utils/storage';

// ─── Theme Definitions ────────────────────────────────────────────────────────

export type ThemeType = 'light' | 'dark';

export interface ThemeColors {
  bg: string;
  header: string;
  card: string;
  cardAlt: string;
  border: string;
  text: string;
  textMuted: string;
  textDim: string;
  error: string;
  errorBg: string;
  primary: string;
  accent: string;
  success: string;
  warning: string;
}

const lightTheme: ThemeColors = {
  bg: '#F8F9FA',
  header: '#FFFFFF',
  card: '#FFFFFF',
  cardAlt: '#F1F3F5',
  border: '#E9ECEF',
  text: '#212529',
  textMuted: '#868E96',
  textDim: '#ADB5BD',
  error: '#FA5252',
  errorBg: '#FFF5F5',
  primary: '#6C63FF',
  accent: '#74C0FC',
  success: '#40C057',
  warning: '#FAB005',
};

const darkTheme: ThemeColors = {
  bg: '#0A0A0A',
  header: '#111111',
  card: '#141414',
  cardAlt: '#1A1A1A',
  border: '#2A2A2A',
  text: '#FFFFFF',
  textMuted: '#888888',
  textDim: '#444444',
  error: '#FF4D4D',
  errorBg: '#1A0000',
  primary: '#FFFFFF',
  accent: '#A29BFE',
  success: '#22C55E',
  warning: '#F59E0B',
};

// ─── Context ──────────────────────────────────────────────────────────────────

interface ThemeContextProps {
  theme: ThemeType;
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
  isLoaded: boolean;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeType>('dark');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load persisted theme on mount
  useEffect(() => {
    const loadTheme = async () => {
      const persistedTheme = await getString(STORAGE_KEYS.THEME) as ThemeType | null;
      if (persistedTheme) {
        setTheme(persistedTheme);
      }
      setIsLoaded(true);
    };
    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    // Persist choice asynchronously
    await saveString(STORAGE_KEYS.THEME, nextTheme);
  };

  const isDark = theme === 'dark';
  const colors = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, colors, isDark, toggleTheme, isLoaded }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
