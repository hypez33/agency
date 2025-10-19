import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(20),
  NEXTAUTH_URL: z.string().url().optional(),
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().default(1025),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  SMTP_FROM: z.string().email().default("hello@sicko-media.de"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.warn(
    "[env] Fehlende oder invalide Environment-Variablen:",
    parsed.error.flatten().fieldErrors,
  );
}

export const env = parsed.success
  ? parsed.data
  : ({
      DATABASE_URL: "postgres://USER:PASS@HOST:5432/sickomedia",
      NEXTAUTH_SECRET: "changeme",
      NEXTAUTH_URL: "http://localhost:3000",
      SMTP_HOST: "localhost",
      SMTP_PORT: 1025,
      SMTP_USER: "",
      SMTP_PASS: "",
      SMTP_FROM: "hello@sicko-media.de",
    } satisfies z.infer<typeof envSchema>);
