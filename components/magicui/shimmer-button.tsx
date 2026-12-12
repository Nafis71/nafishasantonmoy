import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  className?: string;
  shimmerColor?: string;
};

/** Anchor button with a periodic light sweep across its surface. */
export function ShimmerButton({
  children,
  className,
  shimmerColor = "rgba(255, 255, 255, 0.55)",
  ...props
}: Props) {
  return (
    <a
      {...props}
      className={cn("shimmer-btn", className)}
      style={{ "--shimmer": shimmerColor } as CSSProperties}
    >
      <span className="shimmer-btn-sweep" aria-hidden="true" />
      <span className="shimmer-btn-label">{children}</span>
    </a>
  );
}
