"use client";

import { useEffect, useState } from "react";
import { useConsent } from "@/providers/consent-provider";
import { consentSchema, type ConsentPreferences } from "@/lib/validations";
import { cn } from "@/lib/utils";

export function CookieBanner() {
  const { consent, update, isReady, hasStoredValue } = useConsent();
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [draft, setDraft] = useState<ConsentPreferences>(consent);

  useEffect(() => {
    if (isReady && !hasStoredValue) {
      setOpen(true);
    }
  }, [isReady, hasStoredValue]);

  useEffect(() => {
    setDraft(consent);
  }, [consent]);

  if (!open) return null;

  function save(value: ConsentPreferences) {
    const parsed = consentSchema.safeParse(value);
    if (!parsed.success) return;
    update(parsed.data);
    setShowSettings(false);
    setOpen(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <div className="glass relative w-full max-w-3xl overflow-hidden rounded-3xl p-6 shadow-elevated">
        <div
          className="pointer-events-none absolute -inset-px rounded-3xl border border-white/10"
          aria-hidden
        />
        <div className="flex flex-col gap-4">
          <header className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                PRIVACY FIRST
              </p>
              <h2 className="font-display text-2xl">Cookies & Consent</h2>
              <p className="mt-2 text-sm text-slate-300">
                Wir verwenden nur technisch notwendige Cookies. Komfort- und Statistikfunktionen aktivieren wir ausschließlich mit Ihrer Zustimmung.
              </p>
            </div>
            <button
              className="hidden rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-gold hover:text-gold focus-ring md:inline-flex"
              onClick={() => setOpen(false)}
              aria-label="Banner schließen"
            >
              ×
            </button>
          </header>

          {showSettings ? (
            <div className="grid gap-3 text-sm text-slate-200">
              <ToggleRow
                label="Notwendig"
                description="Essenzielle Cookies für Grundfunktionen."
                checked
                disabled
              />
              <ToggleRow
                label="Komfort"
                description="Erweiterte UX wie Videos nach manueller Aktivierung."
                checked={draft.comfort}
                onChange={(checked) => setDraft({ ...draft, comfort: checked })}
              />
              <ToggleRow
                label="Statistik"
                description="Anonyme Interaktionsmessung (nur lokal gespeichert)."
                checked={draft.analytics}
                onChange={(checked) => setDraft({ ...draft, analytics: checked })}
              />
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {showSettings ? (
              <>
                <button
                  className="focus-ring rounded-full border border-white/10 px-5 py-2 text-sm font-medium uppercase tracking-[0.2em] text-slate-200 transition hover:border-gold hover:text-gold"
                  onClick={() => {
                    save({ ...draft, necessary: true });
                  }}
                >
                  Speichern
                </button>
                <button
                  className="focus-ring rounded-full border border-white/10 px-5 py-2 text-sm font-medium uppercase tracking-[0.2em] text-slate-200 transition hover:border-slate-500"
                  onClick={() => setShowSettings(false)}
                >
                  Zurück
                </button>
              </>
            ) : (
              <>
                <button
                  className="focus-ring rounded-full border border-gold/60 bg-gold/20 px-6 py-2 text-sm font-medium uppercase tracking-[0.3em] text-gold transition hover:bg-gold/30"
                  onClick={() => save({ necessary: true, comfort: true, analytics: true })}
                >
                  Akzeptieren
                </button>
                <button
                  className="focus-ring rounded-full border border-white/10 bg-transparent px-5 py-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-200 transition hover:border-slate-400"
                  onClick={() => save({ necessary: true, comfort: false, analytics: false })}
                >
                  Ablehnen
                </button>
                <button
                  className="focus-ring rounded-full border border-white/10 px-5 py-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-200 transition hover:border-gold hover:text-gold"
                  onClick={() => setShowSettings(true)}
                >
                  Einstellungen
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

type ToggleRowProps = {
  label: string;
  description: string;
  checked: boolean;
  onChange?: (value: boolean) => void;
  disabled?: boolean;
};

function ToggleRow({ label, description, checked, onChange, disabled }: ToggleRowProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-6 rounded-2xl border border-white/5 bg-slate-950/60 px-4 py-3",
        disabled && "opacity-80",
      )}
    >
      <div>
        <p className="text-sm font-medium text-ivory">{label}</p>
        <p className="text-xs text-slate-400">{description}</p>
      </div>
      <label className="relative inline-flex h-6 w-11 cursor-pointer items-center">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange?.(event.target.checked)}
          className="sr-only"
        />
        <span
          className={cn(
            "inline-block h-full w-full rounded-full bg-slate-700 transition",
            checked && "bg-gold/70",
          )}
        />
        <span
          aria-hidden
          className={cn(
            "absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition",
            checked && "translate-x-5 bg-gold",
          )}
        />
      </label>
    </div>
  );
}
