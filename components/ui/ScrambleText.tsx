"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

const CHARS = "01<>/\\{}#$%&";

export default function ScrambleText({
  text,
  as: Tag = "h2",
}: {
  text: string;
  as?: React.ElementType;
}) {
  const { ref, inView } = useInView<HTMLElement>(0.4);
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const iv = setInterval(() => {
      frame += 0.7;
      setOut(
        text
          .split("")
          .map((c, i) =>
            c === " " || i < frame
              ? c
              : CHARS[Math.floor(Math.random() * CHARS.length)],
          )
          .join(""),
      );
      if (frame > text.length) {
        setOut(text);
        clearInterval(iv);
      }
    }, 35);
    return () => clearInterval(iv);
  }, [inView, text]);

  return (
    <Tag ref={ref as never} aria-label={text}>
      {out}
    </Tag>
  );
}
