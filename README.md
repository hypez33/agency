# Sicko Media – Lead-Driven Digital Experiences

Produktionsreifes Next.js 15 Projekt für Sicko Media (Ladenburg, Deutschland). Fokus: hochwertige Lead-Generierung für Webseiten, SEO-Programme, Reservierungssysteme und Fuhrpark-Software. Das Projekt erfüllt DSGVO-Vorgaben, liefert Premium-UI/UX mit mikro-Interaktionen und ist für Performance & Core Web Vitals optimiert.

## Tech Stack
- **Next.js 15 (App Router)** · React 19 · TypeScript
- **Styling:** Tailwind CSS 3, eigene Design Tokens, Motion via Framer Motion
- **State & Forms:** React Hook Form + Zod · Server Actions
- **Animationen:** framer-motion, Lenis (prefers-reduced-motion aware), IntersectionObserver
- **Auth & Backend:** NextAuth (Magic Link), Prisma ORM, PostgreSQL
- **E-Mail:** Nodemailer (lokaler SMTP), Double-Opt-In vorbereitet
- **SEO & Compliance:** next-seo, strukturierte Daten, robots.txt, sitemap, Cookie-Consent
- **Content:** MDX Case Studies, lokale Assets, keine externen CDNs

## Projektstruktur
```
app/
  page.tsx                – Landingpage mit Hero, Features, Portfolio-Teaser, FAQ
  leistungen/             – Leistungsübersicht (Anker: #web, #seo …)
  ueber-uns/              – Mission, Team, Timeline, Werte
  portfolio/              – Filterbares Portfolio (MDX-Metadaten)
  kontakt/                – Kontaktformular (Server Action + Rate Limit)
  login/, login/verify/   – Magic-Link Login
  dashboard/              – Geschütztes Lead-Cockpit (CRUD)
  api/contact/            – DSGVO-konformer Form-Endpunkt
  api/auth/[...nextauth]/ – NextAuth Route Handler
components/               – UI-Bausteine (Reveal, Parallax, MagneticButton, CookieBanner …)
lib/                      – SEO-Konfiguration, Validierungen, Prisma, Mailer, Analytics
content/portfolio/*.mdx   – Case Studies inkl. KPIs, Tags und Text
prisma/schema.prisma      – Datenmodell (User, Lead, Sessions, VerificationToken)
public/platzhalter        – Lokal generierte Platzhalterbilder
```

## Getting Started
1. **Abhängigkeiten installieren**
   ```bash
   npm install
   ```
2. **Umgebung konfigurieren** – `.env.example` kopieren und anpassen:
   ```bash
   cp .env.example .env.local
   ```
   - `DATABASE_URL`: PostgreSQL (docker-compose oder lokaler Server)
   - `NEXTAUTH_SECRET`: z. B. `openssl rand -base64 32`
   - `SMTP_*`: Lokaler SMTP, z. B. [`mailhog`](https://github.com/mailhog/MailHog) oder [`smtp4dev`](https://github.com/rnwood/smtp4dev)
3. **Prisma Schema anwenden**
   ```bash
   npm run db:push
   npm run prisma:generate # optional, erzeugt den Client erneut
   ```
4. **Development Server**
   ```bash
   npm run dev
   ```
   App läuft unter `http://localhost:3000`.

### Lokaler SMTP-Test
- Mailhog Docker Beispiel: `docker run -p 8025:8025 -p 1025:1025 mailhog/mailhog`
- `.env.local` entsprechend setzen (`SMTP_HOST=localhost`, `SMTP_PORT=1025`).

### Quality Tooling
- **Lint:** `npm run lint`
- **Build Check:** `npm run build`
- **Prisma Studio:** `npm run db:studio`

## Features & Compliance
- **Motion Guard:** Alle Animationen respektieren `prefers-reduced-motion`.
- **Cookie Banner:** Lokale Consent-Verwaltung (Notwendig / Komfort / Statistik) ohne externe Tracker.
- **Lead Protection:** Rate-Limit (5/min pro IP), Honeypot, serverseitige Validierung.
- **SEO Ready:** Default & Page-spezifische Meta, strukturierte Daten, OG-Assets, robots/sitemap.
- **A11y:** Fokus-Ring, ARIA Labels, Keyboard-friendly Navigation & Modals.
- **Performance Zielwerte:** LCP < 2.5s, INP < 200ms, CLS < 0.1. Hero nutzt optimierte lokale Assets & lazy revealed Sections.

## Nächste Schritte / Ops
- **Datenbank:** Produktiv `prisma migrate` einführen (z. B. `prisma migrate deploy`).
- **Auth-Mails:** Produktiven SMTP-Dienst (z. B. Postmark) hinterlegen.
- **Analytics:** Optional interne Events erweitern oder an self-hosted Tool (z. B. Umami) anbinden – nur nach Consent.
- **Lighthouse Audits:** Empfohlen `npm run build && npm run start`, danach mit Chrome Lighthouse (Desktop/Performance ≥ 95) validieren.

Viel Erfolg bei der weiteren Umsetzung und Skalierung! 💼⚡️
