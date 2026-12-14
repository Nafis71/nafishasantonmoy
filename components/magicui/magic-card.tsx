"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const idleTilt = { rx: 0, ry: 0, px: 0, py: 0 };

/**
 * Spotlight card. Tracks the pointer and paints a soft radial glow beneath
 * the content, Magic UI style, using the site's accent RGB token.
 * Optional hover tilt: card rotates toward the pointer, inner layer shifts.
 */
export function MagicCard({
  children,
  className,
  glow = "rgba(var(--rgb), 0.16)",
  borderGlow = true,
  tilt = false,
  tiltMax = 10,
}: {
  children: ReactNode;
  className?: string;
  glow?: string;
  borderGlow?: boolean;
  tilt?: boolean;
  tiltMax?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const [tiltState, setTiltState] = useState(idleTilt);

  const motionOk = () =>
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div
      ref={ref}
      className={cn(
        "magic-card",
        borderGlow && "magic-card-border",
        tilt && "magic-card-tilt",
        className,
      )}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setPos({ x, y });
        if (!tilt || !motionOk()) return;
        const nx = x / rect.width - 0.5;
        const ny = y / rect.height - 0.5;
        setTiltState({
          rx: -ny * tiltMax,
          ry: nx * tiltMax,
          px: nx * 12,
          py: ny * 12,
        });
      }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => {
        setActive(false);
        setTiltState(idleTilt);
      }}
      style={
        {
          "--mx": `${pos.x}px`,
          "--my": `${pos.y}px`,
          ...(tilt
            ? {
                transform: `perspective(900px) rotateX(${tiltState.rx}deg) rotateY(${tiltState.ry}deg) translateZ(${active ? 8 : 0}px)`,
              }
            : {}),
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
      {tilt ? (
        <div
          className="magic-card-layer"
          style={{
            transform: `translate3d(${tiltState.px}px, ${tiltState.py}px, 16px)`,
          }}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
