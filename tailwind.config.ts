import type { Config } from "tailwindcss";

// Tokens from the Stitch "Wildora" design system (DESIGN.md)
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#0B0F0C",
        mid: "#141A16",
        card: "#1C241F",
        gold: { DEFAULT: "#D4A24C", light: "#F3BE65" },
        moss: { DEFAULT: "#6B8F5E", light: "#AAD19B" },
        ember: "#FFB68F",
        ivory: "#F3EFE6",
        muted: "#A8B0A6",
        hair: "rgba(243,239,230,0.08)",
        status: {
          LC: "#5FA36B", NT: "#8FBA5A", VU: "#E0B341", EN: "#E07A3C", CR: "#C9483B", EW: "#6b6b6b", EX: "#8A2B2B",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: { card: "1.25rem" },
      maxWidth: { page: "1440px" },
      boxShadow: {
        glass: "0 12px 40px rgba(0,0,0,0.45)",
        glow: "0 0 40px rgba(212,162,76,0.35)",
      },
      keyframes: {
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        shimmer: { from: { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } },
      },
      animation: {
        floaty: "floaty 4s ease-in-out infinite",
        marquee: "marquee 60s linear infinite",
        shimmer: "shimmer 2.4s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
