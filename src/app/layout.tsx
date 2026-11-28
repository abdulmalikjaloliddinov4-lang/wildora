import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// All three fonts include Cyrillic and Latin Extended (Uzbek oʻ / gʻ)
const display = Playfair_Display({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-display", style: ["normal", "italic"], weight: ["400", "500", "600", "700"] });
const sans = Inter({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-mono", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: "WILDORA — The Living Archive of Wild Earth", template: "%s · WILDORA" },
  description: "A cinematic wildlife encyclopedia: history, prehistoric ancestors, lifestyle, diet and real sounds of wild animals. English, Русский, Oʻzbekcha.",
};
export const viewport: Viewport = { themeColor: "#0B0F0C" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="grain">{children}</body>
    </html>
  );
}
