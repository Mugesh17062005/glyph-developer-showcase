import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import GradientBlobs from "./GradientBlobs";
import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="relative">
      <div className="section-shell">
        <div className="glass grain relative overflow-hidden rounded-[2rem] px-6 py-20 text-center sm:px-14">
          <GradientBlobs />
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="absolute h-16 w-16 rounded-2xl border border-border"
              style={{ left: `${12 + i * 32}%`, top: `${18 + i * 20}%` }}
              animate={{ rotate: [0, 180, 360], y: [0, -18, 0], opacity: [0.25, 0.5, 0.25] }}
              transition={{ duration: 18 + i * 4, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
          <Reveal className="relative z-10">
            <h2 className="mx-auto max-w-3xl text-3xl font-semibold sm:text-5xl">
              <span className="gradient-text">Let's Build Something Amazing</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              I'm always interested in building meaningful products, solving challenging problems
              and collaborating on exciting ideas.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <MagneticButton
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Start a Conversation <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href={portfolioConfig.resume} download variant="ghost">
                <FileDown className="h-4 w-4" /> Download Resume
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
