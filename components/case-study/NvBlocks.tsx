import type { Block } from "@/content/case-studies";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;

/* ---------- Low-fi wireframes ---------- */

const bar = "rounded-[3px] bg-[#2f2f2c]";
const box = "rounded-md border border-[#3a3a37]";

function WireFlashcard() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="flex justify-between font-mono text-[10px] text-[#94948f]">
        <span>B1 · Praca</span>
        <span>13 / 39</span>
      </div>
      <div className={`${box} flex flex-1 flex-col items-center justify-center gap-2`}>
        <div className={`${bar} h-5 w-[55%] bg-[#4a4a46]`} />
        <div className={`${bar} h-2 w-[30%]`} />
        <p className="mt-1 font-mono text-[9px] text-[#94948f]">Spacja · odwróć</p>
      </div>
      <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
        <div className="relative rounded-md border-2 border-accent py-2 text-center text-accent">
          N · nie znam
          <span className="absolute -top-2.5 -right-2 rounded bg-accent px-1 text-[9px] text-ink">
            → powtórki
          </span>
        </div>
        <div className={`${box} py-2 text-center text-[#a3a39e]`}>K · znam</div>
      </div>
    </div>
  );
}

function WireQuiz() {
  return (
    <div className="flex h-full flex-col gap-2.5 p-4">
      <div className="flex justify-between font-mono text-[10px] text-[#94948f]">
        <span>Quiz · B2</span>
        <span>4 / 10</span>
      </div>
      <div className={`${bar} mt-1 h-4 w-[45%] bg-[#4a4a46]`} />
      <div className={`${bar} h-2 w-[70%]`} />
      <div className="mt-1 grid flex-1 content-start gap-2">
        {[1, 2, 3, 4].map((k) => (
          <div
            key={k}
            className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
              k === 3 ? "border-2 border-accent" : box
            }`}
          >
            <span className="font-mono text-[9px] text-[#a3a39e]">{k}</span>
            <div className={`${bar} h-2 ${k === 3 ? "w-[40%] bg-accent/60" : "w-[50%]"}`} />
            {k === 3 ? (
              <span className="ml-auto font-mono text-[9px] text-accent">✗ → powtórki</span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function WireDashboard() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className={`${bar} h-4 w-[40%] bg-[#4a4a46]`} />
      <div className="grid grid-cols-3 gap-2">
        {["XP", "streak", "słowa"].map((l) => (
          <div key={l} className={`${box} p-2`}>
            <p className="font-mono text-[15px] leading-none text-accent">00</p>
            <p className="mt-1 font-mono text-[9px] text-[#94948f]">{l}</p>
          </div>
        ))}
      </div>
      <div className="grid flex-1 content-start gap-2">
        {[100, 100, 38, 0].map((v, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-5 font-mono text-[9px] text-[#a3a39e]">
              {["A1", "A2", "B1", "B2"][i]}
            </span>
            <div className="h-1.5 flex-1 rounded-full bg-[#2a2a28]">
              <div className="h-full rounded-full bg-[#6d6d69]" style={{ width: `${v}%` }} />
            </div>
            <span className="font-mono text-[9px] text-[#94948f]">{i === 3 ? "🔒" : `${v}%`}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Wireframes({ block }: { block: Of<"wireframes"> }) {
  const draw = { flashcard: WireFlashcard, quiz: WireQuiz, dashboard: WireDashboard };
  return (
    <figure>
      <div className="grid gap-4 sm:grid-cols-3">
        {block.items.map((item) => {
          const Draw = draw[item.screen];
          return (
            <div key={item.title} className="flex flex-col">
              <div
                aria-hidden
                className="aspect-[4/5] overflow-hidden rounded-md border border-line bg-[#141413]"
              >
                <Draw />
              </div>
              <p className="mt-3 font-medium">{item.title}</p>
              <p className="mt-2 text-[13px] leading-snug text-muted">
                <span className="font-mono text-[11px] uppercase">Finding</span>
                <br />
                {item.finding}
              </p>
              <p className="mt-2 text-[14px] leading-snug">
                <span className="font-mono text-[11px] text-accent uppercase">→ UI</span>
                <br />
                {item.decision}
              </p>
            </div>
          );
        })}
      </div>
      <figcaption className="mt-4 label">{block.caption}</figcaption>
    </figure>
  );
}

export function LinkOut({ block }: { block: Of<"link"> }) {
  return (
    <p className="flex flex-wrap items-center gap-3">
      <a
        href={block.href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center rounded-full border border-paper/40 px-4 py-2 text-sm font-medium uppercase transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {block.label} ↗
      </a>
      {block.note ? <span className="text-sm text-muted">{block.note}</span> : null}
    </p>
  );
}
