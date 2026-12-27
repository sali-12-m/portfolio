"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ showLabel = false }) {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-zinc-200 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 ${
        showLabel ? "px-4 py-2.5 text-sm" : "h-9 px-3"
      }`}
    >
      <Sun className="hidden h-3.5 w-3.5 dark:block" aria-hidden="true" />
      <Moon className="block h-3.5 w-3.5 dark:hidden" aria-hidden="true" />
      {showLabel && (
        <>
          <span className="hidden dark:inline">Light mode</span>
          <span className="inline dark:hidden">Dark mode</span>
        </>
      )}
    </button>
  );
}
