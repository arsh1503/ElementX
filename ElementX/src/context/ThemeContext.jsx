import { createContext, useContext, useMemo } from "react";
import { THEMES } from "../data/themes.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

// Global state #1: the colour theme. Every page/component reads it from here
// instead of receiving `T` through many layers of props. Saved in localStorage.
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [saved, setTheme] = useLocalStorage("elementx.theme", "dark");
  const theme = THEMES[saved] ? saved : "dark"; // ignore a bad stored value
  const T = THEMES[theme];
  const value = useMemo(() => ({ theme, setTheme, T }), [theme, setTheme, T]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
