import type { Metadata } from "next";
import { EmailLoginForm } from "@/components/LoginForm";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Login",
  description: "Sicherer Magic-Link Login für Kund:innen von Sicko Media.",
};

export default function LoginPage() {
  return (
    <Section background="muted" className="flex flex-col gap-10">
      <div className="space-y-4">
        <Reveal>
          <h1 className="font-display text-4xl text-ivory">Login für Kund:innen</h1>
        </Reveal>
        <Reveal variant="fade" delay={0.1}>
          <p className="text-sm text-slate-300">
            Geben Sie Ihre geschäftliche E-Mail ein. Wir senden Ihnen einen sicheren Magic Link, der 10 Minuten gültig ist.
          </p>
        </Reveal>
      </div>
      <div className="max-w-md">
        <EmailLoginForm />
      </div>
    </Section>
  );
}
