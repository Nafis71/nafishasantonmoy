"use client";

import { useTilt } from "@/hooks/useTilt";

export default function GlassTile({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useTilt<HTMLDivElement>(12);

  return (
    <div ref={ref} className={`tile hud ${className}`}>
      <span className="tile-sheen" aria-hidden="true" />
      {children}
    </div>
  );
}
