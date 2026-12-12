"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

export default function CountUp({
  to,
  suffix = "",
}: {
  to: number;
  suffix?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [n, setN] = useState(to);
  const decimals = String(to).split(".")[1]?.length ?? 0;

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let current = 0;
    const step = to / 40;
    const iv = setInterval(() => {
      current = Math.min(to, current + step);
      setN(current);
      if (current >= to) clearInterval(iv);
    }, 30);
    return () => clearInterval(iv);
  }, [inView, to]);

  return (
    <div ref={ref} className="num grad">
      {n.toFixed(decimals)}
      {suffix}
    </div>
  );
}
