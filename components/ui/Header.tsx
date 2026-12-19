import Link from "next/link";
import { site } from "@/content/site";
import { NavPills } from "./NavPills";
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
          <NavPills />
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
