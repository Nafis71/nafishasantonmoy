"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Spotlight card. Tracks the pointer and paints a soft radial glow beneath
 * the content, Magic UI style, using the site's accent RGB token.
 */
export function MagicCard({
  children,
  className,
  glow = "rgba(var(--rgb), 0.16)",
  borderGlow = true,
}: {
  children: ReactNode;
  className?: string;
  glow?: string;
  borderGlow?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  return (
    <div
      ref={ref}
      className={cn("magic-card", borderGlow && "magic-card-border", className)}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      style={
        {
          "--mx": `${pos.x}px`,
          "--my": `${pos.y}px`,
        } as CSSProperties
      }
    >
      <span
        aria-hidden="true"
        className={cn("magic-card-glow", active && "is-active")}
        style={{
          background: `radial-gradient(320px circle at var(--mx) var(--my), ${glow}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
