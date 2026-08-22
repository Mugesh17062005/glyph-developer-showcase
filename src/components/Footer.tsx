import { motion } from "framer-motion";
import { FileDown } from "lucide-react";
import { navItems, portfolioConfig } from "@/config/portfolio";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="relative">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="h-px w-full [background:var(--gradient-brand)]"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold">
            <span className="gradient-text">{portfolioConfig.name}</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">{portfolioConfig.tagline}</p>
          <a
            href={portfolioConfig.resume}
            download
            className="glass mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs"
          >
            <FileDown className="h-3.5 w-3.5" /> Download Resume
          </a>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Navigate
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Elsewhere
          </p>
          <SocialLinks className="mt-4" />
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-border px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {portfolioConfig.name}. All rights reserved.
        </p>
        <p>Designed & Built with React</p>
      </div>
    </footer>
  );
}
