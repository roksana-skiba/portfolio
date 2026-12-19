import { experience } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceList() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-site scroll-mt-6 px-gutter pb-[120px]"
    >
      <SectionHeading id="experience-title" title="Experience" index="(04)" className="mb-2" />
      <ul className="border-b border-line">
        {experience.map((item) => (
          <li
            key={`${item.role}-${item.years}`}
            className="grid gap-x-6 gap-y-1.5 border-t border-line py-[22px] md:grid-cols-[150px_minmax(0,1.2fr)_minmax(0,1fr)] md:items-baseline lg:grid-cols-[150px_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.5fr)]"
          >
            <span className="label">{item.years}</span>
            <span className="font-medium">{item.role}</span>
            <span className="text-muted">{item.place}</span>
            <span className="text-[#c9c9c4] md:col-start-2 lg:col-start-auto">
              {"highlight" in item.result ? (
                <span className="text-accent">{item.result.highlight} </span>
              ) : null}
              {item.result.text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
