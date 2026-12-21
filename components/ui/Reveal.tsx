"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

type RevealState = "idle" | "out" | "in";

/**
 * Fades and lifts its content in once, when it scrolls into view.
 *
 * The server renders the content visible ("idle"). Only once this script has
 * run, and only for content still below the fold, is it hidden ("out") and then
 * revealed on scroll. If JavaScript fails or is missing (old Safari, in-app
 * browsers), the content simply stays visible.
 * With "reduce motion" the CSS in globals.css keeps the content visible and still.
 */
export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    // Already on screen when the page loads: leave it visible, no animation.
    if (el.getBoundingClientRect().top < window.innerHeight - 80) return;

    setState("out");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={state}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
