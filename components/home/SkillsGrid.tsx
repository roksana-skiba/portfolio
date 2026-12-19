import { skills } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SkillsGrid() {
  return (
    <section aria-labelledby="skills-title" className="mx-auto max-w-site px-gutter pb-[140px]">
      <SectionHeading id="skills-title" title="Skills" index="(05)" className="mb-10" />
      <div className="grid grid-cols-2 gap-6 text-[15px] leading-[1.9] sm:grid-cols-4 lg:grid-cols-7">
        {skills.map((group, i) => (
          <div key={group.group}>
            <h3
              className={`mb-3 border-t pt-3 font-mono text-xs ${i === 0 ? "border-accent text-accent" : "border-[#3a3a38] text-muted"}`}
            >
              {group.group}
            </h3>
            <ul>
              {group.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
