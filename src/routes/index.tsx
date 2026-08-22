import { lazy, Suspense } from "react";
import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { portfolioConfig, socialLinks } from "@/config/portfolio";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Articles from "@/components/Articles";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";

const ParticleBackground = lazy(() => import("@/components/ParticleBackground"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: portfolioConfig.seo.title },
      { name: "description", content: portfolioConfig.seo.description },
      { property: "og:title", content: portfolioConfig.seo.title },
      { property: "og:description", content: portfolioConfig.seo.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: portfolioConfig.seo.title },
      { name: "twitter:description", content: portfolioConfig.seo.description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: portfolioConfig.name,
          jobTitle: portfolioConfig.role,
          email: `mailto:${portfolioConfig.email}`,
          sameAs: [socialLinks.github, socialLinks.linkedin, socialLinks.twitter],
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <ClientOnly fallback={null}>
        <LoadingScreen />
        <CustomCursor />
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>
      </ClientOnly>

      <Navbar />

      <motion.main
        initial={{ opacity: 0, scale: 0.995 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        id="main"
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Articles />
        <CTA />
        <Contact />
      </motion.main>

      <Footer />
    </>
  );
}
