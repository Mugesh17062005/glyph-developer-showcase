import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Github, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

const blocks = (p: Project) => [
  { title: "Overview", body: p.details.overview },
  { title: "Problem", body: p.details.problem },
  { title: "Solution", body: p.details.solution },
  { title: "Architecture", body: p.details.architecture },
  { title: "Challenges", body: p.details.challenges },
  { title: "Results", body: p.details.results },
];

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-background/80 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative my-8 w-full max-w-3xl rounded-3xl p-6 sm:p-10"
          >
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors hover:bg-secondary"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">
              {project.category} · {project.year}
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold">{project.title}</h3>
            <p className="mt-2 text-muted-foreground">{project.description}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li key={t} className="rounded-full border border-border px-3 py-1 font-mono text-[11px]">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {blocks(project).map((b, i) => (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i }}
                >
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    {b.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed">{b.body}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                Features
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm">
                {project.details.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full [background:var(--gradient-brand)]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full [background:var(--gradient-brand)] px-5 py-2.5 text-sm font-medium text-primary-foreground"
              >
                <ExternalLink className="h-4 w-4" /> Live Demo
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer noopener"
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
