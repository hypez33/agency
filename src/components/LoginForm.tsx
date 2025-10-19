"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { MagneticButton } from "@/components/MagneticButton";
import { authEmailSchema, type AuthEmailValues } from "@/lib/validations";

export function EmailLoginForm({
  onStatusChange,
}: {
  onStatusChange?: (status: "idle" | "sent" | "error", message: string | null) => void;
}) {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  const form = useForm<AuthEmailValues>({
    resolver: zodResolver(authEmailSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: AuthEmailValues) {
    setStatus("idle");
    setMessage(null);
    startTransition(async () => {
      const response = await signIn("email", {
        email: values.email,
        redirect: false,
        callbackUrl: "/dashboard",
      });

      if (response?.error) {
        setStatus("error");
        setMessage("Versand fehlgeschlagen. Bitte erneut versuchen.");
        onStatusChange?.("error", "Versand fehlgeschlagen. Bitte erneut versuchen.");
        return;
      }

      setStatus("sent");
      const info = "Wir haben Ihnen einen sicheren Login-Link geschickt. Bitte prüfen Sie Ihren Posteingang.";
      setMessage(info);
      onStatusChange?.("sent", info);
      form.reset();
    });
  }

  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      <label className="grid gap-2 text-sm text-slate-300">
        <span className="font-medium text-ivory">E-Mail-Adresse</span>
        <input
          type="email"
          placeholder="name@unternehmen.de"
          autoComplete="email"
          required
          className="focus-ring w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-ivory placeholder:text-slate-500"
          {...form.register("email")}
        />
        {form.formState.errors.email?.message ? (
          <span className="text-xs text-red-400">{form.formState.errors.email.message}</span>
        ) : null}
      </label>
      {message ? (
        <p className={status === "error" ? "text-sm text-red-400" : "text-sm text-gold"}>{message}</p>
      ) : null}
      <MagneticButton type="submit" disabled={pending}>
        {pending ? "Sende Link..." : "Magic Link senden"}
      </MagneticButton>
    </form>
  );
}
