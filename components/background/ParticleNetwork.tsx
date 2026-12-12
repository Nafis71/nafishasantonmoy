"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number };

export default function ParticleNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let W = 0;
    let H = 0;
    let raf = 0;
    let mx = -9999;
    let my = -9999;
    let pts: P[] = [];

    const root = document.documentElement;
    let rgb = "0,229,255";
    let boost = 1;

    const readTheme = () => {
      rgb =
        getComputedStyle(root).getPropertyValue("--rgb").trim() || rgb;
      boost = root.dataset.mode === "light" ? 1.8 : 1;
    };
    readTheme();
    const mo = new MutationObserver(readTheme);
    mo.observe(root, {
      attributes: true,
      attributeFilter: ["data-mode", "data-theme"],
    });

    const resize = () => {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      const count = Math.min(90, Math.floor((W * H) / 18000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      }));
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);

    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;

        const dm = Math.hypot(a.x - mx, a.y - my);
        if (dm < 140 && dm > 0) {
          a.x += ((a.x - mx) / dm) * 1.2;
          a.y += ((a.y - my) / dm) * 1.2;
        }

        ctx.fillStyle = `rgba(${rgb},.8)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.6, 0, 6.3);
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(${rgb},${0.22 * boost * (1 - d / 130)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (dm < 180 && dm > 0) {
          ctx.strokeStyle = `rgba(${rgb},${0.35 * boost * (1 - dm / 180)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };

    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(tick);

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
