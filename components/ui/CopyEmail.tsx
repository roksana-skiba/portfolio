"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyEmailProps = {
  email: string;
  className?: string;
};

/** Email pill: click copies the address; falls back to mailto if the clipboard is blocked. */
export function CopyEmail({ email, className = "" }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-white ${className}`}
    >
      <span>{email}</span>
      {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}
