import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { servicesMetadata } from "@/lib/seo";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Parallax } from "@/components/Parallax";
import { NumberCounter } from "@/components/NumberCounter";
import { ContactCtaButton } from "@/components/ContactCtaButton";

export const metadata: Metadata = servicesMetadata;

const services = [
  {
    id: "web",
    title: "Webseiten, die Leads lieben",
    subtitle: "UX, Performance & Conversion",
    description:
      "Wir entwickeln modulare Next.js-Websites mit Headless-Inhalten, die Zielgruppen leiten, Vertrauen aufbauen und Conversion-Pfade klar inszenieren.",
    bullets: [
      "Strategy Sprint mit Messaging-Framework",
      "Komponenten-Library inkl. Design-System",
      "Conversion-Kits (Formulare, Funnels, CRO)",
      "Headless CMS + Content-Automatisierung",
    ],
    metrics: [
      { value: 120, suffix: "+", label: "Launches seit 2016" },
      { value: 97, suffix: "%", label: "Zufriedenheits-Score" },
    ],
    image: "/platzhalter/leistungen_web.jpg",
  },
  {
    id: "seo",
    title: "SEO-Strategien mit Forecast",
    subtitle: "Technik, Content & Authority",
    description:
      "Wir bauen SEO-Programme, die Zahlen liefern: technische Exzellenz, programmatische Landingpages und Content-Engines mit klaren KPIs.",
    bullets: [
      "SEO Roadmap mit Impact-Score & Priorisierung",
      "Content Ops inkl. Templates & Briefings",
      "Authority Building & Digital PR",
      "Dashboards mit Forecasting & Alerts",
    ],
    metrics: [
      { value: 24, suffix: "x", label: "durchschnittlicher ROI" },
      { value: 38, suffix: "+", label: "Top-3 Rankings" },
    ],
    image: "/platzhalter/leistungen_seo.jpg",
  },
  {
    id: "reservierung",
    title: "Reservierungssysteme, die Umsatz sichern",
    subtitle: "Hospitality & Services",
    description:
      "Vom ersten Slot bis zur Auslastung: Wir schaffen Buchungserlebnisse mit Payment, Upsells und CRM-Integration – natürlich DSGVO-konform.",
    bullets: [
      "Custom Booking Flow (Web & App)",
      "Payments, Deposits & No-Show-Protection",
      "CRM/ERP-Integrationen & Automationen",
      "Dashboards für Kapazitätsplanung",
    ],
    metrics: [
      { value: 68, suffix: "%", label: "weniger No-Shows" },
      { value: 31, suffix: "%", label: "mehr Upsell-Revenue" },
    ],
    image: "/platzhalter/leistungen_reservierung.jpg",
  },
  {
    id: "fuhrpark",
    title: "Fuhrpark-Manager mit Echtzeitdaten",
    subtitle: "SaaS für Mobilität",
    description:
      "Wir entwickeln Plattformen, die Fahrzeuge, Sensoren und Teams verbinden. Mit Predictive Maintenance, Reporting und Rollenrechten.",
    bullets: [
      "IoT-Integration (Telematik, Sensorik)",
      "Maintenance & Lifecycle Management",
      "Role-Based Dashboards & Alerts",
      "Carbon Tracking & ESG-Reporting",
    ],
    metrics: [
      { value: 37, suffix: "%", label: "weniger Ausfallzeiten" },
      { value: 24, suffix: "%", label: "höhere Auslastung" },
    ],
    image: "/platzhalter/leistungen_fuhrpark.jpg",
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-32">
      <Section background="muted" className="space-y-6">
        <Reveal>
          <h1 className="font-display text-4xl text-ivory">Leistungen für planbares Wachstum</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-2xl text-sm text-slate-300">
            Sicko Media ist Ihr Partner für digitale Erlebnisse, die messbar performen. Alle Leistungen sind modular kombinierbar und werden auf Ihre Ziele zugeschnitten.
          </p>
        </Reveal>
        <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.35em] text-slate-500">
          <Link href="#web" className="hover:text-gold">Webseiten</Link>
          <Link href="#seo" className="hover:text-gold">SEO</Link>
          <Link href="#reservierung" className="hover:text-gold">Reservierungssysteme</Link>
          <Link href="#fuhrpark" className="hover:text-gold">Fuhrpark-Manager</Link>
        </div>
      </Section>

      {services.map((service, index) => (
        <Section key={service.id} id={service.id} background={index % 2 === 0 ? "sheen" : "muted"}>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-5">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.35em] text-gold">{service.subtitle}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display text-4xl text-ivory">{service.title}</h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-sm text-slate-300">{service.description}</p>
              </Reveal>
              <Reveal delay={0.25}>
                <ul className="space-y-3 text-sm text-slate-200">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-gold" aria-hidden />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <div className="flex flex-wrap gap-6 pt-4">
                {service.metrics.map((metric, idx) => (
                  <Reveal key={metric.label} delay={0.15 * idx}>
                    <div>
                      <NumberCounter value={metric.value} suffix={metric.suffix} />
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{metric.label}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <ContactCtaButton label="Projekt anfragen" />
            </div>
            <Parallax strength={24}>
              <div className="relative h-72 overflow-hidden rounded-3xl border border-white/10 shadow-glow">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width:1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Parallax>
          </div>
        </Section>
      ))}
    </div>
  );
}
