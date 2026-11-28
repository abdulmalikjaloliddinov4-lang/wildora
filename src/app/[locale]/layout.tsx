import { notFound } from "next/navigation";
import { I18nProvider } from "@/i18n/context";
import { isLocale, locales } from "@/i18n/config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AudioProvider } from "@/components/audio/AudioProvider";
import { MiniPlayer } from "@/components/audio/MiniPlayer";
import { SmoothScroll } from "@/components/SmoothScroll";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <I18nProvider locale={locale}>
      <AudioProvider>
        <SmoothScroll />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <MiniPlayer />
      </AudioProvider>
    </I18nProvider>
  );
}
