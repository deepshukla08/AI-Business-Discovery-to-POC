"use client";

import { useSyncExternalStore } from "react";

type Theme = "dark" | "light";

/** Runs before paint so the page never flashes the wrong theme. Dark is the default. */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

/** The theme lives on <html data-theme>; watch that attribute instead of copying it into state. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const readTheme = (): Theme => (document.documentElement.dataset.theme as Theme) ?? "dark";

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as Theme);

  function flip() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  }

  return (
    <button
      onClick={flip}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-label="Toggle theme"
      className="rounded-lg border border-line px-2 py-1 text-xs text-muted transition hover:border-accent hover:text-accent"
    >
      {theme === "dark" ? "☾" : "☀"}
    </button>
  );
}
