import nodemailer from "nodemailer";
import { env } from "./env";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465,
  auth:
    env.SMTP_USER && env.SMTP_PASS
      ? {
          user: env.SMTP_USER,
          pass: env.SMTP_PASS,
        }
      : undefined,
});

export async function verifyTransporter() {
  try {
    await transporter.verify();
  } catch (error) {
    console.warn("[mailer] Transporter verify failed", error);
  }
}

type ContactMailPayload = {
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
  company?: string;
};

export async function sendContactNotification(payload: ContactMailPayload) {
  await transporter.sendMail({
    from: env.SMTP_FROM,
    to: env.SMTP_FROM,
    subject: `Neue Lead-Anfrage: ${payload.name} (${payload.service})`,
    html: `
      <h2>Neue Kontaktanfrage</h2>
      <p><strong>Name:</strong> ${payload.name}</p>
      <p><strong>E-Mail:</strong> ${payload.email}</p>
      ${payload.phone ? `<p><strong>Telefon:</strong> ${payload.phone}</p>` : ""}
      ${payload.company ? `<p><strong>Unternehmen:</strong> ${payload.company}</p>` : ""}
      <p><strong>Leistung:</strong> ${payload.service}</p>
      <p><strong>Nachricht:</strong></p>
      <p>${payload.message.replace(/\n/g, "<br />")}</p>
    `,
  });
}

export async function sendContactConfirmation(payload: ContactMailPayload) {
  await transporter.sendMail({
    from: env.SMTP_FROM,
    to: payload.email,
    subject: "Ihre Anfrage bei Sicko Media",
    html: `
      <h2>Vielen Dank für Ihre Anfrage, ${payload.name}!</h2>
      <p>Wir melden uns innerhalb von 24 Stunden mit ersten Ideen und einer passenden Empfehlung.</p>
      <p><strong>Zusammenfassung:</strong></p>
      <ul>
        <li>Leistung: ${payload.service}</li>
        ${
          payload.phone
            ? `<li>Telefon: ${payload.phone}</li>`
            : "<li>Telefon: nicht angegeben</li>"
        }
      </ul>
      <p>Sie möchten ein weiteres Anliegen teilen? Antworten Sie einfach auf diese E-Mail.</p>
      <p>Beste Grüße<br/>Ihr Sicko Media Team</p>
    `,
  });
}
