import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-mono/400.css";
import Image from "next/image";
import type { Block, Img } from "@/content/case-studies";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;

const ARCHIVO = '"Archivo Variable", "Helvetica Neue", Arial, sans-serif';

/* ---------- Flow ---------- */

export function Flow({ block }: { block: Of<"flow"> }) {
  const n = block.steps.length;
  const loop = block.loop;
  const loopStart = loop ? Math.min(...loop.from) + 1 : 0;
  const loopEnd = loop ? loop.to + 2 : 0;
  return (
    <figure className="rounded-md border border-line p-5">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-medium">{block.title}</span>
        {block.tag ? <span className="label">{block.tag}</span> : null}
      </figcaption>
      <ol
        className="mt-5 grid gap-3 md:gap-0"
        style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        data-flow
      >
        {block.steps.map((step, i) => (
          <li key={step.label} className="relative flex md:pr-6">
            <div className="flex-1 rounded-md border border-line bg-ink-2 p-3">
              <p className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 text-[15px] leading-tight font-medium">{step.label}</p>
              {step.detail ? (
                <p className="mt-1.5 text-[13px] leading-snug text-muted">{step.detail}</p>
              ) : null}
            </div>
            {i < n - 1 ? (
              <span
                aria-hidden
                className="absolute top-1/2 right-1 hidden -translate-y-1/2 text-muted md:block"
              >
                →
              </span>
            ) : null}
          </li>
        ))}
        {loop ? (
          <li
            aria-hidden
            className="hidden md:block"
            style={{ gridColumn: `${loopStart} / ${loopEnd}`, gridRow: 2 }}
          >
            <div className="mx-[15%] mt-1 h-4 rounded-b-md border-x border-b border-dashed border-accent" />
          </li>
        ) : null}
      </ol>
      {loop ? (
        <p className="mt-3 flex gap-2 text-[13px] leading-snug text-accent">
          <span aria-hidden>↺</span>
          {loop.label}
        </p>
      ) : null}
      <style>{`@media (max-width: 767px){[data-flow]{grid-template-columns:1fr!important}}`}</style>
    </figure>
  );
}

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

/* ---------- Before / after ---------- */

function Pinned({ image, pins }: { image: Img; pins: { n: number; x: number; y: number }[] }) {
  return (
    <figure>
      <div className="relative overflow-hidden rounded-md border border-line bg-ink-2">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-auto w-full"
        />
        {pins.map((p) => (
          <span
            key={p.n}
            aria-hidden
            className="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent font-mono text-[11px] font-semibold text-ink shadow-[0_0_0_3px_rgba(10,10,10,0.55)]"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            {p.n}
          </span>
        ))}
      </div>
      {image.caption ? <figcaption className="mt-2 label">{image.caption}</figcaption> : null}
    </figure>
  );
}

export function Compare({ block }: { block: Of<"compare"> }) {
  return (
    <div className="rounded-md border border-line p-4 sm:p-5">
      <p className="label">Before / after · {block.title}</p>
      <div className="mt-4 grid items-start gap-4 sm:grid-cols-2">
        <Pinned image={block.before} pins={block.pins.filter((p) => p.on === "before")} />
        <Pinned image={block.after} pins={block.pins.filter((p) => p.on === "after")} />
      </div>
      <ol className="mt-5 space-y-2.5">
        {block.notes.map((note, i) => (
          <li key={note.slice(0, 20)} className="flex gap-3 text-[15px] leading-snug">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent font-mono text-[11px] font-semibold text-ink">
              {i + 1}
            </span>
            <span className="text-[#d6d6d1]">{note}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Tokens, ramp, type, spacing ---------- */

function Swatch({ hex }: { hex: string }) {
  return (
    <span
      className="inline-block size-5 shrink-0 rounded-[4px] border border-white/15"
      style={{ background: hex }}
    />
  );
}

export function Tokens({ block }: { block: Of<"tokens"> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
        <caption className="mb-3 text-left label">Semantic tokens · light and dark</caption>
        <thead>
          <tr className="label">
            <th scope="col" className="border-b border-line pr-4 pb-2.5 font-normal">
              Token
            </th>
            <th scope="col" className="border-b border-line pr-4 pb-2.5 font-normal">
              Light
            </th>
            <th scope="col" className="border-b border-line pb-2.5 font-normal">
              Dark
            </th>
          </tr>
        </thead>
        <tbody>
          {block.rows.map((r) => (
            <tr key={r.token}>
              <th
                scope="row"
                className="border-b border-line py-2.5 pr-4 font-mono text-[13px] font-normal"
              >
                {r.token}
              </th>
              {[r.light, r.dark].map(([ref, hex], i) => (
                <td key={i} className="border-b border-line py-2.5 pr-4">
                  <span className="flex items-center gap-2.5">
                    <Swatch hex={hex} />
                    <span>{ref}</span>
                    <span className="font-mono text-[11px] text-muted">{hex}</span>
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Ramp({ block }: { block: Of<"ramp"> }) {
  return (
    <figure>
      <div className="grid grid-cols-3 overflow-hidden rounded-md sm:grid-cols-6">
        {block.items.map((c) => (
          <div key={c.name} className="p-3 text-[#0d1f1e]" style={{ background: c.hex }}>
            <p
              className="text-2xl leading-none font-bold"
              style={{ fontFamily: ARCHIVO, fontStretch: "112%" }}
            >
              {c.label}
            </p>
            <p className="mt-6 font-mono text-[11px]">{c.name}</p>
            <p className="font-mono text-[11px]">{c.hex}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 label">{block.note}</figcaption>
    </figure>
  );
}

export function TypeScale({ block }: { block: Of<"typescale"> }) {
  return (
    <figure>
      <figcaption className="mb-3 label">
        Type scale · Archivo + IBM Plex Mono · size/line height in px
      </figcaption>
      <dl className="border-t border-line">
        {block.rows.map((r) => {
          const [size, lh] = r.size.split("/").map(Number);
          return (
            <div
              key={r.token}
              className="grid items-baseline gap-1 border-b border-line py-3 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4"
            >
              <dt className="font-mono text-[12px] text-muted">
                {r.token} <span className="text-[#94948f]">{r.size}</span>
              </dt>
              <dd
                className="min-w-0 truncate"
                style={{
                  fontFamily: r.mono ? '"IBM Plex Mono", monospace' : ARCHIVO,
                  fontSize: `min(${size}px, ${(size / 56) * 9}vw + 12px)`,
                  lineHeight: `${lh / size}`,
                  fontWeight: r.weight ?? 400,
                  fontStretch: (r.weight ?? 400) >= 700 ? "112%" : "100%",
                  letterSpacing: size >= 32 ? "-0.02em" : undefined,
                }}
              >
                {r.sample}
              </dd>
            </div>
          );
        })}
      </dl>
    </figure>
  );
}

export function Spacing({ block }: { block: Of<"spacing"> }) {
  return (
    <div className="grid gap-8 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <figure>
        <figcaption className="mb-3 label">Spacing · 4/8 grid</figcaption>
        <ul className="space-y-1.5">
          {block.space.map((v) => (
            <li key={v} className="flex items-center gap-3">
              <span className="w-16 font-mono text-[12px] text-muted">space/{v}</span>
              <span className="h-3 rounded-[2px] bg-accent" style={{ width: v * 1.6 }} />
            </li>
          ))}
        </ul>
      </figure>
      <div className="space-y-6">
        <figure>
          <figcaption className="mb-3 label">Radius</figcaption>
          <ul className="flex flex-wrap gap-3">
            {block.radii.map((r) => (
              <li key={r.name} className="text-center">
                <span
                  className="block size-11 border border-[#5a5a56] bg-ink-2"
                  style={{ borderRadius: Math.min(r.px, 22) }}
                />
                <span className="mt-1 block font-mono text-[11px] text-muted">{r.name}</span>
              </li>
            ))}
          </ul>
        </figure>
        <figure>
          <figcaption className="mb-3 label">Motion</figcaption>
          <ul className="flex flex-wrap gap-2">
            {block.motion.map((m) => (
              <li
                key={m}
                className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
              >
                {m}
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </div>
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
