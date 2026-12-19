import Image from "next/image";
import Link from "next/link";
import { categories, type Project } from "@/content/projects";

/** Where a card leads: the case study when it exists, otherwise the live site or the repo. */
function cardHref(project: Project): { href: string; external: boolean } | null {
  if (project.caseStudy) return { href: `/work/${project.slug}`, external: false };
  const outside = project.links.live ?? project.links.github;
  return outside ? { href: outside, external: true } : null;
}

export function ProjectCard({ project }: { project: Project }) {
  const target = cardHref(project);
  const labels = project.categories.map((key) => categories[key]).join(" · ");

  const body = (
    <>
      <div
        className="relative aspect-[954/491] overflow-hidden rounded-[4px] bg-[#1a1a1a]"
        style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
          className={`${project.imageFit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.03]`}
          style={{ objectPosition: project.imagePosition ?? "center" }}
        />
      </div>
      <div className="mt-3.5 flex items-start justify-between gap-5">
        <div>
          <h2 className="text-lg leading-snug font-medium text-paper">
            {project.title}
            {target?.external ? (
              <span aria-hidden className="ml-1.5 text-muted">
                ↗
              </span>
            ) : null}
          </h2>
          <p className="text-[17px] leading-snug text-muted">{project.tagline}</p>
        </div>
        <p className="shrink-0 text-right font-mono text-xs leading-relaxed text-muted">
          {labels}
          <br />
          {project.year}
        </p>
      </div>
    </>
  );

  if (!target) return <article className="group">{body}</article>;

  return (
    <article className="group">
      {target.external ? (
        <a href={target.href} target="_blank" rel="noreferrer" className="block">
          {body}
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <Link href={target.href} className="block">
          {body}
        </Link>
      )}
    </article>
  );
}
