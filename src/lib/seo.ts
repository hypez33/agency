import type { Metadata } from "next";

export const siteUrl = "https://www.sicko-media.de";
export const defaultTitle = "Sicko Media – Premium Digital Experiences aus Ladenburg";
export const defaultDescription =
  "Sicko Media gestaltet hoch-performante Webseiten, SEO-Strategien, Reservierungssysteme und Fuhrpark-Software, die Leads in planbare Erfolge verwandeln.";

export const homeMetadata: Metadata = {
  title: "Lead-getriebene Weblösungen für ambitionierte Marken",
  description: defaultDescription,
};

export const servicesMetadata: Metadata = {
  title: "Leistungen – Webdesign, SEO, Reservierungssysteme & Fuhrpark-Manager",
  description:
    "Ganzheitliche Digitalstrategien von Sicko Media: Conversionstarke Webseiten, skalierbare SEO-Kampagnen, smarte Reservierungssysteme und effizientes Fuhrpark-Management.",
};

export const aboutMetadata: Metadata = {
  title: "Über Sicko Media – Boutique-Agentur aus Ladenburg",
  description:
    "Erfahren Sie, wer hinter Sicko Media steckt: Ein interdisziplinäres Team aus Strateg:innen, Designer:innen und Entwickler:innen mit Fokus auf messbare Resultate.",
};

export const portfolioMetadata: Metadata = {
  title: "Portfolio – Projekte, die Leads in Umsatz verwandeln",
  description:
    "Case Studies aus Web, SEO, Reservierungssystemen und Fuhrpark-Lösungen mit detaillierten KPIs, Tech-Stacks und Ergebnissen.",
};

export const contactMetadata: Metadata = {
  title: "Kontakt – Projekt anfragen oder Beratung sichern",
  description:
    "Sprechen wir über Ihre digitale Wachstumsstrategie. DSGVO-konformes Kontaktformular mit Double-Opt-In und sicherer Datenverarbeitung.",
};

export const dashboardMetadata: Metadata = {
  title: "Lead-Dashboard",
  description:
    "Interne Lead-Übersicht von Sicko Media mit Status-Tracking und Zugriffsschutz.",
  robots: {
    index: false,
    follow: false,
  },
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Sicko Media",
  url: siteUrl,
  logo: `${siteUrl}/logo.svg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Neue Anlage 12",
    addressLocality: "Ladenburg",
    postalCode: "68526",
    addressCountry: "DE",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+49-6203-123456",
      contactType: "sales",
      areaServed: "DE",
      availableLanguage: ["de", "en"],
    },
  ],
  sameAs: [
    "https://www.linkedin.com/company/sickomedia",
    "https://www.instagram.com/sickomedia",
  ],
};
