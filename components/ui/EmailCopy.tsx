"use client";

import { useState } from "react";

export default function EmailCopy({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <span className="email-copy">
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" onClick={copy} aria-label="Copy email address">
        {copied ? "Copied" : "Copy"}
      </button>
    </span>
  );
}
