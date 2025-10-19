"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { useModal } from "@/providers/modal-provider";
import { cn } from "@/lib/utils";

const links = [
  { href: "/leistungen", label: "Leistungen" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const { open } = useModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-6 z-40 w-full">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-full border border-white/10 bg-slate-950/75 px-4 py-3 backdrop-blur-2xl shadow-lg shadow-black/20">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold/15 text-lg font-semibold text-gold">
            SM
          </span>
          <div className="hidden text-left sm:block">
            <p className="font-display text-base text-ivory">Sicko Media</p>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Lead Architects</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm uppercase tracking-[0.35em] text-slate-300 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-2 transition hover:text-gold"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-1 h-[2px] scale-x-0 bg-gold transition-transform duration-300 ease-out hover:scale-x-100" />
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => open("login")}
            className="focus-ring rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-300 transition hover:border-gold hover:text-gold"
          >
            Login
          </button>
          <MagneticButton onClick={() => open("contact")}>
            Projekt starten
          </MagneticButton>
        </div>
        <button
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-gold hover:text-gold md:hidden"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label="Navigation öffnen"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <div
        className={cn(
          "md:hidden transition",
          mobileOpen
            ? "pointer-events-auto mt-3 opacity-100"
            : "pointer-events-none mt-3 opacity-0",
        )}
      >
        <div className="glass flex flex-col gap-4 rounded-3xl p-6 text-sm uppercase tracking-[0.3em] text-slate-200">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => {
              open("contact");
              setMobileOpen(false);
            }}
            className="focus-ring inline-flex justify-center rounded-full border border-gold/60 bg-gold/20 px-4 py-2"
          >
            Projekt starten
          </button>
          <button
            onClick={() => {
              open("login");
              setMobileOpen(false);
            }}
            className="focus-ring inline-flex justify-center rounded-full border border-white/10 px-4 py-2"
          >
            Login
          </button>
        </div>
      </div>
    </header>
  );
}
