"use client";

import { usePathname } from "next/navigation";
import { site } from "@/content/site";

/** Large name at the bottom of the footer. Hidden on the home page, which ends with its own big contact headline. */
export function FooterWordmark() {
  const pathname = usePathname();
  if (pathname === "/") return <div className="h-10" />;
  return (
    <p
      aria-hidden
      className="mt-14 display text-[clamp(3.5rem,15.15vw,13.6rem)] leading-[0.81] tracking-[-0.01em] whitespace-nowrap"
    >
      {site.name}
    </p>
  );
}
