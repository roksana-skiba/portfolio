import Link from "next/link";
import { site } from "@/content/site";

const linkClass = "hover:text-accent";

export function Footer() {
  const social = [
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "GitHub", href: site.links.github },
  ].filter((l) => l.href);

  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="mx-auto max-w-site px-gutter pt-9">
        <div className="grid grid-cols-2 gap-6 text-sm leading-[1.8] md:grid-cols-4">
          <p className="text-muted">
            © {site.copyrightYear} {site.name}
          </p>
          <div>
            <h2 className="text-muted">Social</h2>
            <ul>
              {social.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-muted">Contact</h2>
            <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
              {site.email}
            </a>
            <p>{site.location}</p>
          </div>
          <div>
            <h2 className="text-muted">Site map</h2>
            <ul>
              <li>
                <Link href="/" className={linkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className={linkClass}>
                  Work
                </Link>
              </li>
              <li>
                <Link href="/#about" className={linkClass}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/#contact" className={linkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p
          aria-hidden
          className="mt-14 display text-[clamp(3.5rem,15.15vw,13.6rem)] leading-[0.81] tracking-[-0.01em] whitespace-nowrap"
        >
          {site.name}
        </p>
      </div>
    </footer>
  );
}
