"use client";

import { motion, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion";
import { useRef, type PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export type MagneticButtonProps = HTMLMotionProps<"button"> & {
  intensity?: number;
  label?: string;
};

export function MagneticButton({
  className,
  children,
  intensity = 28,
  label,
  style,
  ...props
}: PropsWithChildren<MagneticButtonProps>) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 200, damping: 20, mass: 0.6 });

  function handlePointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    const ratio = Math.min(1, Math.hypot(offsetX, offsetY) / (rect.width / 2));

    x.set((offsetX / rect.width) * intensity * ratio * 2);
    y.set((offsetY / rect.height) * intensity * ratio * 2);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      aria-label={label}
      className={cn(
        "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-white/10 bg-slate-900/70 px-8 py-3 text-sm font-medium uppercase tracking-[0.3em] text-ivory transition-colors focus-ring",
        "hover:border-gold/70 hover:bg-slate-900/90",
        className,
      )}
      style={{ ...style, x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerDown={reset}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-3">
        {children}
        <span className="absolute inset-0 -z-10 h-full w-full translate-y-full bg-gold/20 transition-transform duration-500 ease-out group-hover:translate-y-0" />
      </span>
    </motion.button>
  );
}
