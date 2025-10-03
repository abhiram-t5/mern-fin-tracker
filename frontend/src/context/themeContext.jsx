import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";

export const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
  setTheme: (_theme) => {},
});

const THEME_KEY = "theme";

export const ThemeProvider = ({ children }) => {
  const getSystemPref = () => {
    if (typeof window === "undefined") return "light";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const readInitialTheme = () => {
    if (typeof window === "undefined") return "light";
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return getSystemPref();
  };

  const [theme, setThemeState] = useState(readInitialTheme);

  const applyThemeToDom = useCallback((nextTheme) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", nextTheme);
  }, []);

  useEffect(() => {
    applyThemeToDom(theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (err) {}
  }, [theme, applyThemeToDom]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e) => {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored !== "light" && stored !== "dark") {
        setThemeState(e.matches ? "dark" : "light");
      }
    };
    if (mq && mq.addEventListener) {
      mq.addEventListener("change", handler);
    } else if (mq && mq.addListener) {
      mq.addListener(handler);
    }
    return () => {
      if (mq && mq.removeEventListener) {
        mq.removeEventListener("change", handler);
      } else if (mq && mq.removeListener) {
        mq.removeListener(handler);
      }
    };
  }, []);

  const setTheme = useCallback((nextTheme) => {
    setThemeState(nextTheme === "dark" ? "dark" : "light");
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme, setTheme }), [theme, toggleTheme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;


