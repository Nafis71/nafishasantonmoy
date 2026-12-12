"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export default function TimelineProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.25"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);
  const smooth = useSpring(scaleY, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      ref={ref}
      className="tl-rail"
      style={{ scaleY: reduceMotion ? 1 : smooth }}
      aria-hidden="true"
    />
  );
}
