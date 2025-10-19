import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ConsentProvider } from "@/providers/consent-provider";
import { ModalProvider } from "@/providers/modal-provider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";
import { LoginModal } from "@/components/LoginModal";
import { CookieBanner } from "@/components/CookieBanner";
import { LenisProvider } from "@/components/LenisProvider";
import { defaultDescription, defaultTitle, organizationJsonLd, siteUrl } from "@/lib/seo";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Sicko Media",
  },
  description: defaultDescription,
  keywords: [
    "Next.js Agentur",
    "Lead Generierung",
    "SEO Ladenburg",
    "Reservierungssystem",
    "Fuhrpark Software",
  ],
  openGraph: {
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "Sicko Media",
      },
    ],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <body className="bg-midnight text-ivory">
        <LenisProvider>
          <ConsentProvider>
            <ModalProvider>
              <ScrollProgress />
              <div className="mx-auto min-h-screen max-w-[1440px] px-4 pb-16 pt-10 sm:px-6 lg:px-10">
                <Header />
                <main className="mt-16 space-y-32">{children}</main>
                <Footer />
              </div>
              <ContactModal />
              <LoginModal />
              <CookieBanner />
            </ModalProvider>
          </ConsentProvider>
        </LenisProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
