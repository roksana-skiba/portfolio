// Case-study pages (/work/[slug]).
// Every fact here comes from Roksana's material: her BA thesis (2026), the Next Verse SaaS plan,
// her CV and what she wrote in our conversation. Don't add results that aren't in that material.

export type Img = { src: string; width: number; height: number; alt: string; caption?: string };

export type Block =
  | { type: "text"; paragraphs: string[] }
  | { type: "list"; items: string[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "table"; head: [string, string]; rows: [string, string][] }
  | { type: "image"; image: Img; frame?: "browser" | "plain" }
  | { type: "gallery"; images: Img[] }
  | { type: "code"; label: string; code: string }
  | { type: "swatches"; items: { hex: string; name: string; note: string }[] }
  | { type: "cards"; items: { title: string; lines: string[] }[] }
  | { type: "note"; text: string };

export type Section = { id: string; title: string; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  eyebrow: string;
  intro: string;
  meta: { label: string; value: string }[];
  status?: string;
  sections: Section[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "nextverse",
    eyebrow: "Case study · 2025 — 2026",
    intro:
      "A vocabulary-learning web app that started as my BA thesis (Lexis) and is turning into a SaaS product under a new name. I ran the research, designed the interface and the brand, and built it.",
    meta: [
      { label: "Role", value: "UX research, UI design, brand, full-stack development" },
      { label: "Timeline", value: "2025 — 2026" },
      { label: "Thesis build", value: "React 19, Vite, PHP, MySQL" },
      { label: "Next Verse", value: "Frontend on Cloudflare, Supabase" },
    ],
    status:
      "In progress. The landing page is live at nextverse.pl; the sign-in panel comes next. Paid plans (Stripe) are planned and not live yet.",
    sections: [
      {
        id: "problem",
        title: "The gap",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The idea came from teaching English to learners aged 6 to 45. The research for my thesis pointed to one barrier above others: not knowing enough words. Corpus studies agree: the first 2,000–3,000 word families cover most everyday spoken English.",
              "Before designing anything I compared four popular tools, and later a Polish one. None of them combined a focus on vocabulary only, a clear A1–C2 path and real review of difficult words.",
            ],
          },
          {
            type: "table",
            head: ["App", "Where it falls short for vocabulary"],
            rows: [
              [
                "Duolingo",
                "Words are a side effect of sentences and grammar; no methodical work with vocabulary",
              ],
              ["Quizlet", "No level structure, unverified user-made sets, limited free version"],
              ["Babbel", "Paid only, too broad for someone who just wants vocabulary"],
              ["Wordwall", "Built for teachers; no progress tracking or review"],
              ["eTutor", "A full course rather than vocabulary, higher price"],
            ],
          },
        ],
      },
      {
        id: "research",
        title: "Research",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "An online survey: 13 closed questions, open for 72 days, 40 respondents. Most were 18–24 (55%) or 25–34 (29%), and 56% described their level as B1–B2.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "90%", label: "had used an English-learning app before" },
              { value: "21%", label: "rated those apps as highly effective" },
              { value: "46%", label: "want wrong answers repeated" },
              { value: "93%", label: "say rich vocabulary helps even with weak grammar" },
            ],
          },
          {
            type: "note",
            text: "Limits: the sample is small (n=40) and mostly young women, so I treat the results as direction, not proof. They still need confirming in usability tests.",
          },
        ],
      },
      {
        id: "decisions",
        title: "From findings to decisions",
        blocks: [
          {
            type: "table",
            head: ["Finding", "Decision"],
            rows: [
              ["46% want wrong answers repeated", "Review of mistakes as a core feature"],
              [
                "Quizzes (29%) and review (24%) rated most helpful",
                "Two learning modes: flashcards and quizzes",
              ],
              [
                "Over half rate current apps as only average",
                "Show progress in numbers, not fun for its own sake",
              ],
              [
                "38% want learning through games",
                "XP, day streaks and quizzes, designed for adults",
              ],
              ["20% want audio", "UK/US pronunciation on the roadmap"],
              ["85% are at B1–C2", "Upper levels (B2–C2) as the heart of the paid plan"],
            ],
          },
          {
            type: "cards",
            items: [
              {
                title: "Ola, 21, student (B1–B2)",
                lines: [
                  "Wants to speak more freely on Erasmus and at work.",
                  "Needs short daily sessions, visible progress and review of words she mixes up.",
                ],
              },
              {
                title: "Michał, 29, specialist (B2, aiming for C1)",
                lines: [
                  "Wants more precise words for meetings and emails.",
                  "Needs advanced vocabulary in 10 minutes a day, on his phone too.",
                ],
              },
            ],
          },
          {
            type: "note",
            text: "Personas are based on the survey's demographics and still need checking with real users.",
          },
        ],
      },
      {
        id: "lexis",
        title: "Lexis: the thesis build",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "A single-page app in React 19 with a PHP REST API and a MySQL database, deployed on the Jagiellonian University server. Close to 3,000 words across six CEFR levels (A1–C2) and topic categories.",
            ],
          },
          {
            type: "list",
            items: [
              "Flashcards with phonetic transcription, translation and an example sentence, marked “I know” or “I don’t know”",
              "Quizzes with four answers, where the wrong ones are drawn from the rest of the word set",
              "XP, day streaks and a dashboard with progress per level",
              "Light and dark themes, responsive layout, full keyboard support",
              "Accounts with hashed passwords and parameterised SQL queries",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/work/nextverse/lexis-flashcards.png",
                width: 1201,
                height: 910,
                alt: "Lexis flashcard showing the word resign with its transcription",
                caption: "Flashcards, B2 · Career",
              },
              {
                src: "/work/nextverse/lexis-quiz.png",
                width: 1128,
                height: 841,
                alt: "Lexis quiz asking for the Polish meaning of inflation, with four answers",
                caption: "Quiz, B2 · Economy",
              },
              {
                src: "/work/nextverse/lexis-dashboard.png",
                width: 1130,
                height: 838,
                alt: "Lexis dashboard with XP, known words, quizzes and streak",
                caption: "Dashboard",
              },
              {
                src: "/work/nextverse/lexis-categories.png",
                width: 1131,
                height: 1252,
                alt: "Lexis level C1 view with a grid of topic categories",
                caption: "Level C1 · categories",
              },
            ],
          },
        ],
      },
      {
        id: "rebrand",
        title: "Rebrand",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Turning the thesis into a product meant a new name. My first choice, Wordway, was too close to Wordwall, which has an EU trademark in the same category, so I dropped it before launch rather than after. Next Verse (nextverse.pl) passed the domain and trademark database checks.",
              "The idea: every new word is the next verse, and the road from A1 to C2 is a text the learner keeps writing. The logo is a stack of lines that get longer with each level, the last one in orange: “your next verse”.",
            ],
          },
          {
            type: "swatches",
            items: [
              { hex: "#235451", name: "Green", note: "Text and main buttons · 8.2:1 on cream" },
              { hex: "#EC5D3D", name: "Orange", note: "XP, streaks, large headings only · 3.3:1" },
              { hex: "#FDFBEF", name: "Cream", note: "Background" },
            ],
          },
          {
            type: "text",
            paragraphs: [
              "Type: DM Serif Display for headings, DM Sans for text. The tone speaks to adults: no mascots, progress shown in numbers.",
            ],
          },
          {
            type: "image",
            frame: "browser",
            image: {
              src: "/work/nextverse.png",
              width: 954,
              height: 491,
              alt: "Next Verse landing page: Każde nowe słowo to kolejny wers",
              caption: "nextverse.pl, landing page",
            },
          },
        ],
      },
      {
        id: "next",
        title: "Now and next",
        blocks: [
          {
            type: "list",
            items: [
              "Moving from the university server to Cloudflare (frontend) and Supabase, which replaces PHP and MySQL",
              "Next: the sign-in panel, then progress stored on the server as the single source of truth",
              "Planned: a Pro plan with Stripe, UK/US pronunciation, exam word sets and spaced repetition",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "robotico",
    eyebrow: "Case study · 2024",
    intro:
      "Robotico, a robotics startup from Gdańsk Tech, hired me to fix one bug: their website showed up sideways on phones. I fixed it, they asked me to improve the whole site, and after reading the code I rebuilt it from scratch.",
    meta: [
      { label: "Role", value: "Webmaster: audit, redesign, development, 3D renders, server" },
      { label: "Timeline", value: "08.2024 — 11.2024" },
      { label: "Stack", value: "HTML, CSS, JavaScript, PHP, Blender" },
      { label: "Live", value: "roboti.co.pl" },
    ],
    sections: [
      {
        id: "bug",
        title: "The bug",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "On a phone the whole page was turned 90 degrees. The cause was one class in the stylesheet that rotated the layout to force a landscape view.",
            ],
          },
          {
            type: "code",
            label: "styles.css:15, before",
            code: ".force-landscape {\n  transform: rotate(-90deg);\n}",
          },
          {
            type: "image",
            frame: "plain",
            image: {
              src: "/work/robotico/before-mobile.jpg",
              width: 390,
              height: 862,
              alt: "The old Robotico site on a phone, rotated sideways",
              caption: "Before: the mobile view, rotated",
            },
          },
        ],
      },
      {
        id: "decision",
        title: "Fix or rebuild",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Removing the class fixed the rotation, and the team asked me to improve the rest of the site. After reading the code I decided it was better to write the site again from scratch than to keep patching it.",
            ],
          },
        ],
      },
      {
        id: "redesign",
        title: "The new site",
        blocks: [
          {
            type: "list",
            items: [
              "A new visual design for the whole site",
              "3D renders of the robots, made in Blender",
              "Hand-written HTML, CSS and JavaScript, with PHP on the server",
              "Server and hosting administration",
            ],
          },
          {
            type: "image",
            frame: "plain",
            image: {
              src: "/work/robotico/before-after.jpg",
              width: 1600,
              height: 1520,
              alt: "Old Robotico homepage next to the redesigned one",
              caption: "Before and after",
            },
          },
          {
            type: "image",
            frame: "browser",
            image: {
              src: "/work/robotico/after-homepage.jpg",
              width: 1066,
              height: 2047,
              alt: "The redesigned Robotico homepage, full length",
              caption: "The redesigned homepage",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "julia-skiba",
    eyebrow: "Case study · 2021 — now",
    intro:
      "A portfolio site for a music composer. I took it from visual concept to launch in WordPress and have run it since 2021.",
    meta: [
      { label: "Role", value: "Web design, development, site administration" },
      { label: "Timeline", value: "2021 — now" },
      { label: "Stack", value: "WordPress, JavaScript" },
      { label: "Live", value: "juliaskiba-music.com" },
    ],
    sections: [
      {
        id: "goal",
        title: "The goal",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "A portfolio for a composer: one place that presents who she is and her music.",
            ],
          },
          {
            type: "list",
            items: [
              "Visual concept and site structure",
              "Built in WordPress",
              "Performance tuning",
              "Server administration and ongoing maintenance since 2021",
            ],
          },
        ],
      },
      {
        id: "hardest",
        title: "The hardest part",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The portfolio section on the homepage opens a panel that slides out with the work. I wrote that behaviour in JavaScript myself, and getting it right was the most demanding part of the build.",
            ],
          },
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
