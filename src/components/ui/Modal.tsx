"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
};

const ease = [0.16, 1, 0.3, 1] as const;

const variants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease },
  },
};

export function Modal({ open, onClose, title, className, children }: ModalProps) {
  const prefersReduce = usePrefersReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.toggle("overflow-hidden", open);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("overflow-hidden");
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className={cn(
              "relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-slate-950/90 p-8 backdrop-blur-2xl",
              className,
            )}
            initial={prefersReduce ? undefined : "hidden"}
            animate={prefersReduce ? undefined : "visible"}
            exit={prefersReduce ? undefined : "hidden"}
            variants={prefersReduce ? undefined : variants}
          >
            <div className="flex items-start justify-between gap-4">
              {title ? <h2 className="font-display text-2xl text-ivory">{title}</h2> : null}
              <button
                onClick={onClose}
                className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300 transition hover:border-gold hover:text-gold focus-ring"
                aria-label="Modal schließen"
              >
                Schließen
              </button>
            </div>
            <div className="mt-6">{children}</div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
