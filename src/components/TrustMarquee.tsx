"use client";

import { trustLogos } from "@/lib/data";

export function TrustMarquee() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-slate-950/60 py-6">
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-950/90 to-transparent" aria-hidden />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-950/90 to-transparent" aria-hidden />
      <div className="flex animate-marquee gap-12">
        {[...trustLogos, ...trustLogos].map((logo, index) => (
          <span key={logo + index} className="text-sm uppercase tracking-[0.4em] text-slate-400">
            {logo}
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          width: max-content;
          animation: marquee 18s linear infinite;
        }
      `}</style>
    </div>
  );
}
