import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useIsMobile } from "@/hooks/use-mobile";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Interactive particle field rendered behind all content. */
export default function ParticleBackground() {
  const [ready, setReady] = useState(false);
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let active = true;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      background: { color: "transparent" },
      interactivity: {
        events: {
          onHover: { enable: !isMobile && !reducedMotion, mode: "grab" },
          onClick: { enable: !reducedMotion, mode: "push" },
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.35 } },
          push: { quantity: 2 },
        },
      },
      particles: {
        color: { value: ["#a78bfa", "#22d3ee", "#60a5fa"] },
        links: {
          color: "#8b5cf6",
          distance: isMobile ? 100 : 140,
          enable: true,
          opacity: 0.16,
          width: 1,
        },
        move: {
          enable: !reducedMotion,
          speed: isMobile ? 0.3 : 0.55,
          outModes: { default: "bounce" as const },
        },
        number: {
          value: isMobile ? 28 : 70,
          density: { enable: true, width: 1400, height: 900 },
        },
        opacity: { value: { min: 0.15, max: 0.5 } },
        shape: { type: "circle" },
        size: { value: { min: 0.6, max: 2.2 } },
      },
    }),
    [isMobile, reducedMotion],
  );

  if (!ready) return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <div className="pointer-events-auto h-full w-full">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <Particles id="tsparticles" options={options as any} className="h-full w-full" />
      </div>
    </div>
  );
}
