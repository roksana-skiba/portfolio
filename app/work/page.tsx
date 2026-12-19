import type { Metadata } from "next";
import { Suspense } from "react";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { WorkBrowser, WorkBrowserFallback } from "@/components/work/WorkBrowser";

export const metadata: Metadata = {
  title: "Work",
  description: `Selected projects by ${site.name}: UX/UI design, full-stack web apps and websites.`,
};

export default function WorkPage() {
  return (
    <>
      <section className="px-gutter pt-[clamp(8rem,12vw,10.6rem)] pb-[72px] text-center">
        <p className="mb-5 label">(01) Work · {projects.length} projects</p>
        <h1 className="mx-auto max-w-[860px] anim-up text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.2] tracking-[-0.025em]">
          Research, interfaces and code for products{" "}
          <span className="text-muted sm:block">that need to be clear, fast and found.</span>
        </h1>
      </section>

      <section aria-label="Projects" className="mx-auto max-w-site px-gutter pb-[120px]">
        <Suspense fallback={<WorkBrowserFallback />}>
          <WorkBrowser />
        </Suspense>
      </section>

      <section aria-labelledby="work-contact" className="mx-auto max-w-site px-gutter pb-[120px]">
        <div className="border-t border-line pt-[22px] md:w-1/2">
          <h2 id="work-contact" className="mb-[18px] text-sm font-medium">
            Contact
          </h2>
          <p className="text-[clamp(2rem,3vw,2.75rem)] leading-[1.12] tracking-[-0.025em]">
            Let’s build something
            <br />
            clear together
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-1 inline-block text-[clamp(2rem,3vw,2.75rem)] leading-[1.12] tracking-[-0.025em] text-muted hover:text-paper"
          >
            Get in touch <span className="text-accent">→</span>
          </a>
        </div>
      </section>
    </>
  );
}
