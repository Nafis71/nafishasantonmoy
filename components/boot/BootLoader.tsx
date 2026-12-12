"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const MSGS = [
  "initializing flutter engine",
  "loading dart runtime",
  "compiling widgets",
  "connecting firebase",
  "optimizing 60fps render",
  "launching interface",
];

export default function BootLoader() {
  const [mounted, setMounted] = useState(true);
  const [out, setOut] = useState(false);
  const [pct, setPct] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const ivRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    if (ivRef.current) clearInterval(ivRef.current);
    setPct(100);
    setTimeout(() => setOut(true), 250);
    setTimeout(() => {
      document.documentElement.dataset.ready = "true";
      try {
        sessionStorage.setItem("booted", "1");
      } catch {}
    }, 750);
    setTimeout(() => setMounted(false), 1500);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (root.dataset.ready === "true" || reduce) {
      root.dataset.ready = "true";
      setMounted(false);
      return;
    }

    let p = 0;
    let shown = 0;
    ivRef.current = setInterval(() => {
      p = Math.min(100, p + Math.random() * 6 + 2);
      setPct(Math.floor(p));
      while (shown < MSGS.length && p >= (shown + 1) * (100 / (MSGS.length + 0.4))) {
        const m = MSGS[shown++];
        setLogs((l) => [...l, m]);
      }
      if (p >= 100) finish();
    }, 85);

    const onKey = (e: KeyboardEvent) =>
      (e.key === "Enter" || e.key === "Escape") && finish();
    window.addEventListener("keydown", onKey);

    return () => {
      if (ivRef.current) clearInterval(ivRef.current);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish]);

  if (!mounted) return null;

  return (
    <div
      id="boot"
      className={out ? "out" : ""}
      onClick={finish}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="core">
        <i />
        <i />
        <i />
        <b className="mono grad glitch" data-t="NHT">
          NHT
        </b>
      </div>
      <div className="meta mono">
        <div className="boot-cmd">&gt; boot --portfolio --mode=immersive</div>
        <div className="pcrow">
          <span>BOOTING PORTFOLIO.EXE</span>
          <strong>{pct}</strong>
        </div>
        <div className="track2">
          <div id="bbar" style={{ width: `${pct}%` }} />
        </div>
        <div id="blog">
          {logs.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
      </div>
      <div className="boot-flash" aria-hidden="true" />
      <div className="skip mono">CLICK TO SKIP</div>
    </div>
  );
}
