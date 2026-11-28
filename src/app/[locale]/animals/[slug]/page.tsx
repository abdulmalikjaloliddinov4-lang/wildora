import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { animals, animalBySlug } from "@/data/animals";
import { isLocale } from "@/i18n/config";
import { AnimalPage } from "@/views/AnimalPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return animals.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = animalBySlug[slug];
  if (!a || !isLocale(locale)) return {};
  return { title: `${a.name[locale]} (${a.sci})`, description: a.tagline[locale] };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!animalBySlug[slug]) notFound();
  return <AnimalPage slug={slug} />;
}
