import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
}) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.35em] text-cyan">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle ? <p className="mt-4 text-base leading-relaxed text-muted-foreground">{subtitle}</p> : null}
    </Reveal>
  );
}
