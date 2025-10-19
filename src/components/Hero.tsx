"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/MagneticButton";
import { Parallax } from "@/components/Parallax";
import { NumberCounter } from "@/components/NumberCounter";
import { Reveal } from "@/components/Reveal";
import { useModal } from "@/providers/modal-provider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const headline = [
  "Sicko",
  "Media",
  "verwandelt",
  "digitale",
  "Berührungspunkte",
  "in",
  "Leads",
];

const microcopy = "Boutique-Agentur für Premium-Websites, SEO und maßgeschneiderte Systeme.";
const heroEase = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { open } = useModal();
  const prefersReduce = usePrefersReducedMotion();

  return (
    <section className="relative overflow-hidden rounded-5xl border border-white/10 bg-slate-950/70 px-6 pb-24 pt-32 sm:px-10 lg:px-16">
      <Parallax strength={36} className="absolute inset-0 h-full w-full">
        <Image
          src="/platzhalter/hero.jpg"
          alt="Luxuriöses Hero-Bild"
          fill
          priority
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
        />
      </Parallax>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/90" aria-hidden />

      <div className="relative z-10 grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">
            LEAD-GENERIERUNG · SEO · SYSTEME
          </p>
          <h1 className="font-display text-4xl leading-tight sm:text-6xl">
            {headline.map((word, index) => (
              <motion.span
                key={word + index}
                className="inline-block whitespace-nowrap pr-2"
                initial={prefersReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                animate={prefersReduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ delay: prefersReduce ? 0 : index * 0.08, duration: 0.6, ease: heroEase }}
              >
                <span className={word === "Sicko" ? "relative inline-block" : ""}>
                  {word}
                  {word === "Sicko" ? (
                    <span className="pointer-events-none absolute inset-x-0 top-1/2 h-1/2 -translate-y-1/2 bg-gold-sheen" aria-hidden />
                  ) : null}
                </span>
              </motion.span>
            ))}
          </h1>
          <Reveal variant="slide">
            <p className="max-w-xl text-base text-slate-200 sm:text-lg">
              {microcopy}
            </p>
          </Reveal>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton onClick={() => open("contact")}>Projekt anfragen</MagneticButton>
            <MagneticButton
              className="border-white/10 bg-transparent text-slate-200 hover:border-gold hover:text-gold"
              onClick={() => open("login")}
            >
              Kunden-Login
            </MagneticButton>
          </div>
          <div className="grid gap-6 pt-6 sm:grid-cols-3">
            <Reveal>
              <div className="space-y-2">
                <NumberCounter value={120} prefix="+" />
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Projekte seit 2016</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-2">
                <NumberCounter value={46} prefix="+" />
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Aktive SEO-Strategien</p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="space-y-2">
                <NumberCounter value={98} suffix="%" />
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Zufriedenheit nach Launch</p>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="relative hidden rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-elevated lg:block">
          <Reveal variant="clip">
            <p className="text-xs uppercase tracking-[0.4em] text-gold">Unsere Methodik</p>
            <ul className="mt-6 space-y-5 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gold" aria-hidden />
                Tiefes Research & Positionierungssprints
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gold" aria-hidden />
                Premium UX/UI mit konversionsstarken Flows
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gold" aria-hidden />
                Technische Exzellenz & datengetriebene Iteration
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gold" aria-hidden />
                Übergabe inkl. Enablement & Growth-Plan
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
      {!prefersReduce ? <ParticlesLayer /> : null}
    </section>
  );
}

function ParticlesLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 32 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute block h-1 w-1 rounded-full bg-gold/60"
          style={{
            top: `${(index * 37) % 100}%`,
            left: `${(index * 53) % 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            y: [0, -12 - (index % 5) * 6],
          }}
          transition={{
            duration: 6 + (index % 4),
            repeat: Number.POSITIVE_INFINITY,
            delay: (index % 8) * 0.3,
          }}
        />
      ))}
    </div>
  );
}
