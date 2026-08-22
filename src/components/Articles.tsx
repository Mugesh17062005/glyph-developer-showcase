import { motion } from "framer-motion";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { articles, allArticlesUrl } from "@/data/articles";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Articles() {
  return (
    <section id="articles" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="04 — Writing"
          title="Featured Articles"
          subtitle="Notes on engineering, problem solving and the things I learn while building."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <motion.article
              key={a.id}
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="glass group relative flex flex-col overflow-hidden rounded-3xl transition-shadow hover:shadow-[var(--glow-cyan)]"
            >
              <div className="relative aspect-16/9 overflow-hidden bg-surface">
                <img
                  src={a.image}
                  alt={a.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
                  }}
                />
                <span className="absolute left-4 top-4 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] backdrop-blur">
                  {a.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {a.description}
                </p>
                <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" /> {a.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {a.readingTime}
                  </span>
                </div>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-5 inline-flex items-center gap-2 text-sm text-cyan"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-10">
          <a
            href={allArticlesUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm transition-shadow hover:shadow-[var(--glow-primary)]"
          >
            View All Articles <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
