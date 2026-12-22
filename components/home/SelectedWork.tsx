import Image from "next/image";
import Link from "next/link";
import { featuredProjects, type Project } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

function ProjectMedia({ project }: { project: Project }) {
  const media = (
    <>
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        sizes="(min-width: 1024px) 62vw, 100vw"
        className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      />
      {project.slug === "robotico" ? (
        <div
          aria-hidden
          className="absolute bottom-5 left-5 hidden rounded-md border border-[#2e2e2c] bg-ink px-4 py-3.5 font-mono text-xs leading-relaxed text-[#c9c9c4] sm:block"
        >
          <span className="text-muted">{"/* before: styles.css:15 */"}</span>
          <br />
          <span className="text-accent">.force-landscape</span> {"{"}
          <br />
          &nbsp;&nbsp;transform: rotate(-90deg);
          <br />
          {"}"}
        </div>
      ) : null}
    </>
  );

  const className = "group relative block aspect-[954/491] overflow-hidden rounded-md bg-[#1a1a1a]";
  const style = project.imageBg ? { backgroundColor: project.imageBg } : undefined;

  if (project.caseStudy) {
    return (
      <Link href={`/work/${project.slug}`} className={className} style={style}>
        {media}
      </Link>
    );
  }
  if (project.links.live) {
    return (
      <a
        href={project.links.live}
        target="_blank"
        rel="noreferrer"
        className={className}
        style={style}
      >
        {media}
        <span className="sr-only">{project.title}, opens in a new tab</span>
      </a>
    );
  }
  return (
    <div className={className} style={style}>
      {media}
    </div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <article className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-8">
      <ProjectMedia project={project} />
      <div className="flex flex-col justify-between gap-6">
        <div>
          <div className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</div>
          <h3 className="mt-2 display text-[clamp(2.75rem,4.5vw,4rem)] leading-[0.94]">
            {project.title}
          </h3>
          <p className="mt-3.5 text-base leading-[1.55] text-[#c9c9c4]">{project.summary}</p>
        </div>
        <div className="border-t border-line pt-3.5 font-mono text-xs leading-loose text-muted">
          <div>type — {project.type}</div>
          {project.stack ? <div>stack — {project.stack}</div> : null}
          <div>year — {project.year}</div>
          <div className="mt-2.5 flex flex-wrap gap-[18px] text-[13px] text-paper">
            {project.caseStudy ? (
              <Link href={`/work/${project.slug}`} className="hover:text-accent">
                Case study →
              </Link>
            ) : null}
            {project.links.live ? (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent"
              >
                Live ↗
              </a>
            ) : null}
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent"
              >
                GitHub ↗
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section aria-labelledby="work-title" className="mx-auto max-w-site px-gutter pt-[110px] pb-10">
      <SectionHeading
        id="work-title"
        title="Selected work"
        index="(01) · 2023 — 2026"
        size="xl"
        rule
        className="mb-12"
      />
      <div className="flex flex-col gap-16 lg:gap-[88px]">
        {featuredProjects.map((project, i) => (
          <Reveal key={project.slug}>
            <ProjectRow project={project} index={i} />
          </Reveal>
        ))}
      </div>
      <div className="mt-16 flex justify-end">
        <Link
          href="/work"
          className="rounded-full border border-paper/70 px-5 py-2.5 text-[13px] font-medium uppercase transition-colors hover:bg-paper hover:text-ink"
        >
          All projects →
        </Link>
      </div>
    </section>
  );
}
