import { skillGroups } from "@/data/skills";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="container-page section-y">
      <FadeIn>
        <SectionHeading id="skills-title" eyebrow="Toolbox" title="Skills" />
      </FadeIn>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <FadeIn key={group.title} delay={i * 0.08} className="h-full">
            <div className="h-full rounded-card border border-border bg-surface p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <h3 className="text-[17px] font-semibold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-background px-3 py-1 text-[14px] text-text"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
