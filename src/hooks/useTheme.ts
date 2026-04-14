import { useCallback, useEffect, useState } from "react";

export const THEME_OPTIONS = {
  LIGHT: "light",
  DARK: "dark",
} as const;

export type ThemeMode = (typeof THEME_OPTIONS)[keyof typeof THEME_OPTIONS];

export interface UseThemeResult {
  isDark: boolean;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "theme";

function applyTheme(isDark: boolean) {
  document.documentElement.classList.toggle("dark", isDark);
}

function getInitialTheme(): ThemeMode {
  const savedTheme = localStorage.getItem(STORAGE_KEY);

  if (savedTheme === THEME_OPTIONS.DARK || savedTheme === THEME_OPTIONS.LIGHT) {
    return savedTheme as ThemeMode;
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? THEME_OPTIONS.DARK : THEME_OPTIONS.LIGHT;
}

export function useTheme(): UseThemeResult {
  const [theme, setThemeState] = useState<ThemeMode>(() => getInitialTheme());

  useEffect(() => {
    const isDark = theme === THEME_OPTIONS.DARK;
    applyTheme(isDark);

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {}
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) =>
      prev === THEME_OPTIONS.DARK ? THEME_OPTIONS.LIGHT : THEME_OPTIONS.DARK,
    );
  }, []);

  return {
    isDark: theme === THEME_OPTIONS.DARK,
    theme,
    setTheme,
    toggleTheme,
  };
}
