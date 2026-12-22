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
      type: "wireframes";
      items: {
        screen: "flashcard" | "quiz" | "dashboard";
        title: string;
        finding: string;
        decision: string;
      }[];
      caption: string;
    };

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
      "In progress. Live at nextverse.pl: the landing page, sign-up, sign-in and the user panel. Paid plans (Stripe) are planned and not live yet.",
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
        id: "wireframes",
        title: "Wireframes",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Three key screens as low-fi wireframes. Each one answers a row of the findings table above.",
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
              "Type: Archivo for headings and text, IBM Plex Mono for labels and transcriptions. The tone speaks to adults: no mascots, progress shown in numbers.",
            ],
          },
          {
            type: "link",
            label: "Components in Figma",
            href: "https://www.figma.com/design/rWo1y86YNcCttrEpbHDviQ/Next-Verse-%E2%80%94-Design-System?node-id=5-2",
            note: "Buttons, inputs, quiz options, flashcards and level badges, with variants and states",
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
              "Live: sign-up, sign-in and the user panel",
              "Next: progress stored on the server as the single source of truth",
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
