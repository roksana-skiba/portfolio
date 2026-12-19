import Link from "next/link";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";
import { CopyEmail } from "./CopyEmail";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-site items-center justify-between px-gutter py-6">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
          <Logo className="h-8 w-9 text-paper" />
          <span className="text-[13px] font-medium tracking-wide uppercase">{site.name}</span>
        </Link>

        <nav aria-label="Main">
          <ul className="hidden gap-2 md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-full border border-paper/70 px-4 py-2 text-[13px] font-medium uppercase transition-colors hover:bg-paper hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden sm:block">
          <CopyEmail email={site.email} />
        </div>
        <Link
          href="/work"
          className="rounded-full border border-paper/70 px-4 py-2 text-[13px] font-medium uppercase md:hidden"
        >
          Work
        </Link>
      </div>
    </header>
  );
}
