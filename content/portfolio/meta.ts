import type { PortfolioMeta } from "@/components/PortfolioCard";

export const portfolioMeta: PortfolioMeta[] = [
  {
    slug: "aurum-collection",
    title: "Aurum Collection – Luxusreisen neu gedacht",
    category: "Web",
    summary:
      "Premium-Webpresence für einen Luxusreiseveranstalter mit automatisiertem Lead-Funnel und hyper-personalisierten Anfragen.",
    image: "/platzhalter/portfolio1.jpg",
    tags: ["Luxury", "Lead-Gen", "Headless"],
    stack: ["Next.js", "Prisma", "Tailwind CSS", "Payload CMS"],
    kpis: [
      { label: "Leads", value: "+287%" },
      { label: "Conversion", value: "4,6x" },
      { label: "PageSpeed", value: "98/100" },
    ],
  },
  {
    slug: "finefood-seo",
    title: "FineFood Market – SEO als Umsatzmaschine",
    category: "SEO",
    summary:
      "Ganzheitliche SEO-Strategie für einen Feinkost-Marktplatz: von Core Web Vitals bis zu Local Authority.",
    image: "/platzhalter/portfolio2.jpg",
    tags: ["SEO", "Content", "Automation"],
    stack: ["Next.js", "Contentful", "Ahrefs", "Looker Studio"],
    kpis: [
      { label: "Top-3 Rankings", value: "+42" },
      { label: "Organischer Umsatz", value: "+183%" },
      { label: "Ladezeit", value: "1,2s" },
    ],
  },
  {
    slug: "gastronomy-os",
    title: "Gastronomy OS – Reservierungen neu definiert",
    category: "Reservierungssystem",
    summary:
      "End-to-End Reservierungs- und Wartelisten-System mit Payment, No-Show-Protection und Data Warehouse.",
    image: "/platzhalter/portfolio3.jpg",
    tags: ["Hospitality", "Automation", "Payments"],
    stack: ["Next.js", "Prisma", "PostgreSQL", "Stripe"],
    kpis: [
      { label: "No-Shows", value: "-68%" },
      { label: "Upsell", value: "+31%" },
      { label: "Einführung", value: "6 Wochen" },
    ],
  },
  {
    slug: "fleet-intelligence",
    title: "Fleet Intelligence – Fuhrpark in Echtzeit",
    category: "Fuhrpark-Manager",
    summary:
      "Modulare SaaS-Lösung für einen europaweiten Lieferdienst mit Sensor-Integration und Predictive Maintenance.",
    image: "/platzhalter/portfolio4.jpg",
    tags: ["Logistics", "IoT", "Analytics"],
    stack: ["Next.js", "NestJS", "Prisma", "TimescaleDB"],
    kpis: [
      { label: "Downtime", value: "-37%" },
      { label: "Auslastung", value: "+24%" },
      { label: "CO₂", value: "-19%" },
    ],
  },
];
