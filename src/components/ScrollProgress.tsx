"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function ScrollProgress() {
  const prefersReduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || prefersReduce) {
    return null;
  }

  return (
    <motion.span
      className="fixed left-0 top-0 z-40 h-[3px] origin-left bg-gold"
      style={{ scaleX: scrollYProgress }}
      aria-hidden
    />
  );
}
