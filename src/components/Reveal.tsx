"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const fadeEase = [0.22, 1, 0.36, 1] as const;
const defaultEase = [0.16, 1, 0.3, 1] as const;

const variantsMap = {
  fade: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6, ease: fadeEase },
    },
  },
  slide: {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: defaultEase },
    },
  },
  clip: {
    hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0 },
    visible: {
      clipPath: "inset(0 0 0% 0)",
      opacity: 1,
      transition: { duration: 0.9, ease: defaultEase },
    },
  },
} satisfies Record<string, Variants>;

type VariantKey = keyof typeof variantsMap;

export type RevealProps = {
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
  variant?: VariantKey;
  delay?: number;
  once?: boolean;
};

export function Reveal({
  as: Component = motion.div,
  className,
  children,
  variant = "fade",
  delay = 0,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hasShown, setHasShown] = useState(false);
  const [visible, setVisible] = useState(false);
  const prefersReduce = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduce) {
      setVisible(true);
      setHasShown(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setHasShown(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.2,
      },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, prefersReduce]);

  const variants = variantsMap[variant];

  return (
    <Component
      ref={ref}
      className={cn("will-change-transform", className)}
      variants={prefersReduce ? undefined : variants}
      initial={prefersReduce || hasShown ? "visible" : "hidden"}
      animate={prefersReduce ? undefined : visible ? "visible" : "hidden"}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}
