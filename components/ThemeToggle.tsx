"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? theme === "dark" : true;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to pink light theme" : "Switch to dark plum theme"}
      title={isDark ? "Switch to Pink Light Theme" : "Switch to Dark Plum Theme"}
      className="group inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-sm transition-all duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)]"
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-[var(--accent-blush)] transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <Moon className="h-4 w-4 text-[var(--secondary)] transition-transform duration-300 group-hover:-rotate-12" />
      )}
    </button>
  );
}
