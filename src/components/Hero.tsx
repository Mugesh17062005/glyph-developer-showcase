import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, FileDown, Mail } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useIsMobile } from "@/hooks/use-mobile";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import GradientBlobs from "./GradientBlobs";
import MagneticButton from "./MagneticButton";
import SocialLinks from "./SocialLinks";

const Hero3D = lazy(() => import("./Hero3D"));

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-40 w-40 animate-pulse rounded-full bg-primary/20 blur-2xl" />
    </div>
  );
}

export default function Hero() {
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();

  return (
    <section id="home" className="relative grain min-h-screen overflow-hidden pt-28 md:pt-24">
      <GradientBlobs />
      <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
          <motion.p
            variants={item}
            className="font-mono text-xs uppercase tracking-[0.4em] text-cyan"
          >
            {portfolioConfig.intro}
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-4 text-4xl font-bold leading-[1.05] sm:text-6xl xl:text-7xl"
          >
            <span className="gradient-text">{portfolioConfig.name}</span>
          </motion.h1>
          <motion.h2
            variants={item}
            className="mt-3 text-lg font-medium text-muted-foreground sm:text-2xl"
          >
            {portfolioConfig.role}
          </motion.h2>
          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            {portfolioConfig.tagline} {portfolioConfig.description}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <MagneticButton
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href={portfolioConfig.resume} download variant="ghost">
              <FileDown className="h-4 w-4" /> Download Resume
            </MagneticButton>
            <MagneticButton href={`mailto:${portfolioConfig.email}`} variant="ghost">
              <Mail className="h-4 w-4" /> Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div variants={item} className="mt-10">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <div className="relative h-[320px] w-full sm:h-[420px] lg:h-[560px]" data-cursor="card">
          <ClientOnly fallback={<SceneFallback />}>
            <Suspense fallback={<SceneFallback />}>
              <Hero3D reduced={reduced} isMobile={isMobile} />
            </Suspense>
          </ClientOnly>
        </div>
      </div>
    </section>
  );
}
