import { workProcess } from "@/content/site";

export function ProcessSteps() {
  return (
    <section aria-labelledby="process-title" className="mx-auto max-w-site px-gutter pb-[140px]">
      <h2 id="process-title" className="mb-7 label">
        (03) How I work
      </h2>
      <ol className="grid grid-cols-2 gap-y-8 border-t border-line sm:grid-cols-3 lg:grid-cols-6 lg:gap-y-0">
        {workProcess.map((item, i) => {
          const last = i === workProcess.length - 1;
          return (
            <li key={item.step} className="pt-[22px] pr-4">
              <div
                className={`display text-[clamp(1.6rem,2.8vw,2.5rem)] leading-none whitespace-nowrap ${last ? "text-accent" : ""}`}
              >
                {item.step}
                {last ? null : (
                  <span aria-hidden className="text-accent">
                    {" "}
                    →
                  </span>
                )}
              </div>
              <p className="mt-3.5 font-mono text-xs leading-relaxed text-muted">{item.note}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
