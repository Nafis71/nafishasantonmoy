"use client";

import { useEffect, useState } from "react";
import { useTilt } from "@/hooks/useTilt";

export default function GlassTile({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useTilt<HTMLDivElement>(12);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  return (
    <div
      ref={ref}
      className={`tile hud rv ${inView ? "in" : ""} ${className}`}
    >
      <span className="tile-sheen" aria-hidden="true" />
      {children}
    </div>
  );
}
