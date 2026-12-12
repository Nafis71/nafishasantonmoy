"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const LINES = [
  "> flutter build ipa --release",
  "> shipping pixel-perfect UI",
  "> crash-free since day one",
];

export default function TypedLines() {
  const reduced = usePrefersReducedMotion();
  const [lineIndex, setLineIndex] = useState(0);
  const [chars, setChars] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const line = LINES[lineIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && chars < line.length) {
      timeout = setTimeout(() => setChars((c) => c + 1), 60);
    } else if (!deleting) {
      timeout = setTimeout(() => setDeleting(true), 1400);
    } else if (chars > 0) {
      timeout = setTimeout(() => setChars((c) => c - 1), 28);
    } else {
      timeout = setTimeout(() => {
        setDeleting(false);
        setLineIndex((i) => (i + 1) % LINES.length);
      }, 300);
    }

    return () => clearTimeout(timeout);
  }, [chars, deleting, lineIndex, reduced]);

  const text = reduced ? LINES[0] : LINES[lineIndex].slice(0, chars);

  return (
    <div className="typed mono" aria-live="off">
      {text}
      {!reduced && (
        <span className="typed-cursor" aria-hidden="true">
          ▍
        </span>
      )}
    </div>
  );
}
