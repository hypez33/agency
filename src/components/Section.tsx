"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { forwardRef, useCallback, useRef } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const ease = [0.16, 1, 0.3, 1] as const;

const variants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease,
      staggerChildren: 0.15,
    },
  },
};

export type SectionProps = {
  id?: string;
  title?: string;
  className?: string;
  children: React.ReactNode;
  background?: "none" | "muted" | "sheen";
  pin?: boolean;
  once?: boolean;
};

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      id,
      className,
      children,
      background = "none",
      pin = false,
      once = true,
    },
    forwardedRef,
  ) => {
    const prefersReduce = usePrefersReducedMotion();
    const isDesktop = useMediaQuery("(min-width: 1024px)");
    const localRef = useRef<HTMLElement | null>(null);

    const setRefs = useCallback(
      (node: HTMLElement | null) => {
        localRef.current = node;
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef],
    );

    const inView = useInView(localRef, {
      once,
      margin: "-20% 0px",
    });

    return (
      <motion.section
        id={id}
        ref={setRefs}
        data-section
        className={cn(
          "relative mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 lg:px-12",
          background === "muted" &&
            "rounded-5xl border border-white/5 bg-slate-900/60 backdrop-blur-xl",
          background === "sheen" &&
            "rounded-5xl border border-white/10 bg-slate-950/70 shadow-glow backdrop-blur-2xl",
          pin && isDesktop && "lg:sticky lg:top-24",
          className,
        )}
        variants={prefersReduce ? undefined : variants}
        initial={prefersReduce ? undefined : "hidden"}
        animate={prefersReduce ? undefined : inView ? "show" : "hidden"}
      >
        {children}
      </motion.section>
    );
  },
);

Section.displayName = "Section";
