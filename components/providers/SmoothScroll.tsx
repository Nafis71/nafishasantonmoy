"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

/**
 * Site-wide Lenis smooth scroll. Native scrolling stays the source of truth,
 * so motion's useScroll, IntersectionObservers and anchor links keep working.
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        lerp: reduceMotion ? 1 : 0.09,
        wheelMultiplier: 1.05,
        touchMultiplier: 1.5,
        smoothWheel: !reduceMotion,
        anchors: { offset: -72 },
      }}
    >
      {children}
    </ReactLenis>
  );
}
