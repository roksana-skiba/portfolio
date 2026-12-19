import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80dvh] flex-col items-center justify-center gap-8 px-gutter pt-28 text-center">
      <p className="label">Error 404</p>
      <h1 className="display text-[clamp(3rem,9vw,8rem)]">
        Nothing here<span className="text-accent">.</span>
      </h1>
      <Link
        href="/"
        className="rounded-full border border-paper/70 px-5 py-2.5 text-[13px] font-medium uppercase hover:bg-paper hover:text-ink"
      >
        Back home
      </Link>
    </section>
  );
}
