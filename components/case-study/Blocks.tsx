import Image from "next/image";
import type { Block, Img } from "@/content/case-studies";
import {
  Compare,
  Flow,
  LinkOut,
  Ramp,
  Spacing,
  Tokens,
  TypeScale,
  Wireframes,
} from "@/components/case-study/NvBlocks";
import { NvComponentBoard } from "@/components/case-study/NvComponentBoard";

function Figure({ image, frame = "plain" }: { image: Img; frame?: "browser" | "plain" }) {
  const tall = image.height > image.width;
  return (
    <figure>
      <div
        className={`overflow-hidden rounded-md border border-line bg-ink-2 ${tall || image.maxWidth ? "mx-auto max-w-[420px]" : ""}`}
        style={image.maxWidth ? { maxWidth: image.maxWidth } : undefined}
      >
        {frame === "browser" ? (
          <div aria-hidden className="flex gap-1.5 border-b border-line px-3 py-2.5">
            <span className="size-2.5 rounded-full bg-[#3a3a38]" />
            <span className="size-2.5 rounded-full bg-[#3a3a38]" />
            <span className="size-2.5 rounded-full bg-[#3a3a38]" />
          </div>
        ) : null}
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={
            image.maxWidth
              ? `${image.maxWidth}px`
              : tall
                ? "420px"
                : "(min-width: 1024px) 66vw, 100vw"
          }
          className="h-auto w-full"
        />
      </div>
      {image.caption ? <figcaption className="mt-3 label">{image.caption}</figcaption> : null}
    </figure>
  );
}

/** CSS iPhone frame: status bar, then the whole screenshot (contained, on black) in a 9:19.5 screen. */
function Phone({ image }: { image: Img }) {
  return (
    <figure className="mx-auto w-full max-w-[300px]">
      <div className="relative rounded-[48px] bg-[#1c1c1e] p-[11px] shadow-[0_0_0_1px_#3a3a3c,0_30px_60px_-20px_rgba(0,0,0,0.8)]">
        <span
          aria-hidden
          className="absolute top-[120px] -left-[3px] h-8 w-[3px] rounded-l bg-[#2c2c2e]"
        />
        <span
          aria-hidden
          className="absolute top-[168px] -left-[3px] h-14 w-[3px] rounded-l bg-[#2c2c2e]"
        />
        <span
          aria-hidden
          className="absolute top-[236px] -left-[3px] h-14 w-[3px] rounded-l bg-[#2c2c2e]"
        />
        <span
          aria-hidden
          className="absolute top-[180px] -right-[3px] h-20 w-[3px] rounded-r bg-[#2c2c2e]"
        />
        <div className="relative flex aspect-[9/19.5] flex-col overflow-hidden rounded-[38px] bg-black">
          <div
            aria-hidden
            className="relative flex h-[46px] shrink-0 items-center justify-between px-7 pt-1 text-[13px] font-semibold text-white"
          >
            <span>9:41</span>
            <span className="absolute top-[10px] left-1/2 h-[26px] w-[34%] -translate-x-1/2 rounded-full bg-black ring-1 ring-[#1a1a1a]" />
            <span className="flex items-center gap-1">
              <span className="flex items-end gap-[2px]">
                <span className="h-[4px] w-[3px] rounded-[1px] bg-white" />
                <span className="h-[6px] w-[3px] rounded-[1px] bg-white" />
                <span className="h-[8px] w-[3px] rounded-[1px] bg-white" />
                <span className="h-[10px] w-[3px] rounded-[1px] bg-white" />
              </span>
              <span className="ml-1 h-[11px] w-[22px] rounded-[3px] border border-white/50 p-[1.5px]">
                <span className="block h-full w-[75%] rounded-[1px] bg-white" />
              </span>
            </span>
          </div>
          <div className="relative flex-1">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="280px"
              className="object-contain object-top"
            />
          </div>
        </div>
      </div>
      {image.caption ? (
        <figcaption className="mt-4 text-center label">{image.caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <div className="space-y-5 text-[clamp(1.05rem,1.3vw,1.2rem)] leading-[1.6] text-[#d6d6d1]">
          {block.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      );

    case "list":
      return (
        <ul className="border-t border-line">
          {block.items.map((item) => (
            <li
              key={item.slice(0, 24)}
              className="flex gap-4 border-b border-line py-3.5 text-[17px] leading-snug"
            >
              <span aria-hidden className="text-accent">
                →
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "stats":
      return (
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line lg:grid-cols-4">
          {block.items.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-ink p-5">
              <dt className="mt-2 text-sm leading-snug text-muted">{s.label}</dt>
              <dd className="display text-[clamp(2.75rem,4.5vw,4rem)] leading-none text-accent">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      );

    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-[15px] leading-snug">
            <thead>
              <tr className="label">
                <th scope="col" className="w-[38%] border-b border-line pr-6 pb-3 font-normal">
                  {block.head[0]}
                </th>
                <th scope="col" className="border-b border-line pb-3 font-normal">
                  {block.head[1]}
                </th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([a, b]) => (
                <tr key={a}>
                  <th
                    scope="row"
                    className="border-b border-line py-3.5 pr-6 align-top font-medium"
                  >
                    {a}
                  </th>
                  <td className="border-b border-line py-3.5 align-top text-[#c9c9c4]">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "image":
      return <Figure image={block.image} frame={block.frame} />;

    case "gallery":
      return (
        <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2">
          {block.images.map((img) => (
            <Figure key={img.src} image={img} />
          ))}
        </div>
      );

    case "phone":
      return <Phone image={block.image} />;

    case "code":
      return (
        <figure className="overflow-hidden rounded-md border border-line bg-ink-2">
          <figcaption className="border-b border-line px-4 py-2.5 label">{block.label}</figcaption>
          <pre className="overflow-x-auto px-4 py-4 font-mono text-sm leading-relaxed text-[#c9c9c4]">
            <code>{block.code}</code>
          </pre>
        </figure>
      );

    case "swatches":
      return (
        <ul className="grid gap-4 sm:grid-cols-3">
          {block.items.map((c) => (
            <li key={c.hex} className="overflow-hidden rounded-md border border-line">
              <div className="h-24" style={{ backgroundColor: c.hex }} />
              <div className="p-4">
                <p className="font-medium">
                  {c.name} <span className="font-mono text-xs text-muted">{c.hex}</span>
                </p>
                <p className="mt-1 text-sm leading-snug text-muted">{c.note}</p>
              </div>
            </li>
          ))}
        </ul>
      );

    case "cards":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.items.map((card) => (
            <div key={card.title} className="rounded-md border border-line p-5">
              <h3 className="font-medium">{card.title}</h3>
              <div className="mt-3 space-y-2 text-[15px] leading-snug text-[#c9c9c4]">
                {card.lines.map((l) => (
                  <p key={l.slice(0, 24)}>{l}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      );

    case "note":
      return (
        <p className="border-l-2 border-accent pl-4 text-[15px] leading-snug text-muted">
          {block.text}
        </p>
      );

    case "link":
      return <LinkOut block={block} />;
    case "flow":
      return <Flow block={block} />;
    case "wireframes":
      return <Wireframes block={block} />;
    case "compare":
      return <Compare block={block} />;
    case "tokens":
      return <Tokens block={block} />;
    case "ramp":
      return <Ramp block={block} />;
    case "typescale":
      return <TypeScale block={block} />;
    case "spacing":
      return <Spacing block={block} />;
    case "nvComponents":
      return <NvComponentBoard />;
  }
}
