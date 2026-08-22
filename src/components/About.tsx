import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Compass, Code2, User } from "lucide-react";
import { aboutContent, stats } from "@/config/portfolio";
import { timeline } from "@/data/experience";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || value === 0) return;
    let frame = 0;
    const total = 40;
    const id = window.setInterval(() => {
      frame += 1;
      setDisplay(Math.round((value * frame) / total));
      if (frame >= total) window.clearInterval(id);
    }, 22);
    return () => window.clearInterval(id);
  }, [inView, value]);

  return (
    <span ref={ref} className="gradient-text text-3xl font-bold sm:text-4xl">
      {display}
      {suffix}
    </span>
  );
}

const facts = [
  { Icon: User, label: "Status", value: aboutContent.status },
  { Icon: GraduationCap, label: "Education", value: aboutContent.education },
  { Icon: Compass, label: "Interests", value: aboutContent.interests },
  { Icon: Code2, label: "Philosophy", value: aboutContent.philosophy },
];

export default function About() {
  return (
    <section id="about" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="01 — Profile"
          title="About Me"
          subtitle={aboutContent.personal}
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative">
            <div className="glass relative overflow-hidden rounded-3xl p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-primary/25 blur-3xl" />
              <motion.div
                animate={{ rotate: [0, 6, -4, 0], y: [0, -10, 4, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                className="relative mx-auto flex h-44 w-44 items-center justify-center rounded-[2rem] border border-border [background:var(--gradient-brand)] opacity-90"
              >
                <span className="font-display text-5xl font-bold text-primary-foreground">
                  {aboutContent.status.slice(0, 0) || ""}
                  {"</>"}
                </span>
              </motion.div>
              <dl className="mt-8 grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-border p-4 text-center">
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <Counter value={s.value} suffix={s.suffix} />
                      <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="space-y-4">
            {facts.map(({ Icon, label, value }, i) => (
              <Reveal key={label} delay={i * 0.08}>
                <div className="glass group flex gap-4 rounded-2xl p-5 transition-shadow hover:shadow-[var(--glow-cyan)]">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-cyan transition-transform group-hover:scale-110">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                      {label}
                    </p>
                    <p className="mt-1 leading-relaxed">{value}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Animated milestone timeline */}
        <div className="mt-20">
          <Reveal>
            <h3 className="font-display text-2xl font-semibold">Milestones</h3>
          </Reveal>
          <ol className="relative mt-8 space-y-8 border-l border-border pl-6">
            <motion.span
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              style={{ originY: 0 }}
              className="absolute -left-px top-0 h-full w-px [background:var(--gradient-brand)]"
              aria-hidden="true"
            />
            {timeline.map((entry, i) => (
              <li key={entry.year + entry.title}>
                <Reveal delay={i * 0.1}>
                  <div className="glass relative rounded-2xl p-5">
                    <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full [background:var(--gradient-brand)]" />
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-sm text-cyan">{entry.year}</span>
                      <span className="rounded-full border border-border px-3 py-0.5 text-[11px] text-muted-foreground">
                        {entry.type}
                      </span>
                    </div>
                    <h4 className="mt-2 text-lg font-semibold">{entry.title}</h4>
                    <p className="text-sm text-muted-foreground">{entry.subtitle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {entry.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
