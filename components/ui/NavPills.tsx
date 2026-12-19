"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";

const pill =
  "block rounded-full border border-paper/70 px-4 py-2 text-[13px] font-medium uppercase transition-colors";

/** Header pills; the one for the current page is filled. */
export function NavPills() {
  const pathname = usePathname();
  return (
    <ul className="hidden gap-2 md:flex">
      {nav.map((item) => {
        const current = item.href === pathname;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={`${pill} ${current ? "border-paper bg-paper text-ink" : "hover:bg-paper hover:text-ink"}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
