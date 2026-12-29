"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
type Theme = "light" | "dark" | "system";
const themeKey = "lumo.theme.v1";
const sessionMessage =
  "Theme applies for this session; storage is unavailable.";
function sessionTheme(): Theme | null {
  const value = document.documentElement.dataset.sessionTheme;
  return value === "light" || value === "dark" || value === "system"
    ? value
    : null;
}
function applyTheme(theme: Theme) {
  const dark =
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}
function createThemeStore() {
  let value: Theme = "light";
  const listeners = new Set<() => void>();
  let status = "Opening theme preference…";
  const initial: { value: Theme; status: string } = { value, status };
  let snapshot = initial;
  const publish = () => {
    snapshot = { value, status };
    listeners.forEach((listener) => listener());
  };
  function hydrate() {
    try {
      const temporary = sessionTheme();
      const stored = temporary ?? localStorage.getItem(themeKey);
      value = stored === "dark" || stored === "system" ? stored : "light";
      status = temporary ? sessionMessage : "Saved on this device.";
    } catch {
      value =
        document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      status = sessionMessage;
    }
    applyTheme(value);
    publish();
  }
  function changed() {
    if (value === "system") applyTheme(value);
  }
  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    hydrate,
    subscribe(listener: () => void) {
      listeners.add(listener);
      const media = matchMedia("(prefers-color-scheme: dark)");
      media.addEventListener("change", changed);
      window.addEventListener("storage", hydrate);
      return () => {
        listeners.delete(listener);
        media.removeEventListener("change", changed);
        window.removeEventListener("storage", hydrate);
      };
    },
    set(theme: Theme) {
      value = theme;
      applyTheme(theme);
      try {
        localStorage.setItem(themeKey, theme);
        delete document.documentElement.dataset.sessionTheme;
        status = "Saved on this device.";
      } catch {
        document.documentElement.dataset.sessionTheme = theme;
        status = sessionMessage;
      }
      publish();
    },
  };
}
export function ThemePreference() {
  const [store] = useState(createThemeStore);
  const { value: theme, status } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  useEffect(() => store.hydrate(), [store]);
  return (
    <>
      <label htmlFor="theme-preference">Theme</label>
      <select
        id="theme-preference"
        value={theme}
        onChange={(e) => store.set(e.target.value as Theme)}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">Use device theme</option>
      </select>
      <p className="ref-caption" role="status">
        {status}
      </p>
    </>
  );
}
export function ThemeObserver() {
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    function update() {
      try {
        const t = sessionTheme() ?? localStorage.getItem(themeKey);
        applyTheme(t === "dark" || t === "system" ? t : "light");
      } catch {
        /* Preserve the bootstrap theme when storage is blocked. */
      }
    }
    media.addEventListener("change", update);
    window.addEventListener("storage", update);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return null;
}
