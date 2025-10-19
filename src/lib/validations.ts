import { z } from "zod";

export const contactSchema = z
  .object({
    name: z.string().min(2, "Bitte geben Sie Ihren Namen an."),
    email: z
      .string()
      .min(1, "E-Mail ist erforderlich.")
      .email("Bitte geben Sie eine gültige E-Mail-Adresse an."),
    phone: z
      .string()
      .optional()
      .transform((value) => value?.trim() ?? "")
      .refine(
        (value) => value === "" || /^\+?[0-9 ()/-]{7,20}$/.test(value),
        "Bitte geben Sie eine gültige Telefonnummer an."
      ),
    company: z.string().optional(),
    service: z.enum(["web", "seo", "reservierung", "fuhrpark", "beratung"], {
      error: "Bitte wählen Sie einen Leistungsbereich aus.",
    }),
    message: z
      .string()
      .min(25, "Erzählen Sie uns bitte kurz mehr über Ihr Projekt."),
    consent: z
      .boolean()
      .refine((value) => value === true, "Bitte akzeptieren Sie die Datenschutzerklärung."),
    newsletter: z.boolean().optional(),
    token: z.string().optional(),
    honey: z.string().optional(),
  })
  .refine(
    (values) => {
      if (values.honey && values.honey.length > 0) return false;
      return true;
    },
    {
      message: "Spam erkannt.",
      path: ["honey"],
    }
  );

export const authEmailSchema = z.object({
  email: z
    .string()
    .min(1, "E-Mail ist erforderlich.")
    .email("Bitte geben Sie eine gültige E-Mail-Adresse an."),
});

export const consentSchema = z.object({
  necessary: z.literal(true),
  comfort: z.boolean().default(false),
  analytics: z.boolean().default(false),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type ContactFormInput = z.input<typeof contactSchema>;
export type AuthEmailValues = z.infer<typeof authEmailSchema>;
export type ConsentPreferences = z.infer<typeof consentSchema>;
