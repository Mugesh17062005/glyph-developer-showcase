import { useMemo, useState } from "react";
import { AnimatePresence, motion, LayoutGroup } from "framer-motion";
import { projectCategories, projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="03 — Work"
          title="Featured Projects"
          subtitle="A selection of things I've built. Open a case study for the full breakdown."
        />

        <Reveal>
          <div role="tablist" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
            {projectCategories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={cn(
                  "relative rounded-full border border-border px-4 py-2 text-sm transition-colors",
                  filter === c ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {filter === c && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full [background:var(--gradient-brand)]"
                    transition={{ type: "spring", stiffness: 340, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{c}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <LayoutGroup>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((p) => (
                <ProjectCard key={p.id} project={p} onOpen={setSelected} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
