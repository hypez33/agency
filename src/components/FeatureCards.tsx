"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMemo } from "react";
import { Code2, Search, CalendarClock, GaugeCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const motionEase = [0.16, 1, 0.3, 1] as const;

const featureData = [
  {
    title: "Webseiten",
    description:
      "Signature-Websites mit Next.js, Headless CMS und Conversion-Optimierung für Premium-Brands.",
    icon: Code2,
    image: "/platzhalter/leistungen_web.jpg",
    href: "/leistungen#web",
  },
  {
    title: "SEO-Strategien",
    description:
      "Ganzheitliche Roadmaps aus Technik, Content & Autorität inklusive Reporting & Enablement.",
    icon: Search,
    image: "/platzhalter/leistungen_seo.jpg",
    href: "/leistungen#seo",
  },
  {
    title: "Reservierungssysteme",
    description:
      "Skalierbare Buchungserlebnisse mit Payment, Erinnerungen und CRM-Integrationen.",
    icon: CalendarClock,
    image: "/platzhalter/leistungen_reservierung.jpg",
    href: "/leistungen#reservierung",
  },
  {
    title: "Fuhrpark-Manager",
    description:
      "Individuelle Software mit Echtzeit-Tracking, Wartungsplanung & Reporting.",
    icon: GaugeCircle,
    image: "/platzhalter/leistungen_fuhrpark.jpg",
    href: "/leistungen#fuhrpark",
  },
];

export function FeatureCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {featureData.map((feature, index) => (
        <Reveal key={feature.title} variant="slide" delay={index * 0.1}>
          <TiltCard feature={feature} />
        </Reveal>
      ))}
    </div>
  );
}

type Feature = (typeof featureData)[number];

type TiltCardProps = {
  feature: Feature;
};

function TiltCard({ feature }: TiltCardProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 120, damping: 12 });
  const springY = useSpring(rotateY, { stiffness: 120, damping: 12 });
  const Icon = feature.icon;

  const handleMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const limit = 6;
    rotateX.set(((y - centerY) / centerY) * -limit);
    rotateY.set(((x - centerX) / centerX) * limit);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const gradientId = useMemo(() => feature.title.toLowerCase().replace(/\s+/g, "-"), [feature.title]);

  return (
    <motion.a
      href={feature.href}
      className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-elevated transition hover:border-gold/60"
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      <div className="absolute inset-0" aria-hidden>
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(212,175,55,0.15)" />
              <stop offset="100%" stopColor="rgba(212,175,55,0)" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${gradientId})`} />
        </svg>
      </div>
      <div className="relative z-10 flex items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/40 bg-gold/15 text-gold">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <h3 className="font-display text-xl text-ivory">{feature.title}</h3>
          <p className="mt-2 text-sm text-slate-300">{feature.description}</p>
        </div>
      </div>
      <div className="mt-8 overflow-hidden rounded-2xl">
        <motion.div
          className="relative h-40 w-full"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: motionEase }}
        >
          <Image
            src={feature.image}
            alt={feature.title}
            fill
            sizes="(max-width:768px) 100vw, 50vw"
            className="object-cover opacity-85 transition duration-700 group-hover:opacity-100"
          />
        </motion.div>
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold">
        Mehr erfahren
        <motion.span
          className="h-px w-8 bg-gold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.6, ease: motionEase }}
        />
      </span>
    </motion.a>
  );
}
