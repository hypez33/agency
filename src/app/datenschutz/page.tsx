import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
};

export default function DatenschutzPage() {
  return (
    <Section background="muted" className="space-y-6">
      <Reveal>
        <h1 className="font-display text-4xl text-ivory">Datenschutzerklärung</h1>
      </Reveal>
      <div className="prose prose-invert max-w-3xl text-slate-300">
        <p>Stand: Oktober 2025</p>
        <h2>1. Verantwortliche Stelle</h2>
        <p>
          Sicko Media GmbH<br />
          Neue Anlage 12<br />
          68526 Ladenburg<br />
          E-Mail: <a href="mailto:privacy@sicko-media.de">privacy@sicko-media.de</a>
        </p>
        <h2>2. Verarbeitung personenbezogener Daten</h2>
        <p>
          Wir verarbeiten personenbezogene Daten ausschließlich zum Zweck der Vertragsanbahnung, Projektabwicklung und Kommunikation. Die Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung)
          sowie Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer effizienten Kommunikation).
        </p>
        <h2>3. Kontaktformular & Newsletter</h2>
        <p>
          Angaben aus Kontaktformularen werden zur Bearbeitung Ihrer Anfrage gespeichert. Für Newsletter verwenden wir ein Double-Opt-In-Verfahren. Die Abmeldung ist jederzeit möglich, ohne dass andere Dienste
          beeinträchtigt werden.
        </p>
        <h2>4. Auftragsverarbeitung</h2>
        <p>
          Zur Bereitstellung unserer Services nutzen wir Hosting- und E-Mail-Dienstleister in der EU. Mit allen Dienstleistern bestehen Auftragsverarbeitungsverträge gemäß Art. 28 DSGVO.
        </p>
        <h2>5. Cookies & Consent</h2>
        <p>
          Standardmäßig setzen wir nur technisch notwendige Cookies ein. Komfort- und Statistikfunktionen werden erst nach ausdrücklicher Zustimmung aktiviert. Ihre Einwilligung können Sie jederzeit im Cookie-Center
          ändern.
        </p>
        <h2>6. Rechte der Betroffenen</h2>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch. Wenden Sie sich hierzu an <a href="mailto:privacy@sicko-media.de">privacy@sicko-media.de</a>.
        </p>
        <h2>7. Datensicherheit</h2>
        <p>
          Wir setzen moderne technische und organisatorische Maßnahmen ein, um Ihre Daten vor Verlust, Manipulation oder unbefugtem Zugriff zu schützen. Dazu zählen Verschlüsselung in Transit & at Rest, rollenbasierte
          Zugriffe und regelmäßige Audits.
        </p>
        <h2>8. Beschwerderecht</h2>
        <p>
          Ihnen steht ein Beschwerderecht bei einer Datenschutzaufsichtsbehörde zu, insbesondere in dem Mitgliedstaat Ihres gewöhnlichen Aufenthaltsortes oder des Orts des mutmaßlichen Verstoßes.
        </p>
      </div>
    </Section>
  );
}
