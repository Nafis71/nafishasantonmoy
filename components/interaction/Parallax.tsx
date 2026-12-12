"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

type ParallaxProps = {
  children: ReactNode;
  /** Positive = slower than scroll, negative = faster. */
  speed?: number;
  className?: string;
  ariaHidden?: boolean;
};

/**
 * Scroll-linked parallax built on motion's useScroll/useTransform.
 * The element drifts as it travels through the viewport.
 */
export default function Parallax({
  children,
  speed = 0.08,
  className,
  ariaHidden,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const amplitude = Math.max(-80, Math.min(80, speed * 800));
  const y = useTransform(scrollYProgress, [0, 1], [-amplitude, amplitude]);
  const smoothY = useSpring(y, { stiffness: 140, damping: 30, mass: 0.4 });

  return (
    <motion.div
      ref={ref}
      className={className}
      aria-hidden={ariaHidden}
      style={{ y: reduceMotion ? 0 : smoothY }}
    >
      {children}
    </motion.div>
  );
}
