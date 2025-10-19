import type { PortfolioMeta } from "@/components/PortfolioCard";
import { portfolioMeta } from "../../content/portfolio/meta";

export type PortfolioEntry = {
  meta: PortfolioMeta;
};

export const portfolioEntries: PortfolioEntry[] = portfolioMeta.map((meta) => ({ meta }));

export function getPortfolioFilters() {
  return ["Alle", ...new Set(portfolioEntries.map((entry) => entry.meta.category))];
}

export function getPortfolioBySlug(slug: string) {
  return portfolioEntries.find((entry) => entry.meta.slug === slug);
}
