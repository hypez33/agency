"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormInput } from "@/lib/validations";
import { submitContact } from "@/app/actions/contact";
import { MagneticButton } from "@/components/MagneticButton";

const services = [
  {
    value: "web",
    label: "Webseiten",
    description: "Design, Entwicklung & Conversion",
  },
  {
    value: "seo",
    label: "SEO-Strategien",
    description: "Technik, Content & Authority",
  },
  {
    value: "reservierung",
    label: "Reservierungssysteme",
    description: "Buchungsflows, Payments & CRM",
  },
  {
    value: "fuhrpark",
    label: "Fuhrpark-Manager",
    description: "Software-Lösungen für Flotten",
  },
] as const;

const inputClasses = "focus-ring w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-ivory placeholder:text-slate-500";

export function ContactForm({
  onSuccess,
  onError,
  defaultService = "web",
}: {
  onSuccess?: () => void;
  onError?: (message: string) => void;
  defaultService?: ContactFormInput["service"];
}) {
  const [pending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const form = useForm<ContactFormInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: defaultService,
      message: "",
      consent: false,
      newsletter: false,
      token: undefined,
      honey: "",
    },
  });

  async function onSubmit(values: ContactFormInput) {
    setFormError(null);
    setSuccess(false);
    startTransition(async () => {
      const result = await submitContact(values);
      if (!result.success) {
        if (result.fieldErrors) {
          Object.entries(result.fieldErrors).forEach(([key, [message]]) => {
            if (message) {
              form.setError(key as keyof ContactFormInput, {
                type: "server",
                message,
              });
            }
          });
        }
        const message = result.formError ?? "Unerwarteter Fehler";
        setFormError(message);
        onError?.(message);
        return;
      }
      form.reset();
      setSuccess(true);
      onSuccess?.();
    });
  }

  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      {success ? (
        <p className="rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
          Danke! Wir melden uns innerhalb von 24 Stunden mit einem Vorschlag für die nächsten Schritte.
        </p>
      ) : null}
      <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...form.register("honey")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={form.formState.errors.name?.message}>
          <input
            {...form.register("name")}
            className={inputClasses}
            placeholder="Ihr Name"
            autoComplete="name"
            required
          />
        </Field>
        <Field label="E-Mail" error={form.formState.errors.email?.message}>
          <input
            {...form.register("email")}
            className={inputClasses}
            type="email"
            placeholder="name@unternehmen.de"
            autoComplete="email"
            required
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Telefon" optional error={form.formState.errors.phone?.message}>
          <input
            {...form.register("phone")}
            className={inputClasses}
            placeholder="+49 6203 123456"
            autoComplete="tel"
          />
        </Field>
        <Field label="Unternehmen" optional error={form.formState.errors.company?.message}>
          <input
            {...form.register("company")}
            className={inputClasses}
            placeholder="Firma"
            autoComplete="organization"
          />
        </Field>
      </div>
      <Field label="Leistung" error={form.formState.errors.service?.message}>
        <div className="grid gap-2 sm:grid-cols-2">
          {services.map((service) => (
            <label
              key={service.value}
              className={`flex cursor-pointer flex-col gap-1 rounded-2xl border border-white/5 bg-slate-900/60 p-4 transition ${
                form.watch("service") === service.value
                  ? "border-gold/80 bg-gold/15"
                  : "hover:border-gold/30 hover:bg-slate-900/80"
              }`}
            >
              <input
                type="radio"
                value={service.value}
                className="sr-only"
                {...form.register("service")}
              />
              <span className="font-semibold text-ivory">{service.label}</span>
              <span className="text-sm text-slate-400">{service.description}</span>
            </label>
          ))}
        </div>
      </Field>
      <Field label="Projektbeschreibung" error={form.formState.errors.message?.message}>
        <textarea
          {...form.register("message")}
          className={`${inputClasses} min-h-[160px]`}
          placeholder="Wo stehen Sie heute und welche Ziele verfolgen Sie?"
          required
        />
      </Field>
      <div className="space-y-3 rounded-2xl border border-white/5 bg-slate-900/50 p-4 text-sm">
        <label className="flex items-start gap-3 text-slate-300">
          <input type="checkbox" className="mt-1" {...form.register("consent")} required />
          <span>
            Ich stimme der <a className="text-gold underline" href="/datenschutz">Datenschutzerklärung</a> zu und erlaube die Kontaktaufnahme.
          </span>
        </label>
        <label className="flex items-start gap-3 text-slate-400">
          <input type="checkbox" className="mt-1" {...form.register("newsletter")} />
          <span>Optional: Ich möchte den monatlichen Performance-Report erhalten (Double Opt-In).</span>
        </label>
      </div>
      {formError ? <p className="text-sm text-red-400">{formError}</p> : null}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
          Antwort binnen 24 Stunden garantiert
        </p>
        <MagneticButton type="submit" disabled={pending}>
          {pending ? "Senden..." : "Anfrage senden"}
        </MagneticButton>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
};

function Field({ label, error, optional, children }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm text-slate-300">
      <span className="font-medium text-ivory">
        {label}
        {optional ? <span className="ml-2 text-xs uppercase tracking-[0.3em] text-slate-500">optional</span> : null}
      </span>
      {children}
      {error ? <span className="text-xs text-red-400">{error}</span> : null}
    </label>
  );
}
