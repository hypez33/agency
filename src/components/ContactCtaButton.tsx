"use client";

import { MagneticButton } from "@/components/MagneticButton";
import { useModal } from "@/providers/modal-provider";
import { trackEvent } from "@/lib/analytics";

export function ContactCtaButton({ label = "Projekt starten" }: { label?: string }) {
  const { open } = useModal();
  return (
    <MagneticButton
      onClick={() => {
        trackEvent({ name: "cta_clicked", payload: { label } });
        open("contact");
      }}
    >
      {label}
    </MagneticButton>
  );
}
