"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY, themeColors, type Theme } from "@/lib/theme";

const listeners = new Set<() => void>();

const isTheme = (value: unknown): value is Theme => value === "light" || value === "dark";

// The attribute on <html> is the source of truth; the script in the layout sets it first.
const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme]);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  const device = window.matchMedia("(prefers-color-scheme: dark)");

  // Follow the device until the visitor makes a choice.
  function onDeviceChange() {
    try {
      if (isTheme(localStorage.getItem(THEME_KEY))) return;
    } catch {
      // Storage is blocked, so there is no saved choice.
    }
    applyTheme(device.matches ? "dark" : "light");
  }
  // Sync with other tabs.
  function onStorage({ key, newValue }: StorageEvent) {
    if (key === THEME_KEY && isTheme(newValue)) applyTheme(newValue);
  }

  listeners.add(listener);
  device.addEventListener("change", onDeviceChange);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    device.removeEventListener("change", onDeviceChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");

  function toggle() {
    const next = getTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage is blocked; the choice lasts until reload.
    }
  }

  // Both icons are rendered and CSS picks one, so the right icon shows before hydration.
  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      aria-label="Dark mode"
      aria-pressed={theme === "dark"}
      onClick={toggle}
    >
      <svg className="theme-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11z" fill="currentColor" />
      </svg>
      <svg className="theme-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="5" fill="currentColor" />
        <path
          d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
