import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  download?: boolean;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-shadow will-change-transform";

const variants = {
  primary:
    "text-primary-foreground [background:var(--gradient-brand)] shadow-[var(--glow-primary)] hover:shadow-[0_0_0_1px_oklch(0.66_0.19_297/45%),0_24px_60px_-18px_oklch(0.66_0.19_297/75%)]",
  ghost: "glass text-foreground hover:shadow-[var(--glow-cyan)]",
};

/** Button/link with a subtle magnetic pull toward the cursor. */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  download,
  external,
  className,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.18,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.18,
    });
  };

  const inner = <span className="inline-flex items-center gap-2">{children}</span>;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          download={download}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer noopener" : undefined}
          className={cn(base, variants[variant], className)}
        >
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} aria-label={ariaLabel} className={cn(base, variants[variant], className)}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
