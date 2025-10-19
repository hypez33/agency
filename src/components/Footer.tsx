"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { useModal } from "@/providers/modal-provider";

export function Footer() {
  const { open } = useModal();

  return (
    <footer className="relative mt-32 border-t border-white/5 bg-slate-950/70">
      <div className="absolute inset-x-0 -top-40 h-40 bg-[radial-gradient(circle,#D4AF37_0%,transparent_65%)] opacity-30" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-20 sm:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            <h2 className="font-display text-4xl text-ivory">
              Bereit für sichtbare Ergebnisse?
            </h2>
            <p className="max-w-xl text-sm text-slate-300">
              Buchen Sie Ihr kostenfreies Strategiegespräch. Wir bewerten Ihren aktuellen Status quo, decken Potenziale auf und entwerfen einen konkreten 90-Tage-Plan.
            </p>
            <MagneticButton onClick={() => open("contact")}>
              Beratung sichern
            </MagneticButton>
          </div>
          <div className="glass h-full rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Kontakt</p>
            <p className="mt-3 text-lg text-ivory">Sicko Media GmbH</p>
            <p className="text-sm text-slate-400">Neue Anlage 12 · 68526 Ladenburg</p>
            <div className="mt-6 space-y-2 text-sm text-slate-300">
              <a href="tel:+496203123456" className="transition hover:text-gold">
                +49 6203 123456
              </a>
              <a href="mailto:hello@sicko-media.de" className="transition hover:text-gold">
                hello@sicko-media.de
              </a>
            </div>
          </div>
        </div>
        <div className="grid gap-6 border-t border-white/10 pt-10 text-sm text-slate-400 sm:grid-cols-2">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Navigation</p>
            <ul className="grid gap-2">
              <li>
                <Link href="/leistungen" className="transition hover:text-gold">
                  Leistungen
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="transition hover:text-gold">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/ueber-uns" className="transition hover:text-gold">
                  Über uns
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="transition hover:text-gold">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Rechtliches</p>
            <ul className="grid gap-2">
              <li>
                <Link href="/impressum" className="transition hover:text-gold">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="transition hover:text-gold">
                  Datenschutz
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.3em] text-slate-500">
          <p>© {new Date().getFullYear()} Sicko Media GmbH</p>
          <Link href="/" className="inline-flex items-center gap-2 text-slate-300 transition hover:text-gold">
            Zur Startseite
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => {
      const scrolled = window.scrollY;
      const height = document.body.scrollHeight - window.innerHeight;
      const ratio = height > 0 ? scrolled / height : 0;
      setVisible(ratio > 0.3);
    };

    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-8 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-slate-950/70 text-gold shadow-glow transition hover:bg-gold hover:text-slate-900 focus-ring"
      aria-label="Zurück nach oben"
    >
      <ArrowUpRight className="h-5 w-5 -rotate-90" />
    </button>
  );
}
