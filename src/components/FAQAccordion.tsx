"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqs } from "@/lib/data";

export function FAQAccordion() {
  const [active, setActive] = useState<string | null>(faqs[0]?.question ?? null);

  const accordionEase = [0.16, 1, 0.3, 1] as const;

  return (
    <div className="divide-y divide-white/5 rounded-3xl border border-white/5 bg-slate-950/60">
      {faqs.map((faq) => {
        const isActive = active === faq.question;
        return (
          <div key={faq.question} className="px-6 py-5">
            <button
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setActive(isActive ? null : faq.question)}
            >
              <span className="font-medium text-ivory">{faq.question}</span>
              <motion.span
                className="text-gold"
                animate={{ rotate: isActive ? 45 : 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isActive ? (
                <motion.p
                  className="mt-3 text-sm text-slate-300"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: accordionEase }}
                >
                  {faq.answer}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
