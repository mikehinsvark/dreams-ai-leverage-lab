import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";
interface ThemeContextType { theme: Theme; toggleTheme: () => void; switchable: boolean; }
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children, defaultTheme = "dark", switchable = true }: {
  children: React.ReactNode; defaultTheme?: Theme; switchable?: boolean;
}) {
  // Match prerendered markup on first render. The head bootstrap applies the saved
  // palette before paint; labels are CSS-driven so hydration never flashes.
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  useEffect(() => {
    const sync = () => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    sync();
    window.addEventListener("lab-theme-change", sync);
    return () => window.removeEventListener("lab-theme-change", sync);
  }, []);
  const toggleTheme = () => {
    const next: Theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#f3f7fc" : "#03090D");
    try { localStorage.setItem("aileveragelab:theme", next); } catch { /* Private browsing remains usable. */ }
    setTheme(next);
    window.dispatchEvent(new Event("lab-theme-change"));
  };
  return <ThemeContext.Provider value={{ theme, toggleTheme, switchable }}>{children}</ThemeContext.Provider>;
}
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
