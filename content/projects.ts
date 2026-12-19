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
  summary: string;
  categories: CategoryKey[];
  type: string;
  stack?: string;
  year: string;
  image: { src: string; width: number; height: number; alt: string };
  imageBg?: string;
  links: { live?: string; github?: string };
  caseStudy: boolean;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "nextverse",
    title: "nextVerse",
    summary:
      "A vocabulary-learning web app, from a 40-person survey and a full rebrand to a SaaS with its own design system.",
    categories: ["ux", "full"],
    type: "UX research · UI · Brand · Full stack",
    stack: "React · Supabase · Cloudflare",
    year: "2025–2026",
    image: {
      src: "/work/nextverse.png",
      width: 954,
      height: 491,
      alt: "nextVerse landing page",
    },
    imageBg: "#1F3B34",
    // TODO(Roksana): confirm that the public nextVerse repo is "lexis".
    links: { live: "https://nextverse.pl", github: "https://github.com/roksana-skiba/lexis" },
    caseStudy: false,
    featured: true,
  },
  {
    slug: "robotico",
    title: "Robotico",
    summary:
      "Hired to fix a site that showed up sideways on phones. I audited it, then redesigned and rebuilt it from scratch.",
    categories: ["ux", "full"],
    type: "UX/UI redesign · Web development",
    stack: "HTML · CSS · JS · PHP · Blender",
    year: "2024",
    image: {
      src: "/work/robotico.png",
      width: 569,
      height: 295,
      alt: "Robotico website after the redesign",
    },
    links: { live: "https://roboti.co.pl" },
    caseStudy: false,
    featured: true,
  },
  {
    slug: "julia-skiba",
    title: "Julia Skiba",
    summary:
      "A portfolio site for a composer, from visual concept and structure to performance tuning and launch.",
    categories: ["web"],
    type: "Web design · WordPress",
    // TODO(Roksana): add the year and the live URL.
    year: "[YEAR]",
    image: {
      src: "/work/julia-skiba.png",
      width: 570,
      height: 295,
      alt: "Julia Skiba composer website",
    },
    links: {},
    caseStudy: false,
    featured: true,
  },
  {
    slug: "portfolio-2026",
    title: "Portfolio 2026",
    summary: "Designing and building my own home online.",
    categories: ["web"],
    type: "Web design · Next.js",
    stack: "Next.js · TypeScript · Tailwind",
    year: "2026",
    image: {
      src: "/work/portfolio-cover.png",
      width: 1600,
      height: 1000,
      alt: "Portfolio cover: PORTFOLIO, Roksana Skiba, UX/UI design and web development",
    },
    imageBg: "#F3F2EE",
    links: { github: "https://github.com/roksana-skiba/portfolio" },
    caseStudy: false,
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
