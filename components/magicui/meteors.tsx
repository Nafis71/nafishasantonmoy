import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

/** Deterministic pseudo-random so server and client markup match. */
function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Angled meteor streaks for immersive section backgrounds. */
export function Meteors({
  number = 14,
  className,
}: {
  number?: number;
  className?: string;
}) {
  const meteors: CSSProperties[] = Array.from({ length: number }, (_, i) => ({
    top: `${-5 - rand(i + 1) * 10}%`,
    left: `${Math.floor(rand(i + 11) * 120) - 10}%`,
    animationDelay: `${rand(i + 21) * 6}s`,
    animationDuration: `${3 + rand(i + 31) * 7}s`,
  }));

  return (
    <div className={cn("meteors", className)} aria-hidden="true">
      {meteors.map((style, i) => (
        <span key={i} className="meteor" style={style}>
          <span className="meteor-tail" />
        </span>
      ))}
    </div>
  );
}
