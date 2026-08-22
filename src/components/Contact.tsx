import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Mail, Send, MapPin } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

const contactEmail = portfolioConfig.email;

type Status = "idle" | "error" | "fallback";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  /**
   * No email service is connected yet, so we never claim a message was sent.
   * The form opens the user's mail client with the composed message; swap this
   * handler for an API call once an email provider is configured.
   */
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }
    const body = `From: ${form.name} (${form.email})\n\n${form.message}`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      form.subject || "Portfolio enquiry",
    )}&body=${encodeURIComponent(body)}`;
    setStatus("fallback");
  };

  const field =
    "w-full rounded-2xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground/60 focus:shadow-[var(--glow-primary)]";

  return (
    <section id="contact" className="relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="06 — Contact"
          title="Let's Connect"
          subtitle="Have a role, a project or an idea in mind? Send a message and I'll get back to you."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <Reveal className="space-y-4">
            <div className="glass rounded-3xl p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                Email
              </p>
              <p className="mt-2 break-all text-lg">{contactEmail}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center gap-2 rounded-full [background:var(--gradient-brand)] px-5 py-2.5 text-sm font-medium text-primary-foreground"
                >
                  <Mail className="h-4 w-4" /> Email Me
                </a>
                <button
                  onClick={copyEmail}
                  className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
                >
                  {copied ? <Check className="h-4 w-4 text-cyan" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Email copied!" : "Copy email"}
                </button>
              </div>
              <AnimatePresence>
                {copied && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 text-xs text-cyan"
                    role="status"
                  >
                    Copied to clipboard.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="glass rounded-3xl p-6">
              <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-cyan" aria-hidden="true" />
                {portfolioConfig.location}
              </p>
              <div className="mt-5">
                <SocialLinks />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="glass space-y-4 rounded-3xl p-6 sm:p-8" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs text-muted-foreground">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className={field}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className={field}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="mb-1.5 block text-xs text-muted-foreground">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  className={field}
                  placeholder="What is this about?"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className={field}
                  placeholder="Tell me about your idea…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full [background:var(--gradient-brand)] px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--glow-primary)] sm:w-auto"
              >
                <Send className="h-4 w-4" /> Send Message
              </motion.button>

              <p aria-live="polite" className="text-xs">
                {status === "error" && (
                  <span className="text-destructive">
                    Please fill in your name, email and message.
                  </span>
                )}
                {status === "fallback" && (
                  <span className="text-muted-foreground">
                    No email service is connected yet, so your mail app was opened with this
                    message — nothing was sent automatically.
                  </span>
                )}
                {status === "idle" && (
                  <span className="text-muted-foreground">
                    This form is not wired to an email service yet; submitting opens your mail
                    client.
                  </span>
                )}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
