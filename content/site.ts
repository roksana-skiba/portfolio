// Site-wide content. Everything here comes from Roksana's CV and the approved mockup.
// Edit text here, not inside components.

export const site = {
  name: "Roksana Skiba",
  role: "UX/UI Designer & Web Developer",
  location: "Cracow, Poland",
  copyrightYear: 2026,
  email: "roksana.skiba777@gmail.com",
  // Placeholder until the domain is bought; used for canonical URLs and the sitemap.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Roksana Skiba designs and codes websites and web apps, from the first Figma frame to performance, indexing and traffic after launch.",
  links: {
    linkedin: "https://www.linkedin.com/in/roksana-skiba-093666334",
    // CV download is off on purpose: the CV contains a phone number. Empty = button hidden.
    github: "https://github.com/roksana-skiba",
    cv: "",
  },
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
] as const;

export const tools = {
  rowA: [
    "Figma",
    "Blender",
    "Final Cut Pro",
    "After Effects",
    "React",
    "Next.js",
    "JavaScript",
    "HTML5",
    "CSS",
    "Vite",
    "Claude Code",
    "GitHub",
  ],
  rowB: [
    "PHP",
    "Supabase",
    "PostgreSQL",
    "MySQL",
    "Cloudflare",
    "WordPress",
    "WooCommerce",
    "Git",
    "Google Analytics",
    "Search Console",
  ],
} as const;

export const about = {
  lead: "I used to teach English. Now I design interfaces. The job is the same: make complex things clear.",
  overview:
    "I design and code websites and web apps, from the first Figma frame to what happens after launch: performance, indexing and traffic. Teaching English to learners aged 6 to 45 became nextVerse, the app I researched, designed and built for my thesis.",
  facts: [
    { label: "Based in", value: "Cracow, Poland" },
    { label: "Languages", value: "Polish, English C2" },
    { label: "Education", value: "BA, Jagiellonian University" },
    { label: "Now", value: "RSS Media" },
  ],
  whatIDo: [
    "User research",
    "UX/UI design",
    "Design systems",
    "Frontend: React",
    "Backend: PHP, Supabase",
  ],
  learningNext: ["Documentary editing", "Final Cut Pro", "After Effects"],
} as const;

export const workProcess = [
  { step: "Research", note: "Survey n=40, 6 competitors" },
  { step: "Strategy", note: "Finding → product decision" },
  { step: "Flows", note: "5 user flows before screens" },
  { step: "UI", note: "Tokens, components, WCAG" },
  { step: "Code", note: "React, Supabase, Cloudflare" },
  { step: "Ship", note: "PageSpeed 48 → 99" },
] as const;

export const experience = [
  {
    years: "2025 — now",
    role: "Online Marketing Specialist",
    place: "RSS Media · remote",
    result: {
      highlight: "+149%",
      text: "Google traffic after a PrestaShop → WooCommerce migration",
    },
  },
  {
    years: "2025",
    role: "Digital Marketing + SEO Intern",
    place: "RSS Media · Kraków",
    result: { text: "Offered a permanent role after 3 months" },
  },
  {
    years: "2024",
    role: "Webmaster",
    place: "Robotico · Gdańsk Tech startup",
    result: { text: "Rebranded and rebuilt roboti.co.pl from scratch, with 3D graphics" },
  },
  {
    years: "2023 — 2025",
    role: "English Teacher",
    place: "Tutore · Easy2Learn",
    result: { text: "Taught learners aged 6–45; the idea behind nextVerse" },
  },
  {
    years: "2021 — now",
    role: "Web Designer + Site Administrator",
    place: "Julia Skiba Music · composer's website",
    result: { text: "Designed and launched the site; I run and maintain it" },
  },
  {
    years: "2023 — 2026",
    role: "BA, Electronic Information Processing",
    place: "Jagiellonian University",
    result: { text: "Thesis: a vocabulary-learning web app" },
  },
] as const;

export const skills = [
  { group: "Design", items: ["Figma", "Design systems", "UX research", "Blender 3D", "Canva"] },
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Vite"] },
  { group: "Backend + data", items: ["PHP", "REST APIs", "MySQL", "Supabase", "PostgreSQL"] },
  { group: "CMS", items: ["WordPress", "WooCommerce", "PrestaShop", "Elementor"] },
  {
    group: "Performance + SEO",
    items: ["Core Web Vitals", "Technical SEO", "Site migrations", "Search Console", "GA4 · GTM"],
  },
  {
    group: "Workflow + AI",
    items: ["Git · GitHub", "Cloudflare", "Claude Code", "ChatGPT", "Gemini"],
  },
  {
    group: "Video · learning",
    items: ["Final Cut Pro", "After Effects", "Documentary editing"],
  },
] as const;
