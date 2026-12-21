import Image from "next/image";

/** Headline + laptop whose lid opens to show the portfolio cover. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero relative flex flex-col overflow-hidden px-gutter"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[url(/textures/topo.svg)] bg-cover bg-center opacity-[0.13]"
      />

      <h1 id="hero-title" className="hero-title relative z-[1] text-center display leading-[0.913]">
        <span className="block anim-up [animation-delay:150ms]">I design it.</span>
        <span className="block anim-up [animation-delay:300ms]">
          Then I build it<span className="text-accent">.</span>
        </span>
      </h1>

      <figure
        aria-label="Laptop showing my portfolio cover"
        className="hero-laptop relative z-[2] mx-auto flex anim-up flex-col items-center [animation-delay:600ms]"
      >
        <div className="w-[87.5%] anim-lid rounded-t-[clamp(12px,2.75vw,22px)] bg-[#4a4a4d] px-[3px] pt-[3px]">
          <div className="relative rounded-t-[clamp(10px,2.4vw,19px)] bg-[#151517] px-[clamp(7px,1.75vw,14px)] pt-[clamp(7px,1.75vw,14px)] pb-[clamp(9px,2.25vw,18px)]">
            <span
              aria-hidden
              className="absolute top-[clamp(2px,0.6vw,5px)] left-1/2 size-[5px] -translate-x-1/2 rounded-full bg-[#2e2e31]"
            />
            <div className="relative aspect-[16/10] overflow-hidden bg-[#141311]">
              <Image
                src="/work/portfolio-cover.jpg"
                alt="Portfolio cover on dark, grainy film with a warm light leak in the corner: Roksana Skiba, PORTFOLIO, 2026, UX/UI designer and web developer, selected work 2024 to 2026"
                fill
                sizes="(min-width: 900px) 672px, 80vw"
                loading="eager"
                fetchPriority="high"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 anim-screen-off bg-black opacity-0" />
            </div>
          </div>
        </div>
        <div className="relative h-[clamp(9px,2vw,16px)] w-full rounded-t-[2px] rounded-b-[12px] bg-[#b4b4b9]">
          <span
            aria-hidden
            className="absolute top-0 left-1/2 h-[clamp(3px,0.75vw,6px)] w-[16%] -translate-x-1/2 rounded-b-[7px] bg-[#8c8c91]"
          />
        </div>
      </figure>
    </section>
  );
}
