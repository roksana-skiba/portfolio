import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { categories, projects } from "@/content/projects";
import { BlockView } from "@/components/case-study/Blocks";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const study = getCaseStudy(slug);
  if (!project || !study) return {};
  return {
    title: project.title,
    description: study.intro,
    openGraph: { images: [{ url: project.image.src }] },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const study = getCaseStudy(slug);
  if (!project || !study) notFound();

  const withStudies = projects.filter((p) => getCaseStudy(p.slug));
  const next =
    withStudies[(withStudies.findIndex((p) => p.slug === slug) + 1) % withStudies.length];
  const links = [
    project.links.live ? { label: "Live site", href: project.links.live } : null,
    project.links.github ? { label: "GitHub", href: project.links.github } : null,
    ...(project.links.extra ?? []),
  ].filter((l): l is { label: string; href: string } => l !== null);

  return (
    <article>
      <header className="mx-auto max-w-site px-gutter pt-[clamp(8rem,12vw,10rem)]">
        <Link href="/work" className="label hover:text-paper">
          ← All work
        </Link>
        <p className="mt-10 label">
          {study.eyebrow} · {project.categories.map((k) => categories[k]).join(" · ")}
        </p>
        <h1 className="mt-4 anim-up display text-[clamp(3.5rem,11vw,10rem)] leading-[0.88]">
          {project.title}
          <span className="text-accent">.</span>
        </h1>
        <div className="mt-10 grid gap-10 border-t border-line pt-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <p className="text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.4] tracking-[-0.01em]">
            {study.intro}
          </p>
          <div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-[15px]">
              {study.meta.map((m) => (
                <div key={m.label}>
                  <dt className="label">{m.label}</dt>
                  <dd className="mt-1 leading-snug">{m.value}</dd>
                </div>
              ))}
            </dl>
            {links.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-paper/70 px-4 py-2 text-[13px] font-medium uppercase transition-colors hover:bg-paper hover:text-ink"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
        {study.status ? (
          <p className="mt-8 rounded-md border border-line px-4 py-3 text-[15px] leading-snug text-muted">
            <span className="mr-2 inline-block size-2 rounded-full bg-accent align-middle" />
            {study.status}
          </p>
        ) : null}
      </header>

      <div className="mx-auto mt-12 max-w-site px-gutter">
        <div
          className="relative aspect-[954/491] overflow-hidden rounded-md"
          style={{ backgroundColor: project.imageBg ?? "#1a1a1a" }}
        >
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1440px) 1360px, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
            style={{ objectPosition: project.imagePosition ?? "center" }}
          />
        </div>
      </div>

      <div className="mx-auto max-w-site px-gutter pt-24 pb-10">
        {study.sections.map((section, i) => (
          <Reveal key={section.id}>
            <section
              aria-labelledby={`s-${section.id}`}
              className="grid gap-6 border-t border-line pt-6 pb-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12"
            >
              <div>
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h2
                  id={`s-${section.id}`}
                  className="mt-2 display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[0.95] lg:sticky lg:top-24"
                >
                  {section.title}
                </h2>
              </div>
              <div className="min-w-0 space-y-10">
                {section.blocks.map((block, j) => (
                  <BlockView key={`${section.id}-${j}`} block={block} />
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      {next && next.slug !== slug ? (
        <nav aria-label="Next case study" className="border-t border-line">
          <Link
            href={`/work/${next.slug}`}
            className="group mx-auto block max-w-site px-gutter py-16"
          >
            <span className="label">Next case study</span>
            <span className="mt-3 flex items-baseline gap-4 display text-[clamp(3rem,8vw,7rem)] leading-none transition-colors group-hover:text-accent">
              {next.title} <span aria-hidden>→</span>
            </span>
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
