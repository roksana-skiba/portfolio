import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-4 px-gutter py-8 label">
        <span>
          © {site.copyrightYear} {site.name}
        </span>
        <span>Designed in Figma · Built with Next.js</span>
        <a href="#top" className="hover:text-paper">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
