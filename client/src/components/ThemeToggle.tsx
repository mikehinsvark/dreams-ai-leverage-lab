import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" className="lab-theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light viewing mode" : "Switch to dark viewing mode"} title={theme === "dark" ? "Switch to light viewing mode" : "Switch to dark viewing mode"}>
      <span className="lab-theme-toggle__light"><Sun size={15} aria-hidden="true" /><span>Light</span></span>
      <span className="lab-theme-toggle__dark"><Moon size={15} aria-hidden="true" /><span>Dark</span></span>
      <span className="sr-only" aria-live="polite">{theme === "dark" ? "Dark viewing mode is active" : "Light viewing mode is active"}</span>
    </button>
  );
}
