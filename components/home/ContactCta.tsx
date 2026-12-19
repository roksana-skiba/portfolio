import { site } from "@/content/site";
import { LogoOutline } from "@/components/ui/Logo";

export function ContactCta() {
  const links = [
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "GitHub", href: site.links.github },
    { label: "Download CV", href: site.links.cv },
  ].filter((l) => l.href);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-line"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[url(/textures/topo.svg)] bg-cover bg-center opacity-[0.08]"
      />
      <div className="relative mx-auto max-w-site px-gutter pt-[120px]">
        <LogoOutline className="pointer-events-none absolute top-[170px] right-gutter hidden h-[384px] w-[430px] text-accent xl:block" />
        <p className="mb-6 label">(06) Contact</p>
        <h2
          id="contact-title"
          className="relative display text-[clamp(3.75rem,13.9vw,12.5rem)] leading-[0.9]"
        >
          Let’s build
          <br />
          <span className="text-accent">something TOGETHER</span>
        </h2>
        <div className="relative mt-16 flex flex-col gap-8 pb-14 md:flex-row md:items-end md:justify-between">
          <a
            href={`mailto:${site.email}`}
            className="self-start border-b-2 border-accent pb-1.5 text-[clamp(1.25rem,2.8vw,2.5rem)] tracking-[-0.02em] break-all hover:text-accent"
          >
            {site.email}
          </a>
          <ul className="flex gap-7 font-mono text-[13px]">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
