"use client";

import { useState } from "react";
import { PortfolioCard, PortfolioFilter, type PortfolioMeta } from "@/components/PortfolioCard";

export function PortfolioShowcase({
  entries,
  categories,
}: {
  entries: PortfolioMeta[];
  categories: string[];
}) {
  const [active, setActive] = useState(categories[0] ?? "Alle");

  const visible = entries.filter((entry) =>
    active === "Alle" ? true : entry.category === active,
  );

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Portfolio</p>
          <h2 className="font-display text-4xl text-ivory">Case Studies mit Tiefgang</h2>
        </div>
        <PortfolioFilter active={active} options={categories} onSelect={setActive} />
      </div>
      <div className="grid gap-12">
        {visible.map((entry) => (
          <PortfolioCard key={entry.slug} meta={entry} />
        ))}
      </div>
    </div>
  );
}
