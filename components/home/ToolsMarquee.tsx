import Image from "next/image";
import { tools } from "@/content/site";

const icon: Record<string, string> = {
  Figma: "figma",
  Blender: "blender",
  "Final Cut Pro": "finalcutpro",
  "After Effects": "aftereffects",
  React: "react",
  "Next.js": "nextdotjs",
  JavaScript: "javascript",
  HTML5: "html5",
  CSS: "css",
  Vite: "vite",
  "Claude Code": "claude",
  GitHub: "github",
  PHP: "php",
  Supabase: "supabase",
  PostgreSQL: "postgresql",
  MySQL: "mysql",
  Cloudflare: "cloudflare",
  WordPress: "wordpress",
  WooCommerce: "woocommerce",
  Git: "git",
  "Google Analytics": "googleanalytics",
  "Search Console": "googlesearchconsole",
};

function Row({ items, reverse }: { items: readonly string[]; reverse?: boolean }) {
  // The list is doubled so the loop is seamless; the track moves by exactly half its width.
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden marquee-fade">
      <div className={`flex w-max ${reverse ? "anim-tick-reverse" : "anim-tick"}`}>
        {loop.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="flex items-center gap-3.5 border-r border-[#1e1e1d] px-8 py-6 md:px-11 md:py-[30px]"
          >
            <Image
              src={`/icons/${icon[name]}.svg`}
              alt=""
              width={28}
              height={28}
              className="size-6 opacity-90 md:size-7"
              unoptimized
            />
            <span className="text-lg leading-none tracking-[0.01em] whitespace-nowrap md:text-xl">
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ToolsMarquee() {
  const all = [...tools.rowA, ...tools.rowB].join(", ");
  return (
    <section aria-label={`Tools I work with: ${all}`} className="pt-6 pb-[30px]">
      <div className="flex justify-between px-gutter pb-[22px] label">
        <span>Tools I work with</span>
        <span>Design · Build · Ship</span>
      </div>
      <div aria-hidden className="border-y border-line">
        <Row items={tools.rowA} />
        <div className="border-t border-line">
          <Row items={tools.rowB} reverse />
        </div>
      </div>
    </section>
  );
}
