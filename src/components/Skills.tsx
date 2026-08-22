import { skillCategories } from "@/data/skills";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SkillCard from "./SkillCard";

export default function Skills() {
  return (
    <section id="skills" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="02 — Toolkit"
          title="Skills & Technologies"
          subtitle="The languages, frameworks and concepts I use to take an idea from prototype to production."
        />

        <div className="space-y-12">
          {skillCategories.map((group, gi) => (
            <div key={group.category}>
              <Reveal delay={gi * 0.05}>
                <div className="mb-5 flex items-center gap-4">
                  <h3 className="font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground">
                    {group.category}
                  </h3>
                  <span className="h-px flex-1 [background:linear-gradient(90deg,var(--border),transparent)]" />
                </div>
              </Reveal>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.skills.map((skill, i) => (
                  <SkillCard key={skill.name} skill={skill} index={i} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
