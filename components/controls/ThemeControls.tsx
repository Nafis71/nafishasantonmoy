"use client";

import { useSyncExternalStore } from "react";

const THEMES = ["cyber", "matrix", "sunset"] as const;
type Theme = (typeof THEMES)[number];
type Mode = "light" | "dark";

function subscribe(callback: () => void) {
  const mo = new MutationObserver(callback);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-mode", "data-theme"],
  });
  return () => mo.disconnect();
}

function persistMode(m: Mode) {
  const d = document.documentElement;
  d.dataset.mode = m;
  try {
    localStorage.setItem("mode", m);
  } catch {}
}

function persistTheme(t: Theme) {
  const d = document.documentElement;
  d.dataset.theme = t;
  try {
    localStorage.setItem("theme", t);
  } catch {}
}

export default function ThemeControls() {
  const mode = useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.mode as Mode) ?? "light",
    () => "light" as Mode,
  );
  const theme = useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.theme as Theme) ?? "cyber",
    () => "cyber" as Theme,
  );

  return (
    <>
      <button
        className="mode"
        aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
        onClick={() => persistMode(mode === "light" ? "dark" : "light")}
      >
        {mode === "light" ? "☾" : "☀"}
      </button>
      <div className="themes" role="radiogroup" aria-label="Accent theme">
        {THEMES.map((t) => (
          <button
            key={t}
            role="radio"
            aria-checked={theme === t}
            aria-label={`${t} theme`}
            className={`sw ${theme === t ? "on" : ""}`}
            data-t={t}
            onClick={() => persistTheme(t)}
          />
        ))}
      </div>
    </>
  );
}
