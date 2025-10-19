"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { Parallax } from "@/components/Parallax";
import { MagneticButton } from "@/components/MagneticButton";
import { cn } from "@/lib/utils";

export type PortfolioMeta = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  kpis: { label: string; value: string }[];
  stack: string[];
  tags: string[];
};

type PortfolioCardProps = {
  meta: PortfolioMeta;
  onSelect?: (slug: string) => void;
};

export function PortfolioCard({ meta, onSelect }: PortfolioCardProps) {
  return (
    <Reveal variant="clip">
      <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60 p-8 shadow-elevated transition hover:border-gold/50">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">{meta.category}</p>
            <h3 className="font-display text-2xl text-ivory">{meta.title}</h3>
            <p className="text-sm text-slate-300">{meta.summary}</p>
            <div className="flex flex-wrap gap-2">
              {meta.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {meta.kpis.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/5 bg-slate-900/50 p-4">
                  <p className="font-display text-xl text-gold">{item.value}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
              Stack:
              <div className="flex flex-wrap gap-2">
                {meta.stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/10 px-3 py-1">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="relative flex flex-col justify-between gap-6">
            <Parallax strength={18}>
              <div className="relative h-64 overflow-hidden rounded-3xl">
                <Image
                  src={meta.image}
                  alt={meta.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Parallax>
            {onSelect ? (
              <MagneticButton className="self-start" onClick={() => onSelect(meta.slug)}>
                Case öffnen
              </MagneticButton>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function PortfolioFilter({
  active,
  options,
  onSelect,
}: {
  active: string;
  options: string[];
  onSelect: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={cn(
            "relative overflow-hidden rounded-full border border-white/10 px-4 py-2 transition",
            active === option ? "border-gold/70 text-gold" : "hover:border-gold/40 hover:text-gold",
          )}
        >
          {option}
          <span
            aria-hidden
            className={cn(
              "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold transition-transform",
              active === option ? "scale-x-100" : "scale-x-0",
            )}
          />
        </button>
      ))}
    </div>
  );
}
