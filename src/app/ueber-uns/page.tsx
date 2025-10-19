import type { Metadata } from "next";
import Image from "next/image";
import { aboutMetadata } from "@/lib/seo";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Parallax } from "@/components/Parallax";
import { TrustMarquee } from "@/components/TrustMarquee";
import { ContactCtaButton } from "@/components/ContactCtaButton";

export const metadata: Metadata = aboutMetadata;

const teamMembers = [
  {
    name: "Lea Schneider",
    role: "Managing Director",
    focus: "Strategie & Positionierung",
    image: "/platzhalter/team1.jpg",
  },
  {
    name: "Halim Yilmaz",
    role: "Head of Design",
    focus: "UX/UI & Motion",
    image: "/platzhalter/team2.jpg",
  },
  {
    name: "Mara Klose",
    role: "Lead Engineer",
    focus: "Full-Stack & Integrationen",
    image: "/platzhalter/team3.jpg",
  },
];

const milestones = [
  {
    year: "2016",
    title: "Gründung in Ladenburg",
    description: "Start als Boutique-Studio für Webdesign & Conversion-Optimierung.",
  },
  {
    year: "2019",
    title: "Expansion in SEO & Automation",
    description: "Aufbau eines spezialisierten Teams für Search, Data & Automatisierung.",
  },
  {
    year: "2021",
    title: "Launch Fuhrpark-SaaS",
    description: "Erstes SaaS-Produkt für europaweites Flottenmanagement.",
  },
  {
    year: "2024",
    title: "Trusted Growth Partner",
    description: "Heute betreuen wir Premium-Marken aus DACH & EU mit maßgeschneiderten Growth-Programmen.",
  },
];

const values = [
  {
    title: "Messbare Wirkung",
    description: "Jedes Konzept wird mit KPIs hinterlegt und iterativ gemessen.",
  },
  {
    title: "Premium-Experience",
    description: "Wir gestalten edle Experiences mit Blick auf Performance & Brand.",
  },
  {
    title: "Transparente Zusammenarbeit",
    description: "Weekly Syncs, geteilte Dashboards, Entscheidungen auf Augenhöhe.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-32">
      <Section background="muted" className="space-y-6">
        <Reveal>
          <h1 className="font-display text-4xl text-ivory">Wir sind Sicko Media</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-2xl text-sm text-slate-300">
            Ein interdisziplinäres Team aus Strategie, Design und Engineering. Wir bauen digitale Experiences, die Wertschöpfung und Markenwirkung vereinen.
          </p>
        </Reveal>
        <TrustMarquee />
      </Section>

      <Section background="none" className="space-y-10">
        <Reveal>
          <h2 className="font-display text-3xl text-ivory">Leadership Team</h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.1}>
              <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
                <div className="relative h-64 overflow-hidden rounded-2xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 space-y-1">
                  <p className="font-semibold text-ivory">{member.name}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-gold">{member.role}</p>
                  <p className="text-sm text-slate-400">{member.focus}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section background="sheen" className="lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div className="space-y-4 lg:sticky lg:top-24">
          <Reveal>
            <h2 className="font-display text-3xl text-ivory">Unsere Timeline</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm text-slate-300">
              Wachstum mit Strategie: Wir erweitern unser Leistungsportfolio nur, wenn es messbaren Mehrwert liefert.
            </p>
          </Reveal>
        </div>
        <div className="relative border-l border-white/10 pl-8">
          {milestones.map((milestone, index) => (
            <Reveal key={milestone.year} delay={index * 0.1}>
              <div className="relative mb-10 pl-8 last:mb-0">
                <span className="absolute -left-[35px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-gold/70 bg-slate-950 text-xs text-gold">
                  {milestone.year}
                </span>
                <h3 className="font-display text-2xl text-ivory">{milestone.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{milestone.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section background="muted" className="space-y-6">
        <Reveal>
          <h2 className="font-display text-3xl text-ivory">Werte & Arbeitsweise</h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <Reveal key={value.title}>
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-elevated">
                <h3 className="text-xl text-gold">{value.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{value.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section background="sheen" className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-4">
          <Reveal>
            <h2 className="font-display text-3xl text-ivory">Lernen Sie uns kennen</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm text-slate-300">
              Wir zeigen Ihnen gerne, wie Sicko Media Projekte führt – vom Kick-off bis zum Growth-Retainer.
            </p>
          </Reveal>
          <ContactCtaButton label="Kennlern-Call vereinbaren" />
        </div>
        <Parallax strength={24}>
          <div className="relative h-72 overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="/platzhalter/team_office.jpg"
              alt="Team im Office"
              fill
              sizes="(max-width:1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </Parallax>
      </Section>
    </div>
  );
}
