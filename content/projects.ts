// Projects shown on the home page and (from stage 3) on /work.
// Case-study pages are switched on per project with `caseStudy: true` once they exist.

export type CategoryKey = "ux" | "full" | "web" | "ebook" | "documentary";

export const categories: Record<CategoryKey, string> = {
  ux: "UX/UI design",
  full: "Full stack",
  web: "Web design",
  ebook: "E-books",
  documentary: "Documentary · video",
};

export type Project = {
  slug: string;
  title: string;
  /** Short line under the title on /work cards. */
  tagline: string;
  summary: string;
  categories: CategoryKey[];
  type: string;
  stack?: string;
  year: string;
  image: { src: string; width: number; height: number; alt: string };
  imageBg?: string;
  /** CSS object-position for the /work card crop. */
  imagePosition?: string;
  /** "contain" shows the whole image (on imageBg) instead of cropping it. */
  imageFit?: "cover" | "contain";
  links: { live?: string; github?: string; extra?: { label: string; href: string }[] };
  caseStudy: boolean;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "nextverse",
    title: "nextVerse",
    tagline: "Every new word is the next verse",
    summary:
      "A vocabulary-learning web app, from a 40-person survey and a full rebrand to a SaaS with its own design system.",
    categories: ["ux", "full"],
    type: "UX research · UI · Brand · Full stack",
    stack: "React · Supabase · Cloudflare",
    year: "2025–2026",
    image: {
      src: "/work/nextverse-hero.webp",
      width: 3184,
      height: 1639,
      alt: "nextVerse landing page",
    },
    imageBg: "#1F3B34",
    imagePosition: "left top",
    links: {
      live: "https://nextverse.pl",
      github: "https://github.com/roksana-skiba/nextverse",
      extra: [{ label: "Lexis (old version)", href: "https://jawor.wzks.uj.edu.pl/~23_skiba/lexis" }],
    },
    caseStudy: true,
    featured: true,
  },
  {
    slug: "robotico",
    title: "Robotico",
    tagline: "From a sideways site to a full rebuild",
    summary:
      "I fixed a site that showed up sideways on phones. Then they offered me a collaboration: I rebranded the company, rebuilt the site from scratch and made the 3D graphics in Blender.",
    categories: ["ux", "full"],
    type: "Rebrand · Web development · 3D graphics",
    stack: "HTML · CSS · JS · PHP · Blender",
    year: "2024",
    image: {
      src: "/work/robotico.jpg",
      width: 1896,
      height: 982,
      alt: "Robotico website after the redesign",
    },
    imagePosition: "left center",
    // roboti.co.pl is suspended at its host (Dec 2026). Restore when it is back:
    // links: { live: "https://roboti.co.pl" },
    links: {},
    caseStudy: true,
    featured: true,
  },
  {
    slug: "julia-skiba",
    title: "Julia Skiba",
    tagline: "A composer’s portfolio, built to perform",
    summary:
      "A portfolio site for a composer, from visual concept and structure to launch. I've run and maintained it since 2021.",
    categories: ["web"],
    type: "Web design · WordPress · Site administration",
    year: "2021 — now",
    image: {
      src: "/work/julia-skiba.jpg",
      width: 1897,
      height: 982,
      alt: "Julia Skiba composer website",
    },
    imagePosition: "center top",
    links: { live: "https://www.juliaskiba-music.com" },
    caseStudy: true,
    featured: true,
  },
  {
    slug: "portfolio-2026",
    title: "Portfolio 2026",
    tagline: "Designing and building my own home online",
    summary: "Designing and building my own home online.",
    categories: ["web"],
    type: "Web design · Next.js",
    stack: "Next.js · TypeScript · Tailwind",
    year: "2026",
    image: {
      src: "/work/portfolio-cover.jpg",
      width: 1600,
      height: 1000,
      alt: "Portfolio cover: Roksana Skiba, PORTFOLIO, in white on black film grain",
    },
    imageBg: "#141414",
    links: { github: "https://github.com/roksana-skiba/portfolio" },
    caseStudy: false,
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/** Category keys in display order; categories with no projects yet show as "Soon". */
export const categoryOrder: CategoryKey[] = ["ux", "full", "web", "ebook", "documentary"];

export function isCategoryKey(value: string | null): value is CategoryKey {
  return value !== null && value in categories;
}
