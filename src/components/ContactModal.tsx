"use client";

import { useState, type CSSProperties } from "react";
import { Modal } from "@/components/ui/Modal";
import { useModal } from "@/providers/modal-provider";
import { ContactForm } from "@/components/ContactForm";

export function ContactModal() {
  const { isOpen, close } = useModal();
  const [success, setSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  function handleClose() {
    setSuccess(false);
    setFormError(null);
    close("contact");
  }

  const open = isOpen("contact");

  return (
    <Modal open={open} onClose={handleClose} title="Projekt anfragen" className="max-w-3xl">
      {success ? (
        <SuccessState onClose={handleClose} />
      ) : (
        <div className="space-y-4">
          {formError ? <p className="text-sm text-red-400">{formError}</p> : null}
          <ContactForm onSuccess={() => setSuccess(true)} onError={setFormError} />
        </div>
      )}
    </Modal>
  );
}

function SuccessState({ onClose }: { onClose: () => void }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-slate-950/70 p-10 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#D4AF37_0%,transparent_60%)] opacity-40" aria-hidden />
      <h3 className="font-display text-3xl text-gold">Vielen Dank!</h3>
      <p className="mt-3 text-sm text-slate-200">
        Wir melden uns innerhalb von 24 Stunden mit einer konkreten Next-Step-Empfehlung.
      </p>
      <div className="mt-8 flex justify-center">
        <span className="relative inline-flex h-24 w-24 items-center justify-center rounded-full border border-gold/40">
          <span className="absolute inset-0 animate-pulse rounded-full bg-gold/20" aria-hidden />
          <span className="text-3xl text-gold">✓</span>
        </span>
      </div>
      <button
        onClick={onClose}
        className="mt-8 inline-flex rounded-full border border-white/10 px-6 py-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-200 transition hover:border-gold hover:text-gold focus-ring"
      >
        Schließen
      </button>
      <ConfettiBurst />
    </div>
  );
}

function ConfettiBurst() {
  type ConfettiStyle = CSSProperties & { "--confetti-x": string };
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 14 }).map((_, index) => {
        const style: ConfettiStyle = {
          top: `${20 + (index * 7) % 60}%`,
          left: `${(index * 17) % 100}%`,
          backgroundColor: ["#D4AF37", "#F8F6F0", "#6B6B78"][index % 3],
          animationDelay: `${(index % 5) * 0.12}s`,
          transform: `rotate(${index * 24}deg)`,
          "--confetti-x": `${-40 + (index % 7) * 12}px`,
        };
        return (
          <span
            key={index}
            className="absolute block h-1 w-3 origin-center animate-[confetti_1.6s_ease-out_forwards] rounded-full"
            style={style}
          />
        );
      })}
      <style jsx>{`
        @keyframes confetti {
          0% {
            opacity: 0;
            transform: translate3d(0, 0, 0) scale(0.9) rotate(0deg);
          }
          20% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate3d(var(--confetti-x, 0px), 120px, 0) scale(1) rotate(120deg);
          }
        }
      `}</style>
    </div>
  );
}
