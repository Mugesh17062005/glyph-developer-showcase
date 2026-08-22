import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio";

/** Brief animated intro shown on first paint. */
export default function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setDone(true), reduced ? 200 : 1400);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="gradient-text font-display text-5xl font-bold tracking-tight"
          >
            {portfolioConfig.initials}
          </motion.span>
          <div className="mt-6 h-px w-40 overflow-hidden bg-border">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="h-full w-full [background:var(--gradient-brand)]"
            />
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
            Loading
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
