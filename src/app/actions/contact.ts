"use server";

import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { contactSchema, type ContactFormInput } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";
import {
  sendContactConfirmation,
  sendContactNotification,
  verifyTransporter,
} from "@/lib/mailer";
import { trackEvent } from "@/lib/analytics";

export type ContactActionResult =
  | { success: true }
  | {
      success: false;
      fieldErrors?: Record<string, string[]>;
      formError?: string;
    };

export async function submitContact(values: ContactFormInput): Promise<ContactActionResult> {
  const parsed = contactSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      fieldErrors: parsed.error.flatten().fieldErrors,
      formError: "Bitte prüfen Sie Ihre Eingaben.",
    };
  }

  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") ?? headersList.get("x-real-ip");
  const limited = rateLimit(ip);

  if (!limited.success) {
    return {
      success: false,
      formError: `Zu viele Anfragen. Bitte versuchen Sie es in ${limited.retryAfter} Sekunden erneut.`,
    };
  }

  if (parsed.data.honey) {
    return { success: true };
  }

  const lead = await prisma.lead.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company: parsed.data.company,
      service: parsed.data.service,
      message: parsed.data.message,
      newsletter: Boolean(parsed.data.newsletter),
    },
  });

  verifyTransporter().catch((error) => {
    console.warn("[mailer] verification failed", error);
  });

  await Promise.allSettled([
    sendContactNotification({
      name: lead.name,
      email: lead.email,
      phone: lead.phone ?? undefined,
      company: lead.company ?? undefined,
      service: lead.service,
      message: lead.message,
    }),
    sendContactConfirmation({
      name: lead.name,
      email: lead.email,
      phone: lead.phone ?? undefined,
      company: lead.company ?? undefined,
      service: lead.service,
      message: lead.message,
    }),
  ]);

  trackEvent({ name: "lead_submitted", payload: { service: lead.service } });

  return { success: true };
}
