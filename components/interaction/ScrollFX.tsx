"use client";

import { useEffect } from "react";

type Item = {
  el: HTMLElement;
  base: number;
  height: number;
  speed: number;
};

/**
 * Lightweight scroll-linked parallax. Elements opt in with data-parallax="<speed>"
 * (positive = slower than scroll, negative = faster). Transform-only, rAF throttled.
 */
export default function ScrollFX() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]"),
    );
    if (!els.length) return;

    let items: Item[] = [];
    let raf = 0;
    let vh = window.innerHeight;

    const measure = () => {
      vh = window.innerHeight;
      items = els
        .filter((el) => el.offsetParent !== null)
        .map((el) => {
          const prev = el.style.transform;
          el.style.transform = "";
          const r = el.getBoundingClientRect();
          el.style.transform = prev;
          return {
            el,
            base: r.top + window.scrollY,
            height: r.height,
            speed: parseFloat(el.dataset.parallax || "0.08"),
          };
        });
    };

    const update = () => {
      raf = 0;
      const center = window.scrollY + vh / 2;
      for (const it of items) {
        const delta = center - (it.base + it.height / 2);
        const t = Math.max(-80, Math.min(80, delta * it.speed));
        it.el.style.transform = `translate3d(0, ${t.toFixed(2)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => {
      measure();
      update();
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
      els.forEach((el) => {
        el.style.transform = "";
      });
    };
  }, []);

  return null;
}
