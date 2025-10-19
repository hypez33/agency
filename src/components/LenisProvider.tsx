"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReduce = usePrefersReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReduce) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      syncTouch: true,
      prevent: (node) => node?.classList?.contains("lenis-disable"),
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduce]);

  useEffect(() => {
    if (prefersReduce) {
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      lenisRef.current?.scrollTo(0, { immediate: true });
    }
  }, [pathname, prefersReduce]);

  return <>{children}</>;
}
