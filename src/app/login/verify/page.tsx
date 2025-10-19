import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Login-Link gesendet",
};

export default function VerifyPage() {
  return (
    <Section background="muted" className="space-y-6 text-center">
      <Reveal>
        <h1 className="font-display text-4xl text-ivory">Checken Sie Ihren Posteingang</h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="text-sm text-slate-300">
          Wir haben Ihnen einen Magic Link geschickt. Öffnen Sie die E-Mail auf dem gleichen Gerät, um sich sicher anzumelden.
        </p>
      </Reveal>
    </Section>
  );
}
