import type { Metadata } from "next";
import { portfolioEntries, getPortfolioFilters } from "@/lib/portfolio";
import { portfolioMetadata } from "@/lib/seo";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";

export const metadata: Metadata = portfolioMetadata;

export default function PortfolioPage() {
  const filters = getPortfolioFilters();
  const cases = portfolioEntries.map((entry) => entry.meta);
  return (
    <div className="space-y-24">
      <Section background="muted" className="space-y-6">
        <Reveal>
          <h1 className="font-display text-4xl text-ivory">Projekte, die performen</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-2xl text-sm text-slate-300">
            Ein Auszug unserer Projekte aus Web, SEO, Reservierungssystemen und Fuhrpark-Lösungen. Weitere Cases zeigen wir gerne im persönlichen Gespräch.
          </p>
        </Reveal>
      </Section>
      <Section background="sheen">
        <PortfolioShowcase entries={cases} categories={filters} />
      </Section>
    </div>
  );
}
