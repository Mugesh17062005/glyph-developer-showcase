import { motion } from "framer-motion";
import { timeline } from "@/data/experience";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="05 — Journey"
          title="Experience & Education"
          subtitle="Placeholder timeline — replace the entries in the data file with your real history."
        />

        <ol className="relative grid gap-6 md:grid-cols-3">
          {timeline.map((entry, i) => (
            <motion.li
              key={entry.year + entry.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="glass relative overflow-hidden rounded-3xl p-6 transition-shadow hover:shadow-[var(--glow-primary)]"
            >
              <span className="absolute inset-x-0 top-0 h-px [background:var(--gradient-brand)]" />
              <span className="font-display text-4xl font-bold text-muted-foreground/40">
                {entry.year}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{entry.title}</h3>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan">{entry.type}</p>
              <p className="mt-1 text-sm text-muted-foreground">{entry.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {entry.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
