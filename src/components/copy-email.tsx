"use client";

import { useEffect, useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  function onClick() {
    const clip = navigator.clipboard;
    if (!clip) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1500);
    clip.writeText(email).catch(() => {
      setCopied(false);
      if (timer.current) window.clearTimeout(timer.current);
    });
  }

  return (
    <button type="button" className={`btn-ghost copy-email${copied ? " is-copied" : ""}`} onClick={onClick} aria-live="polite">
      <span className="copy-email-swap">
        <span className={copied ? "is-hidden" : "is-shown"} aria-hidden={copied}>
          Copy email
        </span>
        <span className={copied ? "is-shown" : "is-hidden"} aria-hidden={!copied}>
          Copied
        </span>
      </span>
    </button>
  );
}
