"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  a: number;
  tw: number;
  drift: number;
};

/** Drifting starfield. Theme-tinted sparks mixed with white stars. */
export default function ParticleNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let raf = 0;
    let mx = 0.5;
    let stars: Star[] = [];
    let rgb = "57, 255, 136";

    const readTheme = () => {
      rgb = getComputedStyle(root).getPropertyValue("--rgb").trim() || rgb;
    };
    readTheme();
    const mo = new MutationObserver(readTheme);
    mo.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = Math.floor(W * dpr);
      cv.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(220, Math.floor((W * H) / 12000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() < 0.08 ? 1.5 + Math.random() * 1.1 : 0.4 + Math.random() * 0.9,
        a: 0.25 + Math.random() * 0.75,
        tw: Math.random() * Math.PI * 2,
        drift: 0.15 + Math.random() * 0.55,
      }));
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX / W;
    };

    const draw = (t: number) => {
      const parX = reduce ? 0 : (mx - 0.5) * 14;
      ctx.clearRect(0, 0, W, H);

      for (const s of stars) {
        const y = ((s.y + (reduce ? 0 : t * 0.000008 * s.drift)) % 1) * H;
        const x = s.x * W + parX * s.drift;
        const tw = reduce ? 1 : 0.55 + 0.45 * Math.sin(t * 0.0015 + s.tw);
        const alpha = s.a * tw;
        ctx.fillStyle =
          s.r > 1.6 ? `rgba(${rgb}, ${alpha * 0.85})` : `rgba(236, 242, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) window.addEventListener("pointermove", onMove);

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} id="net" aria-hidden="true" />;
}
