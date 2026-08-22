import { motion } from "framer-motion";

/** Slow-moving blurred gradient blobs used behind the hero and CTA. */
export default function GradientBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute -left-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-violet/25 blur-[120px]"
        animate={{ x: [0, 160, 40, 0], y: [0, 80, 160, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 top-1/4 h-[24rem] w-[24rem] rounded-full bg-accent/20 blur-[130px]"
        animate={{ x: [0, -120, -40, 0], y: [0, 140, 240, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-[22rem] w-[22rem] rounded-full bg-cyan/15 blur-[140px]"
        animate={{ scale: [1, 1.25, 0.9, 1], opacity: [0.5, 0.8, 0.4, 0.5] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
