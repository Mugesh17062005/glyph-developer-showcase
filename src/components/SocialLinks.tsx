import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Twitter, Mail } from "lucide-react";
import { socialLinks } from "@/config/portfolio";
import { cn } from "@/lib/utils";

const items = [
  { key: "github", label: "GitHub", Icon: Github, href: socialLinks.github },
  { key: "linkedin", label: "LinkedIn", Icon: Linkedin, href: socialLinks.linkedin },
  { key: "instagram", label: "Instagram", Icon: Instagram, href: socialLinks.instagram },
  { key: "twitter", label: "Twitter / X", Icon: Twitter, href: socialLinks.twitter },
  { key: "email", label: "Email", Icon: Mail, href: `mailto:${socialLinks.email}` },
];

export default function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      {items.map(({ key, label, Icon, href }, i) => (
        <li key={key}>
          <motion.a
            href={href}
            title={label}
            aria-label={label}
            target={key === "email" ? undefined : "_blank"}
            rel="noreferrer noopener"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.06 }}
            whileHover={{ scale: 1.12, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="glass group flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground hover:shadow-[var(--glow-primary)]"
          >
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </motion.a>
        </li>
      ))}
    </ul>
  );
}
