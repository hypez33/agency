import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Impressum",
};

export default function ImpressumPage() {
  return (
    <Section background="muted" className="space-y-6">
      <Reveal>
        <h1 className="font-display text-4xl text-ivory">Impressum</h1>
      </Reveal>
      <div className="prose prose-invert max-w-2xl text-slate-300">
        <p><strong>Sicko Media GmbH</strong></p>
        <p>
          Neue Anlage 12<br />
          68526 Ladenburg<br />
          Deutschland
        </p>
        <p>
          Telefon: <a href="tel:+496203123456">+49 6203 123456</a><br />
          E-Mail: <a href="mailto:hello@sicko-media.de">hello@sicko-media.de</a>
        </p>
        <p>Geschäftsführer: Lea Schneider, Halim Yilmaz</p>
        <p>Handelsregister: Amtsgericht Mannheim, HRB 987654</p>
        <p>USt-IdNr.: DE123456789</p>
        <h2>Haftung für Inhalte</h2>
        <p>
          Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch
          nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
        </p>
        <h2>Haftung für Links</h2>
        <p>
          Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
        </p>
        <h2>Urheberrecht</h2>
        <p>
          Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Beiträge Dritter sind als solche gekennzeichnet. Die Vervielfältigung, Bearbeitung,
          Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung.
        </p>
      </div>
    </Section>
  );
}
