"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Thermometer, Sparkles } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/i18n/context";
import { animals, animalBySlug } from "@/data/animals";
import { biomes } from "@/data/biomes";
import type { Habitat } from "@/data/types";
import { l } from "@/data/l";
import { Globe } from "@/components/Globe";
import { Chip, Counter, Kicker, Reveal, SectionHeader, StatusPill, TiltCard, WildImage, btnPrimary, linkMono } from "@/components/ui";

const hex = (h: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];

export function HabitatsPage() {
  const { t, tr, href } = useI18n();
  const [sel, setSel] = useState<Habitat>("savanna");
  const biome = biomes.find((b) => b.id === sel)!;
  const residents = (h: Habitat) => animals.filter((a) => a.habitats.includes(h));
  const markers = biomes.map((b) => ({ location: b.coords, size: b.id === sel ? 0.12 : 0.05, color: hex(b.color) }))
    .concat(residents(sel).flatMap((a) => a.coords.map((c) => ({ location: c, size: 0.035, color: hex("#F3EFE6") }))));
  const keystone = animalBySlug[biome.image];

  return (
    <div className="pt-32">
      <section className="page">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Reveal><Kicker>{t.habitats.kicker}</Kicker></Reveal>
            <Reveal delay={0.05}><h1 className="mt-4 font-display text-5xl font-semibold md:text-7xl">{t.habitats.title} <span className="italic text-gold-light">{t.habitats.titleItalic}</span></h1></Reveal>
          </div>
          <Reveal delay={0.1}><p className="text-lg text-muted">{t.habitats.text}</p></Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="panel mt-10 grid grid-cols-1 divide-y divide-hair sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-6">
              <p className="font-display text-4xl text-gold-light"><Counter to={biomes.length} /></p>
              <p className="mt-1 text-sm text-muted">{t.habitats.biomesTitle}</p>
            </div>
            <div className="p-6">
              <p className="font-display text-4xl text-moss-light"><Counter to={animals.length} /></p>
              <p className="mt-1 text-sm text-muted">{t.habitats.species}</p>
            </div>
            <div className="p-6">
              <p className="font-display text-4xl text-ember">−68° / +54°</p>
              <p className="mt-1 text-sm text-muted">{tr(l("Temperature extremes where wild animals live", "Температурные пределы обитания диких животных", "Yovvoyi hayvonlar yashaydigan harorat chegaralari"))}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* GLOBE */}
      <section className="page mt-10">
        <div className="panel relative overflow-hidden p-5 md:p-8">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {biomes.map((b) => (
              <Chip key={b.id} active={sel === b.id} onClick={() => setSel(b.id)}>
                <span className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: b.color }} />{t.habitat[b.id]}
              </Chip>
            ))}
          </div>
          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div className="relative">
              <Globe markers={markers} focus={biome.coords} className="mx-auto max-w-[580px]" />
              <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-wider text-muted">{t.habitats.rotate}</p>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={sel} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}
                className="glass rounded-card p-6">
                <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em]" style={{ color: biome.color }}>
                  <span>{biome.share} {tr(land)}</span>
                </p>
                <h2 className="mt-3 font-display text-3xl">{t.habitat[sel]}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">{tr(biome.text)}</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-night/60 p-3">
                    <p className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted"><Thermometer size={11} /> {t.habitats.climate}</p>
                    <p className="mt-1 text-sm text-gold-light">{tr(biome.climate)}</p>
                  </div>
                  <div className="rounded-xl bg-night/60 p-3">
                    <p className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted"><Sparkles size={11} /> {t.habitats.force}</p>
                    <p className="mt-1 text-sm text-ivory/85">{tr(biome.force)}</p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2">
                  {residents(sel).map((a) => (
                    <li key={a.slug}>
                      <Link href={href(`/animals/${a.slug}`)} className="flex items-center gap-3 rounded-xl bg-night/60 p-2 pr-3 transition hover:bg-night">
                        <WildImage media={a.image} alt={tr(a.name)} width={120} className="h-10 w-10 shrink-0 rounded-lg" />
                        <span className="flex-1 text-sm">{tr(a.name)}</span>
                        <StatusPill status={a.status} short />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={href(`/animals/${keystone.slug}`)} className={`${btnPrimary} mt-6 w-full`}>{tr(keystone.name)} <ArrowRight size={16} /></Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* BIOME CARDS */}
      <section className="page section">
        <SectionHeader kicker={t.habitats.kicker} title={t.habitats.biomesTitle} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {biomes.map((b, i) => {
            const a = animalBySlug[b.image];
            const res = residents(b.id);
            return (
              <Reveal key={b.id} delay={(i % 3) * 0.08}>
                <TiltCard max={5} className="h-full rounded-card">
                  <div className="panel flex h-full flex-col overflow-hidden">
                    <div className="relative h-52">
                      <WildImage media={a.hero ?? a.image} alt={t.habitat[b.id]} width={800} className="h-full w-full" />
                      <div className="scrim absolute inset-0" />
                      <span className="absolute left-4 top-4 rounded-full bg-night/70 px-2.5 py-1 font-mono text-[10px] backdrop-blur" style={{ color: b.color }}>● {b.share} {tr(land)}</span>
                      <h3 className="absolute bottom-4 left-5 font-display text-3xl">{t.habitat[b.id]}</h3>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-sm leading-relaxed text-muted">{tr(b.text)}</p>
                      <div className="mt-4 rounded-xl bg-night/60 p-3">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-gold">{t.habitats.force}</p>
                        <p className="mt-1 text-sm">{tr(b.force)}</p>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-5">
                        <div className="flex -space-x-2">
                          {res.slice(0, 4).map((r) => (
                            <WildImage key={r.slug} media={r.image} alt={tr(r.name)} width={100} className="h-8 w-8 rounded-full border-2 border-card" />
                          ))}
                        </div>
                        <button onClick={() => { setSel(b.id); window.scrollTo({ top: 300, behavior: "smooth" }); }} className={linkMono}>
                          {res.length} {t.habitats.species} <ArrowRight size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}

const land = l("of Earth’s land", "суши Земли", "quruqlik ulushi");
