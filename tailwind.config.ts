import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#D4AF37",
        midnight: "#0B0B0C",
        slate: {
          950: "#0A0A0B",
          900: "#111113",
          800: "#1C1C1F",
          700: "#2A2A30",
          600: "#3A3A42",
          500: "#4F4F59",
          400: "#6B6B78",
          300: "#8E8E9C",
          200: "#B2B2C1",
          100: "#DADAE2",
          50: "#F4F4F8",
        },
        ivory: "#F8F6F0",
        platinum: "#E5E3DC",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(120deg, rgba(12,12,13,0) 0%, rgba(212,175,55,0.45) 50%, rgba(12,12,13,0) 100%)",
      },
      boxShadow: {
        glow: "0 25px 45px -20px rgba(212, 175, 55, 0.4)",
        elevated:
          "0 18px 40px -18px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      },
      borderRadius: {
        "5xl": "32px",
      },
      typography: ({ theme }: { theme: (path: string) => string }) => ({
        gold: {
          css: {
            "--tw-prose-body": theme("colors.slate.200"),
            "--tw-prose-headings": theme("colors.ivory"),
            "--tw-prose-links": theme("colors.gold"),
            "--tw-prose-bold": theme("colors.ivory"),
            "--tw-prose-quotes": theme("colors.gold"),
            "--tw-prose-code": theme("colors.gold"),
            "--tw-prose-invert-body": theme("colors.slate.200"),
          },
        },
      }),
    },
  },
  plugins: [typography],
};

export default config;
