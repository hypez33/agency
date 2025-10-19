import Image from "next/image";
import Link from "next/link";
import { homeMetadata } from "@/lib/seo";
import { portfolioEntries, getPortfolioFilters } from "@/lib/portfolio";
import { workflowSteps } from "@/lib/data";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { TrustMarquee } from "@/components/TrustMarquee";
import { FeatureCards } from "@/components/FeatureCards";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";
import { Testimonials } from "@/components/Testimonials";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Reveal } from "@/components/Reveal";
import { Parallax } from "@/components/Parallax";
import { Metadata } from "next";
import { ContactCtaButton } from "@/components/ContactCtaButton";

export const metadata: Metadata = homeMetadata;

export default function Page() {
  const filters = getPortfolioFilters();
  const cases = portfolioEntries.map((entry) => entry.meta);

  return (
    <div className="space-y-32">
      <Hero />

      <Section background="muted" className="mt-16">
        <div className="space-y-6">
          <Reveal variant="fade">
            <p className="text-xs uppercase tracking-[0.4em] text-gold">Trusted By</p>
          </Reveal>
          <TrustMarquee />
        </div>
      </Section>

      <Section id="leistungen" title="Leistungen" background="none">
        <div className="mb-10 flex flex-col gap-4">
          <Reveal>
            <h2 className="font-display text-4xl text-ivory">High-End Experiences mit messbarem ROI</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-2xl text-sm text-slate-300">
              Wir verbinden Markenführung, Performance Marketing und skalierbare Software zu Funnel-orientierten Systemen – von der ersten Berührung bis zur wiederkehrenden Kundschaft.
            </p>
          </Reveal>
        </div>
        <FeatureCards />
      </Section>

      <Section id="portfolio" background="sheen" className="space-y-12">
        <PortfolioShowcase entries={cases} categories={filters} />
        <div className="flex justify-end">
          <Link
            href="/portfolio"
            className="focus-ring inline-flex items-center gap-3 rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-slate-200 transition hover:border-gold hover:text-gold"
          >
            Alle Projekte ansehen
          </Link>
        </div>
      </Section>

      <Section id="workflow" className="lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-16" background="none">
        <div className="space-y-6 lg:sticky lg:top-24">
          <Reveal variant="slide">
            <p className="text-xs uppercase tracking-[0.4em] text-gold">So arbeiten wir</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl text-ivory">Strategie, Design & Delivery verzahnt</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-sm text-slate-300">
              Unser Team vereint Strategie, UX, Entwicklung und Growth in einem interdisziplinären Squad – mit klaren Übergaben und Transparenz auf jedem Meilenstein.
            </p>
          </Reveal>
        </div>
        <div className="space-y-6">
          {workflowSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.1}>
              <div className="rounded-3xl border border-white/5 bg-slate-950/70 p-6">
                <span className="text-xs uppercase tracking-[0.4em] text-gold">Step {index + 1}</span>
                <h3 className="mt-3 font-display text-2xl text-ivory">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="testimonials" background="muted">
        <div className="space-y-8">
          <Reveal>
            <h2 className="font-display text-4xl text-ivory">Statement statt Buzzword</h2>
          </Reveal>
          <Testimonials />
        </div>
      </Section>

      <Section id="faq" background="none">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <Reveal>
              <h2 className="font-display text-4xl text-ivory">Häufige Fragen</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-sm text-slate-300">
                Transparenz ist unser Standard. Falls Ihre Frage hier nicht beantwortet wird, melden Sie sich direkt – wir liefern klare Antworten.
              </p>
            </Reveal>
          </div>
          <FAQAccordion />
        </div>
      </Section>

      <Section background="sheen" className="overflow-hidden">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <Reveal>
              <h2 className="font-display text-4xl text-ivory">Ihr Projekt verdient bessere Zahlen</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-sm text-slate-300">
                Lassen Sie uns über Ihre Ziele sprechen. Wir prüfen kostenlos Ihr bestehendes Setup und entwerfen einen klaren Plan für die nächsten 90 Tage.
              </p>
            </Reveal>
          <Reveal delay={0.15}>
            <ContactCtaButton label="Strategy Call buchen" />
          </Reveal>
          </div>
          <Parallax strength={28}>
            <div className="relative h-72 overflow-hidden rounded-3xl border border-white/10">
              <Image
                src="/platzhalter/kontakt_banner.jpg"
                alt="Kontakt"
                fill
                sizes="(max-width:1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </Parallax>
        </div>
      </Section>
    </div>
  );
}
