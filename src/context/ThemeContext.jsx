import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);

const STORAGE_KEY = "anand_portfolio_theme_mode";

export function getTimeBasedTheme(date = new Date()) {
  const hour = date.getHours();
  // Light mode from 06:00 AM to 06:59 PM; Dark mode from 07:00 PM to 05:59 AM
  return hour >= 6 && hour < 19 ? "light" : "dark";
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark" || saved === "auto") return saved;
    } catch {
      // Ignore storage errors
    }
    return "auto";
  });

  const [timeTheme, setTimeTheme] = useState(() => getTimeBasedTheme());

  useEffect(() => {
    const syncTimeTheme = () => {
      setTimeTheme(getTimeBasedTheme());
    };
    syncTimeTheme();
    const interval = window.setInterval(syncTimeTheme, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const resolvedTheme = mode === "auto" ? timeTheme : mode;

  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === "dark") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", resolvedTheme === "dark" ? "#050816" : "#f8fafc");
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }, [mode, resolvedTheme]);

  const cycleMode = useCallback(() => {
    setMode((prev) => {
      if (prev === "auto") return resolvedTheme === "dark" ? "light" : "dark";
      if (prev === "light") return "dark";
      return "auto";
    });
  }, [resolvedTheme]);

  const value = useMemo(
    () => ({
      mode,
      resolvedTheme,
      isDark: resolvedTheme === "dark",
      setMode,
      cycleMode,
    }),
    [mode, resolvedTheme, cycleMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeMode() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeMode must be used inside ThemeProvider");
  }
  return ctx;
}
