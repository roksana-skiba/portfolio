import type { ReactNode } from "react";
import { about, site } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const BARCODE = [
  [13, 2],
  [24, 5],
  [31, 2],
  [35, 2],
  [43, 5],
  [50, 2],
  [54, 5],
  [65, 2],
  [77, 3],
  [82, 2],
  [86, 2],
  [94, 5],
  [101, 3],
  [106, 2],
  [110, 3],
  [115, 2],
  [119, 3],
  [136, 2],
  [140, 2],
] as const;

function Perforations({ id }: { id: string }) {
  return (
    <svg width="100%" height="38" aria-hidden className="block">
      <defs>
        <pattern id={id} width="32" height="38" patternUnits="userSpaceOnUse">
          <rect x="8.5" y="8.5" width="15" height="21" rx="4" fill="#050403" stroke="#2E2922" />
        </pattern>
      </defs>
      <rect width="100%" height="38" fill={`url(#${id})`} />
    </svg>
  );
}

function Edge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden
      className={`grid items-center gap-[18px] px-6 font-mono text-[11px] tracking-[0.14em] text-amber uppercase md:grid-cols-[4fr_5fr_5fr] ${className}`}
    >
      {children}
    </div>
  );
}

function MonoLabel({ children, accent }: { children: ReactNode; accent?: boolean }) {
  return (
    <div
      className={`font-mono text-[11px] tracking-[0.08em] uppercase ${accent ? "text-accent" : "text-muted"}`}
    >
      {children}
    </div>
  );
}

const frame =
  "film-frame relative overflow-hidden rounded-[3px] text-paper lg:h-[580px] flex flex-col p-6 md:p-8";

export function FilmStrip() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-site scroll-mt-6 px-gutter pt-20 pb-[140px]"
    >
      <SectionHeading id="about-title" title="About me" index="(02)" className="mb-6" />

      <Reveal>
        <div className="overflow-hidden rounded-[4px] bg-film">
          <Edge className="pt-3">
            <span>Film 135</span>
            <span className="hidden items-center gap-3.5 md:flex">
              <svg width="150" height="10" className="block fill-amber opacity-90">
                {BARCODE.map(([x, w]) => (
                  <rect key={x} x={x} y="0" width={w} height="10" />
                ))}
              </svg>
              <span>RS {site.copyrightYear}</span>
            </span>
            <span className="hidden text-right md:block">About / me ▸</span>
          </Edge>
          <Perforations id="perf-top" />

          <div className="grid gap-[18px] px-6 py-0.5 lg:grid-cols-[4fr_5fr_5fr]">
            {/* 01 — portrait: Roksana's posterized portrait (toned down to sit with the film frames), cropped from the bottom */}
            <div className="film-frame relative aspect-[3/4] overflow-hidden rounded-[3px] [--dust-pos:-120px_-80px] lg:aspect-auto lg:h-[580px]">
              <div
                role="img"
                aria-label="Posterized portrait of Roksana Skiba in headphones, against a cloudy sky and a green hill"
                className="absolute inset-0 bg-[url(/about/portrait.webp)] bg-cover bg-bottom bg-no-repeat"
              />
            </div>

            {/* 02 — about */}
            <div className={`${frame} [--dust-pos:-560px_-420px]`}>
              <div className="flex justify-between">
                <MonoLabel>02 — About</MonoLabel>
                <MonoLabel>Cracow, PL</MonoLabel>
              </div>
              <h3 className="mt-7 display text-[clamp(4.5rem,7.8vw,7rem)] leading-[0.875] text-accent">
                About
                <br />
                me
              </h3>
              <p className="mt-6 max-w-[360px] text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.35] tracking-[-0.01em]">
                {about.lead}
              </p>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 lg:mt-auto">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="border-t border-white/15 pt-2.5 pb-3.5">
                    <dt>
                      <MonoLabel>{fact.label}</MonoLabel>
                    </dt>
                    <dd className="mt-1 text-sm">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 03 — details */}
            <div className={`${frame} [--dust-pos:-820px_-760px]`}>
              <div className="flex justify-between">
                <MonoLabel>03 — Details</MonoLabel>
                <MonoLabel>Portfolio {site.copyrightYear}</MonoLabel>
              </div>
              <p className="mt-7 text-xl leading-[1.2] font-medium uppercase">
                {site.name}
                <br />
                UX/UI designer
                <br />+ web developer
              </p>
              <div className="mt-6">
                <MonoLabel>Overview</MonoLabel>
                <p className="mt-2 text-[15px] leading-relaxed text-[#c9c6bf]">{about.overview}</p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-3 lg:mt-auto">
                <div>
                  <MonoLabel>What I do</MonoLabel>
                  <ul className="mt-1.5 text-sm leading-[1.7]">
                    {about.whatIDo.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <MonoLabel accent>Learning next</MonoLabel>
                  <ul className="mt-1.5 text-sm leading-[1.7]">
                    {about.learningNext.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <Perforations id="perf-bottom" />
          <Edge className="pb-3">
            {[
              ["01", "→ 01A"],
              ["02", "→ 02A"],
              ["03", "→ 03A   ·   100"],
            ].map(([n, tail], i) => (
              <span
                key={n}
                className={`items-baseline justify-between whitespace-pre ${i === 0 ? "flex" : "hidden md:flex"}`}
              >
                <span className="text-base tracking-[0.04em]">{n}</span>
                <span>{tail}</span>
              </span>
            ))}
          </Edge>
        </div>
      </Reveal>
    </section>
  );
}
