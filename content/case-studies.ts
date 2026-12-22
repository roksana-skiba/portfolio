// Case-study pages (/work/[slug]).
// Every fact here comes from Roksana's material: her BA thesis (2026), the Next Verse SaaS plan,
// her CV and what she wrote in our conversation. Don't add results that aren't in that material.

export type Img = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Cap the displayed width (px), e.g. for small source files. */
  maxWidth?: number;
};

export type Block =
  | { type: "text"; paragraphs: string[] }
  | { type: "list"; items: string[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "table"; head: [string, string]; rows: [string, string][] }
  | { type: "image"; image: Img; frame?: "browser" | "plain" }
  | { type: "gallery"; images: Img[] }
  | { type: "phone"; image: Img }
  | { type: "code"; label: string; code: string }
  | { type: "swatches"; items: { hex: string; name: string; note: string }[] }
  | { type: "cards"; items: { title: string; lines: string[] }[] }
  | { type: "note"; text: string }
  | { type: "link"; label: string; href: string; note?: string }
  | {
      type: "flow";
      title: string;
      tag?: string;
      steps: { label: string; detail?: string }[];
      /** A return path drawn under the steps, e.g. mistakes going back to review. */
      loop?: { from: number[]; to: number; label: string };
    }
  | {
      type: "wireframes";
      items: {
        screen: "flashcard" | "quiz" | "dashboard";
        title: string;
        finding: string;
        decision: string;
      }[];
      caption: string;
    }
  | {
      type: "compare";
      title: string;
      before: Img;
      after: Img;
      /** Numbered markers, x/y in % of the image. */
      pins: { n: number; on: "before" | "after"; x: number; y: number }[];
      notes: string[];
    }
  | {
      type: "tokens";
      rows: { token: string; light: [string, string]; dark: [string, string] }[];
    }
  | { type: "ramp"; items: { name: string; hex: string; label: string }[]; note: string }
  | {
      type: "typescale";
      rows: { token: string; size: string; sample: string; mono?: boolean; weight?: number }[];
    }
  | { type: "spacing"; space: number[]; radii: { name: string; px: number }[]; motion: string[] }
  | { type: "nvComponents" };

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
        id: "flows",
        title: "Flows & wireframes",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Before any screen I mapped how a session moves. The core flow is short on purpose: one level, one set of words, and every mistake goes straight back into review.",
            ],
          },
          {
            type: "flow",
            title: "First session",
            steps: [
              { label: "Pick a level", detail: "or take a short test" },
              { label: "Flashcard", detail: "Space flips it · K: I know · N: I don’t know" },
              { label: "Quiz", detail: "4 answers · keys 1–4" },
              { label: "Review mistakes", detail: "words come back until learnt" },
              { label: "Progress", detail: "XP, day streak, words per level" },
            ],
            loop: {
              from: [1, 2],
              to: 3,
              label: "“I don’t know” and wrong answers go straight to review",
            },
          },
          {
            type: "flow",
            title: "Coming back the next day",
            tag: "Planned · needs the sign-in panel",
            steps: [
              { label: "Day streak", detail: "kept or reset" },
              { label: "Review session", detail: "Free: 1 a day · Pro: no limit" },
              { label: "Back to the level", detail: "new words in the same set" },
            ],
          },
          {
            type: "wireframes",
            items: [
              {
                screen: "flashcard",
                title: "Flashcard",
                finding: "46% want wrong answers repeated",
                decision: "“I don’t know” (N) adds the word to review at once, no extra step",
              },
              {
                screen: "quiz",
                title: "Quiz",
                finding: "Quizzes (29%) and review (24%) rated most helpful",
                decision:
                  "A second mode next to flashcards; a wrong answer joins the same review list",
              },
              {
                screen: "dashboard",
                title: "Dashboard",
                finding: "Over half rate current apps as only average",
                decision: "Progress in numbers: words known per level, XP and streak, no mascot",
              },
            ],
            caption: "Low-fi wireframes, redrawn in 2026 for this case study from the Lexis build.",
          },
        ],
      },
      {
        id: "lexis",
        title: "Lexis → Next Verse",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Lexis was the thesis build: a single-page app in React 19 with a PHP REST API and a MySQL database, deployed on the Jagiellonian University server. Close to 3,000 words across six CEFR levels (A1–C2) and topic categories.",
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
                src: "/work/nextverse/lexis-quiz.png",
                width: 1128,
                height: 841,
                alt: "Lexis quiz asking for the Polish meaning of inflation, with four answers",
                caption: "Lexis · quiz, B2 · Economy",
              },
              {
                src: "/work/nextverse/lexis-dashboard.png",
                width: 1130,
                height: 838,
                alt: "Lexis dashboard with XP, known words, quizzes and streak",
                caption: "Lexis · dashboard",
              },
            ],
          },
          {
            type: "text",
            paragraphs: [
              "Next Verse keeps the learning model and changes how it is presented. The same screens, before and after:",
            ],
          },
          {
            type: "compare",
            title: "Landing page",
            before: {
              src: "/work/nextverse/lexis-landing.webp",
              width: 1920,
              height: 991,
              alt: "Lexis landing page: Naucz się angielskiego skutecznie, with floating word cards",
              caption: "Lexis",
            },
            after: {
              src: "/work/nextverse.webp",
              width: 2548,
              height: 1320,
              alt: "Next Verse landing page: Każde nowe słowo to kolejny wers, with a B1 level folder",
              caption: "Next Verse",
            },
            pins: [
              { n: 1, on: "before", x: 5, y: 24 },
              { n: 1, on: "after", x: 3, y: 25 },
              { n: 2, on: "before", x: 58, y: 16 },
              { n: 2, on: "after", x: 51, y: 34 },
              { n: 3, on: "after", x: 40, y: 89 },
            ],
            notes: [
              "A generic promise (“learn English effectively”) became the brand idea: every new word is the next verse.",
              "Floating sample words became a level folder with real B1 words and a direct way in: “Zacznij od B1”.",
              "A line under the buttons says what is free (A1–B1, no card) before anyone signs up.",
            ],
          },
          {
            type: "compare",
            title: "Levels",
            before: {
              src: "/work/nextverse/lexis-levels.webp",
              width: 1920,
              height: 1060,
              alt: "Lexis level list: six collapsed rows from A1 Beginner to C2 Mastery with word counts",
              caption: "Lexis",
            },
            after: {
              src: "/work/nextverse/nv-levels.webp",
              width: 1247,
              height: 786,
              alt: "Next Verse level cards A1, A2 and B1, each with three example words and a Free label",
              caption: "Next Verse",
            },
            pins: [
              { n: 1, on: "before", x: 82, y: 32 },
              { n: 1, on: "after", x: 3, y: 76 },
              { n: 2, on: "after", x: 17, y: 27 },
              { n: 3, on: "after", x: 85, y: 41 },
            ],
            notes: [
              "Collapsed rows with only a word count became open cards: three example words with translations before you click.",
              "Free or Pro on every tab, so the plan is clear up front. B2–C2 are the paid core, since 85% of respondents are at B1–C2.",
              "A colour ramp from orange (A1) to yellow (C2) makes the level readable at a glance; dark text on every level colour keeps 5.0–13.0:1 contrast.",
            ],
          },
          {
            type: "compare",
            title: "Flashcard",
            before: {
              src: "/work/nextverse/lexis-flashcards.png",
              width: 1201,
              height: 910,
              alt: "Lexis flashcard showing the word resign with its transcription and Znam / Nie znam buttons",
              caption: "Lexis",
            },
            after: {
              src: "/work/nextverse/nv-flashcard.webp",
              width: 1280,
              height: 1086,
              alt: "Next Verse flashcard: deadline, B1 · Praca, 13 of 39, with Spacja, K and N keycaps",
              caption: "Next Verse · landing demo",
            },
            pins: [
              { n: 1, on: "before", x: 62, y: 39 },
              { n: 1, on: "after", x: 10, y: 34 },
              { n: 2, on: "after", x: 84, y: 40 },
              { n: 3, on: "before", x: 20, y: 91 },
              { n: 3, on: "after", x: 18, y: 74 },
            ],
            notes: [
              "Level and category sit on the card (B1 · Praca), next to the position in the set (13 / 39).",
              "The card looks like a paper index card, with the red rule of a real fiszka: the same paper metaphor as the level folders.",
              "Shortcuts moved from a line of small text to keycaps right under the card: Spacja, K, N.",
            ],
          },
          {
            type: "note",
            text: "Next Verse screens come from the live landing page at nextverse.pl. The learning panel itself is the next step on the roadmap.",
          },
        ],
      },
      {
        id: "brand",
        title: "Brand & design system",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Turning the thesis into a product meant a new name. My first choice, Wordway, was too close to Wordwall, which has an EU trademark in the same category, so I dropped it before launch rather than after. Next Verse (nextverse.pl) passed the domain and trademark database checks.",
              "The idea: every new word is the next verse, and the road from A1 to C2 is a text the learner keeps writing. The logo is a stack of lines that get longer with each level, the last one in orange: “your next verse”.",
              "The system has three layers: primitives (green, orange and cream scales), semantic tokens that components use, and the components themselves. Every component reads semantic tokens only, so light and dark are one switch.",
            ],
          },
          {
            type: "tokens",
            rows: [
              {
                token: "bg/canvas",
                light: ["cream/50", "#FDFBEF"],
                dark: ["green/900", "#142F2D"],
              },
              {
                token: "bg/surface",
                light: ["cream/0", "#FFFFFF"],
                dark: ["green/800", "#1B413E"],
              },
              { token: "bg/brand", light: ["green/700", "#235451"], dark: ["cream/50", "#FDFBEF"] },
              {
                token: "bg/accent",
                light: ["orange/500", "#EC5D3D"],
                dark: ["orange/400", "#EF7358"],
              },
              {
                token: "text/primary",
                light: ["green/900", "#142F2D"],
                dark: ["cream/50", "#FDFBEF"],
              },
              {
                token: "text/secondary",
                light: ["green/600", "#2D6C68"],
                dark: ["green/200", "#B3DFDD"],
              },
              {
                token: "text/accent",
                light: ["orange/700", "#B53012"],
                dark: ["orange/300", "#F39682"],
              },
              {
                token: "text/success",
                light: ["emerald/600", "#1F7A4C"],
                dark: ["emerald/300", "#6FCF97"],
              },
              { token: "text/error", light: ["red/600", "#B4233C"], dark: ["red/300", "#FF8A9A"] },
              {
                token: "border/default",
                light: ["cream/200", "#E9E3CB"],
                dark: ["green/700", "#235451"],
              },
              {
                token: "border/focus",
                light: ["orange/500", "#EC5D3D"],
                dark: ["orange/400", "#EF7358"],
              },
            ],
          },
          {
            type: "ramp",
            items: [
              { name: "lv/a1", hex: "#EC5D3D", label: "A1" },
              { name: "lv/a2", hex: "#F27A43", label: "A2" },
              { name: "lv/b1", hex: "#F7984B", label: "B1" },
              { name: "lv/b2", hex: "#FBB453", label: "B2" },
              { name: "lv/c1", hex: "#FDCB5C", label: "C1" },
              { name: "lv/c2", hex: "#FFDF6B", label: "C2" },
            ],
            note: "Level ramp, from the orange of the logo to the yellow of the hero folders. Text on it is always ink #0D1F1E, 5.0–13.0:1.",
          },
          {
            type: "typescale",
            rows: [
              { token: "Display/XL", size: "56/64", sample: "Kolejny wers", weight: 700 },
              { token: "Heading/H1", size: "40/48", sample: "Twój poziom: B2", weight: 700 },
              { token: "Heading/H2", size: "32/40", sample: "Dzisiejsza sesja", weight: 700 },
              { token: "Heading/H3", size: "24/32", sample: "Powtórki błędów", weight: 700 },
              { token: "Flashcard/Word", size: "44/52", sample: "serendipity", weight: 700 },
              { token: "Title/L", size: "20/28", sample: "Znasz już 412 słów z B2", weight: 600 },
              { token: "Body/L", size: "18/28", sample: "Słowo po słowie do biegłości." },
              { token: "Body/M", size: "16/24", sample: "Każde nowe słowo to kolejny wers." },
              { token: "Body/S", size: "14/20", sample: "Ostatnia sesja: wczoraj, 12 min" },
              { token: "Label/M", size: "14/20", sample: "Zacznij za darmo", weight: 600 },
              { token: "Label/S", size: "12/16", sample: "+20 XP · B2", mono: true },
            ],
          },
          {
            type: "spacing",
            space: [4, 8, 12, 16, 24, 32, 48, 64, 96],
            radii: [
              { name: "sm", px: 6 },
              { name: "md", px: 10 },
              { name: "lg", px: 14 },
              { name: "xl", px: 20 },
              { name: "2xl", px: 28 },
              { name: "full", px: 9999 },
            ],
            motion: ["fast 140 ms", "base 240 ms", "slow 420 ms", "0 ms with reduced motion"],
          },
          { type: "nvComponents" },
          {
            type: "image",
            image: {
              src: "/work/nextverse/figma-components-top.webp",
              width: 2480,
              height: 1560,
              alt: "Figma component sets: Button with Primary, Secondary and Ghost variants in five states, Input in four states and Quiz option in six states",
              caption: "Figma · component sets with Variant and State properties",
            },
          },
          {
            type: "link",
            label: "Open the Figma file",
            href: "https://www.figma.com/design/rWo1y86YNcCttrEpbHDviQ/Next-Verse-%E2%80%94-Design-System?node-id=5-2",
            note: "Foundations and Components pages",
          },
          {
            type: "gallery",
            images: [
              {
                src: "/work/nextverse/nv-theme-light.webp",
                width: 1280,
                height: 800,
                alt: "Next Verse Jedna sesja section in the light theme: cream background, dark flashcard panel",
                caption: "Light theme",
              },
              {
                src: "/work/nextverse/nv-theme-dark.webp",
                width: 1280,
                height: 800,
                alt: "Next Verse Jedna sesja section in the dark theme",
                caption: "Dark theme (default)",
              },
            ],
          },
          {
            type: "text",
            paragraphs: [
              "Two kinds of band: ink bands (hero, levels, footer) stay dark in both themes, paper bands follow the switch in the header. Dark became the default in v2.",
              "Tokens v1 (Figma, 10.12.2026) paired DM Serif Display with DM Sans. In v2 (code, 11.12.2026) I moved to Archivo, using its width axis for headings, with IBM Plex Mono for labels and transcriptions, and added the A1–C2 level ramp.",
            ],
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
      "Robotico, a robotics startup from Gdańsk University of Technology (Politechnika Gdańska), asked me to fix one bug: their website showed up sideways on phones. After I fixed it, they offered me a collaboration, and I used it to rebrand the company and build the site again from scratch, with a large set of 3D graphics made in Blender.",
    meta: [
      { label: "Role", value: "Rebrand, web design and development, 3D graphics, server" },
      { label: "Timeline", value: "08.2024 — 11.2024" },
      { label: "Stack", value: "HTML, CSS, JavaScript, PHP, Blender" },
    ],
    sections: [
      {
        id: "bug",
        title: "The bug",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "On a phone the whole page was turned 90 degrees. The cause was one class in the stylesheet that rotated the layout to force a landscape view. Removing it fixed the problem.",
            ],
          },
          {
            type: "code",
            label: "styles.css:15, before",
            code: ".force-landscape {\n  transform: rotate(-90deg);\n}",
          },
          {
            type: "phone",
            image: {
              src: "/work/robotico/mobile-before.jpg",
              width: 406,
              height: 917,
              alt: "The old Robotico site on a phone: the whole page is turned sideways, with the SKYNET headline running from bottom to top",
              caption: "Before: the mobile view, rotated",
            },
          },
        ],
      },
      {
        id: "rebrand",
        title: "From a fix to a rebrand",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "After I fixed it, Robotico offered me a collaboration. During it I developed a complete rebrand for the company and, instead of patching the old site, started the website again from scratch.",
            ],
          },
          {
            type: "list",
            items: [
              "A new visual identity for the whole site",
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
            type: "phone",
            image: {
              src: "/work/robotico/mobile-after.jpg",
              width: 400,
              height: 800,
              alt: "The new Robotico site on a phone: SKYNET headline above the black robot arm render in a concrete hall",
              caption: "After: the new mobile homepage",
            },
          },
        ],
      },
      {
        id: "3d",
        title: "3D graphics",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "A large part of the work was 3D: I made many renders of Robotico’s two robot arms, the black SKYNET and the white SKYWORKER, in Blender, and they are used across the new site.",
            ],
          },
          {
            type: "image",
            frame: "plain",
            image: {
              src: "/work/robotico/3d-museum.jpg",
              width: 2560,
              height: 1440,
              alt: "Black SKYNET robot arm in a concrete hall with long diagonal shadows",
              caption: "SKYNET in a concrete hall: the render used as the website hero",
            },
          },
          {
            type: "gallery",
            images: [
              {
                src: "/work/robotico/3d-hall.jpg",
                width: 2560,
                height: 1440,
                alt: "White SKYWORKER and black SKYNET robot arms side by side in a concrete hall",
                caption: "SKYWORKER and SKYNET, side by side",
              },
              {
                src: "/work/robotico/3d-wasteland.jpg",
                width: 1920,
                height: 1080,
                alt: "White and black robot arms standing in a sunlit desert",
                caption: "The same pair outdoors, in hard daylight",
              },
            ],
          },
          {
            type: "image",
            frame: "plain",
            image: {
              src: "/work/robotico/3d-skynet-studio.jpg",
              width: 642,
              height: 740,
              maxWidth: 340,
              alt: "Studio render of the glossy black SKYNET robot arm on a grey background",
              caption: "Studio shot of SKYNET",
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
