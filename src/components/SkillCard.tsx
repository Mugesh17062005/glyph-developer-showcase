import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { Skill } from "@/data/skills";

export default function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="glass group relative overflow-hidden rounded-2xl p-5 transition-shadow hover:shadow-[var(--glow-primary)]"
    >
      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(120px_circle_at_50%_0%,oklch(0.66_0.19_297/22%),transparent_70%)]" />
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border text-violet transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
        <Sparkles className="h-4 w-4" aria-hidden="true" />
      </span>
      <h4 className="relative mt-4 font-display text-base font-semibold">{skill.name}</h4>
      <p className="relative mt-1 text-sm text-muted-foreground">{skill.description}</p>
      {skill.level ? (
        <p className="relative mt-2 font-mono text-[11px] uppercase tracking-widest text-cyan">
          {skill.level}
        </p>
      ) : null}
    </motion.li>
  );
}
