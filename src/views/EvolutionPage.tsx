"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/context";
import { animals } from "@/data/animals";
import { ancestors } from "@/data/ancestors";
import type { Animal } from "@/data/types";
import { AncestorPlate } from "@/components/AncestorPlate";
import { Chip, Kicker, Reveal, SectionHeader, WildImage, btnPrimary, linkMono } from "@/components/ui";
import { cn } from "@/lib/utils";
import { l } from "@/data/l";

type Clade = "all" | "felids" | "canids" | "bears" | "others";
const clades: { id: Clade; label: ReturnType<typeof l>; match: (a: Animal) => boolean }[] = [
  { id: "all", label: l("All lineages", "Все линии", "Barcha nasllar"), match: () => true },
  { id: "felids", label: l("Cats", "Кошачьи", "Mushuksimonlar"), match: (a) => a.classification.family === "Felidae" },
  { id: "canids", label: l("Dogs", "Псовые", "Itsimonlar"), match: (a) => a.classification.family === "Canidae" },
  { id: "bears", label: l("Bears", "Медведи", "Ayiqlar"), match: (a) => a.classification.family === "Ursidae" },
  { id: "others", label: l("Elephants, apes, birds & reptiles", "Слоны, приматы, птицы и рептилии", "Fillar, primatlar, qushlar va sudralib yuruvchilar"), match: (a) => !["Felidae", "Canidae", "Ursidae"].includes(a.classification.family) },
];

const eras = [
  { from: 252, to: 66, name: l("Mesozoic", "Мезозой", "Mezozoy") },
  { from: 66, to: 56, name: l("Paleocene", "Палеоцен", "Paleotsen") },
  { from: 56, to: 33.9, name: l("Eocene", "Эоцен", "Eotsen") },
  { from: 33.9, to: 23, name: l("Oligocene", "Олигоцен", "Oligotsen") },
  { from: 23, to: 5.3, name: l("Miocene", "Миоцен", "Miotsen") },
  { from: 5.3, to: 2.58, name: l("Pliocene", "Плиоцен", "Pliotsen") },
  { from: 2.58, to: 0.0117, name: l("Pleistocene", "Плейстоцен", "Pleystotsen") },
];

// log time scale so 250 Myr and 10,000 years both fit
const W = 1000, PAD_L = 150, PAD_R = 40;
const x = (mya: number) => {
  const max = Math.log10(260), min = Math.log10(0.05);
  const v = Math.log10(Math.max(mya, 0.05));
  return PAD_L + ((max - v) / (max - min)) * (W - PAD_L - PAD_R);
};
const familyColor: Record<string, string> = { Felidae: "#D4A24C", Canidae: "#AAD19B", Ursidae: "#FFB68F", Elephantidae: "#9fc3d6", Hominidae: "#c7a6e0", Accipitridae: "#F3BE65", Crocodylidae: "#5FA36B" };

export function EvolutionPage() {
  const { t, tr, href, locale } = useI18n();
  const [clade, setClade] = useState<Clade>("all");
  const [sel, setSel] = useState<string | null>(null);
  const rows = useMemo(() => animals.filter(clades.find((c) => c.id === clade)!.match), [clade]);
  const ROW = 72, TOP = 74, H = TOP + rows.length * ROW + 20;
  const selected = sel ? ancestors[sel] : null;
  const descendants = sel ? animals.filter((a) => a.ancestry.includes(sel)) : [];

  return (
    <div className="pt-32">
      <section className="page">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal><Kicker>{t.evolution.kicker}</Kicker></Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.02] md:text-7xl">
                {t.evolution.title}<br /><span className="italic text-gold-light">{t.evolution.titleItalic}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}><p className="mt-5 max-w-xl text-lg text-muted">{t.evolution.text}</p></Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="panel grid grid-cols-3 divide-x divide-hair text-center">
              {[[Object.keys(ancestors).length, l("Ancestors", "Предков", "Ajdodlar")], [animals.length, l("Living species", "Живых видов", "Tirik turlar")], [7, l("Epochs", "Эпох", "Davrlar")]].map(([n, lab], i) => (
                <div key={i} className="px-5 py-4">
                  <p className="font-display text-3xl text-gold-light">{n as number}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{tr(lab as ReturnType<typeof l>)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto">
          {clades.map((c) => <Chip key={c.id} active={clade === c.id} onClick={() => { setClade(c.id); setSel(null); }}>{tr(c.label)}</Chip>)}
        </div>
      </section>

      <section className="page mt-6 pb-24">
        <div className="relative grid gap-5 lg:grid-cols-[1fr_360px]">
          <div className="panel dot-grid overflow-x-auto" data-lenis-prevent-wheel="false">
            <svg viewBox={`0 0 ${W} ${H}`} className="min-w-[860px]" role="img" aria-label={t.evolution.title}>
              {/* era bands */}
              {eras.map((e, i) => (
                <g key={i}>
                  <rect x={x(e.from)} y={0} width={x(e.to) - x(e.from)} height={H} fill={i % 2 ? "rgba(243,239,230,0.025)" : "transparent"} />
                  {x(e.to) - x(e.from) > 58 && <text x={(x(e.from) + x(e.to)) / 2} y={24} textAnchor="middle" className="fill-ivory/70 font-mono" fontSize="11">{tr(e.name)}</text>}
                  {(i === 0 || x(e.from) - x(eras[i - 1].from) > 40) && <text x={x(e.from) + 3} y={42} className="fill-gold/70 font-mono" fontSize="9">{e.from} Ma</text>}
                </g>
              ))}
              <line x1={PAD_L} x2={W - PAD_R} y1={52} y2={52} stroke="rgba(243,239,230,0.12)" />
              <text x={W - PAD_R} y={42} textAnchor="end" className="fill-moss-light font-mono" fontSize="9">{t.common.today}</text>

              {rows.map((a, r) => {
                const y = TOP + r * ROW + ROW / 2;
                const color = familyColor[a.classification.family] ?? "#D4A24C";
                const pts = a.ancestry.map((id) => ({ id, x: x(ancestors[id].mya) }));
                const endX = W - PAD_R - 6;
                return (
                  <g key={a.slug}>
                    <text x={14} y={y + 4} className="fill-ivory font-sans" fontSize="13">{tr(a.name)}</text>
                    <motion.path
                      d={`M ${pts[0].x} ${y} L ${endX} ${y}`}
                      stroke={color} strokeWidth={2} fill="none" strokeOpacity={0.55}
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: r * 0.08, ease: "easeInOut" }}
                    />
                    {pts.map((p, i) => {
                      const anc = ancestors[p.id];
                      const on = sel === p.id;
                      return (
                        <g key={p.id} className="cursor-pointer" onClick={() => setSel(p.id)} role="button" aria-label={anc.name}>
                          <motion.circle cx={p.x} cy={y} r={on ? 10 : 7}
                            fill={anc.relative ? "#141A16" : color} stroke={color} strokeWidth={2}
                            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + r * 0.08 + i * 0.1 }}
                            style={{ transformOrigin: `${p.x}px ${y}px` }} />
                          {on && <circle cx={p.x} cy={y} r={16} fill="none" stroke={color} strokeOpacity={0.5}><animate attributeName="r" values="10;18;10" dur="2s" repeatCount="indefinite" /></circle>}
                          <text x={p.x} y={i % 2 ? y + 22 : y - 13} textAnchor="middle" className={cn("font-mono", on ? "fill-gold" : "fill-muted")} fontSize="9">{anc.name.replace(/^Early /, "").split(" ")[0]}</text>
                        </g>
                      );
                    })}
                    <Link href={href(`/animals/${a.slug}`)}>
                      <circle cx={endX} cy={y} r={9} fill={color} className="cursor-pointer">
                        <animate attributeName="opacity" values="1;0.6;1" dur="2.4s" repeatCount="indefinite" />
                      </circle>
                    </Link>
                  </g>
                );
              })}
            </svg>
            <div className="flex flex-wrap gap-4 border-t border-hair px-5 py-3 font-mono text-[10px] text-muted">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-gold" /> {t.evolution.lineage}</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border-2 border-gold bg-mid" /> {t.common.sister}</span>
              <span className="ml-auto">{tr(l("Click any node to explore", "Нажмите на любой узел", "Istalgan tugunni bosing"))}</span>
            </div>
          </div>

          {/* Drawer */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.aside key={selected.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} className="panel overflow-hidden">
                  <div className="flex items-start justify-between gap-3 border-b border-hair p-5">
                    <div>
                      <span className="rounded-full bg-gold/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-gold">{selected.relative ? t.common.sister : t.evolution.lineage}</span>
                      <h3 className="mt-3 font-display text-2xl italic">{selected.name}</h3>
                      <p className="font-mono text-[11px] text-gold-light">{tr(selected.era)}</p>
                    </div>
                    <button onClick={() => setSel(null)} aria-label={t.nav.close} className="text-muted hover:text-ivory"><X size={18} /></button>
                  </div>
                  <div className="space-y-5 p-5">
                    <AncestorPlate a={selected} className="aspect-[16/10]" />
                    <p className="text-sm leading-relaxed text-ivory/80">{tr(selected.text)}</p>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{l("Living descendants in Wildora", "Живые потомки в Wildora", "Wildora’dagi tirik avlodlar")[locale]}</p>
                      <ul className="mt-3 space-y-2">
                        {descendants.map((d) => (
                          <li key={d.slug}>
                            <Link href={href(`/animals/${d.slug}`)} className="flex items-center gap-3 rounded-xl bg-night/60 p-2 pr-4 transition hover:bg-night">
                              <WildImage media={d.image} alt={tr(d.name)} width={120} className="h-10 w-10 shrink-0 rounded-lg" />
                              <span className="flex-1 text-sm">{tr(d.name)}</span>
                              <ArrowRight size={14} className="text-gold" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.aside>
              ) : (
                <motion.aside key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="panel p-6">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-gold">{t.evolution.select}</p>
                  <p className="mt-3 font-display text-2xl">{t.evolution.start}</p>
                  <p className="mt-2 text-sm text-muted">{t.evolution.text}</p>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {["miacids", "proailurus", "eritherium", "archosaurs"].map((id) => (
                      <button key={id} onClick={() => setSel(id)} className="rounded-xl bg-night/60 px-3 py-3 text-left transition hover:bg-night">
                        <span className="block font-display text-sm italic">{ancestors[id].name}</span>
                        <span className="font-mono text-[10px] text-gold">~{ancestors[id].mya} Ma</span>
                      </button>
                    ))}
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="section border-t border-hair bg-mid">
        <div className="page">
          <SectionHeader kicker={t.evolution.milestonesKicker} title={t.evolution.milestonesTitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {[["66", t.evolution.m1t, t.evolution.m1d, "/explore"], ["6 – 4", t.evolution.m2t, t.evolution.m2d, "/animals/snow-leopard"], ["0.05 – 0.01", t.evolution.m3t, t.evolution.m3d, "/animals/african-lion"]].map(([age, title, d, link], i) => (
              <Reveal key={i} delay={i * 0.08}>
                <Link href={href(link)} className="panel group flex h-full flex-col p-7 transition hover:-translate-y-1 hover:border-gold/30">
                  <span className="w-fit rounded-full bg-night/70 px-3 py-1 font-mono text-[10px] text-gold">{age} {t.common.mya}</span>
                  <h3 className="mt-6 font-display text-2xl">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{d}</p>
                  <span className={`${linkMono} mt-6`}>{t.evolution.open} <ArrowRight size={12} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="panel mt-10 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-gold">{t.nav.compare}</p>
                <p className="mt-2 font-display text-3xl">{t.compare.title}</p>
                <p className="mt-2 text-muted">{t.compare.text}</p>
              </div>
              <Link href={href("/compare")} className={btnPrimary}>{t.nav.compare} <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
