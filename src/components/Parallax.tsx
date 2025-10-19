"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type ParallaxProps = {
  children: React.ReactNode | ((value: { offset: number }) => React.ReactNode);
  strength?: number;
  axis?: "y" | "x";
  className?: string;
};

export function Parallax({
  children,
  strength = 24,
  axis = "y",
  className,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const prefersReduce = usePrefersReducedMotion();
  const transform = useTransform(scrollYProgress, [0, 1], [-strength, strength]);

  const style =
    axis === "y"
      ? { y: prefersReduce ? 0 : transform }
      : { x: prefersReduce ? 0 : transform };

  return (
    <motion.div
      ref={ref}
      className={cn("relative block will-change-transform", className)}
      style={style}
    >
      {typeof children === "function"
        ? children({ offset: prefersReduce ? 0 : strength })
        : children}
    </motion.div>
  );
}
