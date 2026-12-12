"use client";

import { useEffect, useRef } from "react";

export default function TimelineProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = ref.current;
    const host = rail?.parentElement;
    if (!rail || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rail.style.transform = "scaleY(1)";
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = host.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height + vh * 0.5;
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / total));
      rail.style.transform = `scaleY(${0.05 + p * 0.95})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="tl-rail" aria-hidden="true" />;
}
