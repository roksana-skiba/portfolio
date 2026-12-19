import Image from "next/image";

/** Headline + laptop whose lid opens to show the portfolio cover. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden px-gutter pt-[clamp(6.5rem,7vw,6.2rem)] pb-12 lg:pb-8"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[url(/textures/topo.svg)] bg-cover bg-center opacity-[0.13]"
      />

      <h1
        id="hero-title"
        className="relative z-[1] text-center display text-[clamp(2.5rem,11.25vw,10.125rem)] leading-[0.913]"
      >
        <span className="block anim-up [animation-delay:150ms]">I design it.</span>
        <span className="block anim-up [animation-delay:300ms]">
          Then I build it<span className="text-accent">.</span>
        </span>
      </h1>

      <figure
        aria-label="Laptop showing my portfolio cover"
        className="relative z-[2] mx-auto mt-[clamp(1.5rem,2.3vw,2.6rem)] flex w-full max-w-[800px] anim-up flex-col items-center [animation-delay:600ms]"
      >
        <div className="w-[87.5%] anim-lid rounded-t-[clamp(12px,2.75vw,22px)] bg-[#4a4a4d] px-[3px] pt-[3px]">
          <div className="relative rounded-t-[clamp(10px,2.4vw,19px)] bg-[#151517] px-[clamp(7px,1.75vw,14px)] pt-[clamp(7px,1.75vw,14px)] pb-[clamp(9px,2.25vw,18px)]">
            <span
              aria-hidden
              className="absolute top-[clamp(2px,0.6vw,5px)] left-1/2 size-[5px] -translate-x-1/2 rounded-full bg-[#2e2e31]"
            />
            <div className="relative aspect-[16/10] overflow-hidden bg-[#f3f2ee]">
              <Image
                src="/work/portfolio-cover.png"
                alt="Portfolio cover: PORTFOLIO, Roksana Skiba, UX/UI design and web development, selected work 2024 to 2026"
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
