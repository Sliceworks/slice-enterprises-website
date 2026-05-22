import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      onClick={toggleTheme}
      className={`relative w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-gold transition-colors duration-300 mix-blend-normal opacity-100 ${className}`}
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
    >
      {/* Sun — visible in light mode */}
      <Sun
        className={`absolute w-[21px] h-[21px] transition-all duration-500 ${
          isLight
            ? "rotate-0 scale-100 opacity-100"
            : "rotate-90 scale-0 opacity-0"
        }`}
        strokeWidth={1.8}
      />

      {/* Moon (crescent) — visible in dark mode */}
      <Moon
        className={`absolute w-[21px] h-[21px] transition-all duration-500 ${
          isLight
            ? "-rotate-90 scale-0 opacity-0"
            : "rotate-0 scale-100 opacity-100"
        }`}
        strokeWidth={1.8}
      />
    </button>
  );
}
