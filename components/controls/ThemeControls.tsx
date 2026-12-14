"use client";

import { useSyncExternalStore } from "react";

const THEMES = ["cyber", "matrix", "sunset"] as const;
type Theme = (typeof THEMES)[number];

function subscribe(callback: () => void) {
  const mo = new MutationObserver(callback);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => mo.disconnect();
}

function persistTheme(t: Theme) {
  const d = document.documentElement;
  d.dataset.theme = t;
  try {
    localStorage.setItem("theme", t);
  } catch {}
}

export default function ThemeControls() {
  const theme = useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.theme as Theme) ?? "matrix",
    () => "matrix" as Theme,
  );

  return (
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
  );
}
