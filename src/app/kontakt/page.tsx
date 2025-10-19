import type { Metadata } from "next";
import Image from "next/image";
import { contactMetadata } from "@/lib/seo";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { Parallax } from "@/components/Parallax";

export const metadata: Metadata = contactMetadata;

export default function ContactPage() {
  return (
    <div className="space-y-24">
      <Section background="muted" className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-4">
          <Reveal>
            <h1 className="font-display text-4xl text-ivory">Kontakt aufnehmen</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm text-slate-300">
              Erzählen Sie uns vom Status quo Ihres Projekts. Wir melden uns binnen 24 Stunden mit einer ersten Einschätzung und klaren Next Steps.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>• Strategie-Kick-off optional vor Ort in Ladenburg oder remote</li>
              <li>• DSGVO-konforme Verarbeitung & Double Opt-In für Newsletter</li>
              <li>• Honeypot + Rate-Limit schützen vor Spam</li>
            </ul>
          </Reveal>
        </div>
        <Parallax strength={24}>
          <div className="relative h-72 overflow-hidden rounded-3xl border border-white/10 shadow-glow">
            <Image
              src="/platzhalter/map_ladenburg.jpg"
              alt="Statische Karte von Ladenburg"
              fill
              sizes="(max-width:1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </Parallax>
      </Section>

      <Section background="sheen" className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div className="space-y-4">
          <Reveal>
            <h2 className="font-display text-3xl text-ivory">Ihre Anfrage</h2>
          </Reveal>
          <ContactForm />
        </div>
        <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/60 p-6">
          <Reveal>
            <h3 className="font-display text-2xl text-ivory">Direkter Draht</h3>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-2 text-sm text-slate-300">
              <a href="tel:+496203123456" className="block transition hover:text-gold">
                +49 6203 123456
              </a>
              <a href="mailto:hello@sicko-media.de" className="block transition hover:text-gold">
                hello@sicko-media.de
              </a>
              <p>Neue Anlage 12 · 68526 Ladenburg</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="space-y-2 text-sm text-slate-300">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Office Hours</p>
              <p>Mo–Fr · 09:00 – 18:00 Uhr</p>
              <p>Workshops nach Vereinbarung</p>
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
