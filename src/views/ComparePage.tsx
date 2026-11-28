"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftRight, ArrowRight, ChevronDown, GitBranch } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/context";
import { animals, animalBySlug } from "@/data/animals";
import { ancestors } from "@/data/ancestors";
import type { Animal } from "@/data/types";
import { PlayButton } from "@/components/audio/Waveform";
import { Chip, Kicker, Reveal, StatusPill, WildImage, linkMono } from "@/components/ui";
import { cn } from "@/lib/utils";
import { fmt } from "@/i18n/config";
import { l } from "@/data/l";

const presets: [string, string][] = [
  ["african-lion", "siberian-tiger"], ["polar-bear", "brown-bear"], ["cheetah", "snow-leopard"], ["african-elephant", "mountain-gorilla"], ["golden-eagle", "nile-crocodile"],
];

function sharedAncestor(a: Animal, b: Animal) {
  const shared = a.ancestry.filter((id) => b.ancestry.includes(id));
  if (shared.length) return { name: ancestors[shared[shared.length - 1]].name, mya: ancestors[shared[shared.length - 1]].mya, text: ancestors[shared[shared.length - 1]].text };
  if (a.classification.class === "Mammalia" && b.classification.class === "Mammalia")
    return { name: "Early placental mammals", mya: 90, text: l("Small, shrew-like mammals living alongside the dinosaurs, ancestors of almost every living mammal.", "Мелкие, похожие на землероек звери, жившие рядом с динозаврами, — предки почти всех современных млекопитающих.", "Dinozavrlar bilan birga yashagan, yerqazarga oʻxshash mayda sutemizuvchilar — deyarli barcha tirik sutemizuvchilarning ajdodlari.") };
  if (["Aves", "Reptilia"].includes(a.classification.class) && ["Aves", "Reptilia"].includes(b.classification.class))
    return { name: ancestors.archosaurs.name, mya: ancestors.archosaurs.mya, text: ancestors.archosaurs.text };
  return { name: "Early amniotes", mya: 320, text: l("The first animals to lay shelled eggs on land, ancestors of all mammals, reptiles and birds.", "Первые животные, откладывавшие яйца в скорлупе на суше, — предки всех млекопитающих, рептилий и птиц.", "Quruqlikda poʻstli tuxum qoʻygan ilk hayvonlar — barcha sutemizuvchi, sudralib yuruvchi va qushlarning ajdodlari.") };
}

function Picker({ value, onChange, label, exclude }: { value: string; onChange: (s: string) => void; label: string; exclude: string }) {
  const { tr } = useI18n();
  const a = animalBySlug[value];
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen((o) => !o)} className="panel flex w-full items-center gap-4 p-3 pr-5 text-left transition hover:border-gold/30" aria-expanded={open}>
        <WildImage media={a.image} alt={tr(a.name)} width={160} className="h-14 w-14 shrink-0 rounded-xl" />
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-[10px] uppercase tracking-wider text-gold">{label}</span>
          <span className="block truncate font-display text-xl">{tr(a.name)}</span>
          <span className="block truncate font-mono text-[11px] italic text-muted">{a.sci}</span>
        </span>
        <ChevronDown size={18} className={cn("text-muted transition", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} data-lenis-prevent
            className="glass absolute inset-x-0 top-full z-30 mt-2 max-h-80 overflow-y-auto rounded-2xl p-2">
            {animals.filter((x) => x.slug !== exclude).map((x) => (
              <li key={x.slug}>
                <button onClick={() => { onChange(x.slug); setOpen(false); }}
                  className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-ivory/[0.07]", x.slug === value && "text-gold")}>
                  <WildImage media={x.image} alt="" width={80} className="h-8 w-8 rounded-lg" /> {tr(x.name)}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ComparePage() {
  const { t, tr, href, locale } = useI18n();
  const [A, setA] = useState("african-lion");
  const [B, setB] = useState("siberian-tiger");
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const a = p.get("a"), b = p.get("b");
    if (a && animalBySlug[a]) setA(a);
    if (b && animalBySlug[b] && b !== a) setB(b);
  }, []);
  const a = animalBySlug[A], b = animalBySlug[B];
  const lca = sharedAncestor(a, b);

  const rows = [
    { label: t.common.weight, va: a.stats.weight[1], vb: b.stats.weight[1], unit: t.common.kg, show: (x: Animal) => `${fmt(x.stats.weight[0], locale)}–${fmt(x.stats.weight[1], locale)}` },
    { label: `${t.common.length} / ${t.common.wingspan}`, va: a.stats.length[1], vb: b.stats.length[1], unit: t.common.m, show: (x: Animal) => `${fmt(x.stats.length[0], locale)}–${fmt(x.stats.length[1], locale)}` },
    { label: t.common.speed, va: a.stats.speed, vb: b.stats.speed, unit: t.common.kmh, show: (x: Animal) => `${x.stats.speed}` },
    { label: t.common.lifespan, va: a.stats.lifespan[1], vb: b.stats.lifespan[1], unit: t.common.years, show: (x: Animal) => `${x.stats.lifespan[0]}–${x.stats.lifespan[1]}` },
    { label: t.common.population, va: a.stats.population, vb: b.stats.population, unit: "", show: (x: Animal) => `~${fmt(x.stats.population, locale)}` },
  ];
  const ratio = a.stats.weight[1] / b.stats.weight[1];

  return (
    <div className="pt-32">
      <section className="page">
        <Reveal><Kicker>{t.compare.kicker}</Kicker></Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
            {t.compare.title}: <span className="italic text-gold-light">{tr(a.name)}</span> <span className="text-ivory/50">vs</span> <span className="italic text-moss-light">{tr(b.name)}</span>
          </h1>
        </Reveal>
        <Reveal delay={0.1}><p className="mt-4 max-w-2xl text-lg text-muted">{t.compare.text}</p></Reveal>

        <div className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto">
          <span className="mr-1 shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted">{t.compare.presets}:</span>
          {presets.map(([x, y]) => (
            <Chip key={x + y} active={A === x && B === y} onClick={() => { setA(x); setB(y); }}>{tr(animalBySlug[x].name)} vs {tr(animalBySlug[y].name)}</Chip>
          ))}
        </div>

        <div className="mt-6 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <Picker value={A} onChange={setA} label={t.compare.alpha} exclude={B} />
          <button onClick={() => { setA(B); setB(A); }} aria-label="Swap"
            className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-hair bg-card text-gold transition hover:rotate-180 hover:border-gold/40">
            <ArrowLeftRight size={18} />
          </button>
          <Picker value={B} onChange={setB} label={t.compare.beta} exclude={A} />
        </div>
      </section>

      {/* Hero duel */}
      <section className="page mt-8 grid gap-4 lg:grid-cols-[1fr_200px_1fr]">
        {[a, b].map((x, i) => (
          <AnimatePresence mode="wait" key={i}>
            <motion.div key={x.slug} initial={{ opacity: 0, x: i ? 40 : -40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
              className={cn("relative min-h-[420px] overflow-hidden rounded-card border border-hair", i === 1 && "lg:order-3")}>
              <WildImage media={x.hero ?? x.image} alt={tr(x.name)} width={1000} className="!absolute inset-0" />
              <div className="scrim absolute inset-0" />
              <div className="absolute inset-x-5 top-5 flex justify-between">
                <StatusPill status={x.status} className="backdrop-blur" />
                {x.sounds[0] && <PlayButton track={{ ...x.sounds[0], animal: x }} size={38} />}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-[11px] italic text-muted">{x.sci}</p>
                <h2 className="font-display text-4xl">{tr(x.name)}</h2>
                <p className="mt-2 line-clamp-2 text-sm text-ivory/75">{tr(x.tagline)}</p>
                <Link href={href(`/animals/${x.slug}`)} className={`${linkMono} mt-4`}>{t.common.monograph} <ArrowRight size={12} /></Link>
              </div>
            </motion.div>
          </AnimatePresence>
        ))}
        <div className="panel flex flex-col items-center justify-center gap-4 p-6 text-center lg:order-2">
          <p className="font-mono text-[10px] uppercase tracking-wider text-gold">{t.common.weight}</p>
          <div className="relative h-32 w-32">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#AAD19B" strokeWidth="9" />
              <motion.circle cx="50" cy="50" r="42" fill="none" stroke="#D4A24C" strokeWidth="9"
                animate={{ pathLength: ratio / (1 + ratio) }} transition={{ duration: 1 }} />
            </svg>
            <div className="absolute inset-0 grid place-items-center font-mono text-xs">
              <span>1 : {(1 / ratio).toFixed(2)}</span>
            </div>
          </div>
          <p className="font-display text-4xl text-ivory/40">{t.compare.vs}</p>
        </div>
      </section>

      {/* Bars */}
      <section className="page section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl">{t.compare.grid}</h2>
          <div className="flex gap-4 font-mono text-[11px]">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-gold" />{tr(a.name)}</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-moss-light" />{tr(b.name)}</span>
          </div>
        </div>
        <div className="space-y-3">
          {rows.map((r) => {
            const max = Math.max(r.va, r.vb) || 1;
            const winA = r.va > r.vb, tie = r.va === r.vb;
            return (
              <Reveal key={r.label}>
                <div className="panel p-4">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
                    <span className="text-gold-light">{r.show(a)} {r.unit}</span>
                    <span className="flex items-center gap-2 text-center uppercase tracking-wider text-ivory/80">
                      {r.label}
                      {!tie && <span className={cn("rounded-full px-2 py-0.5 text-[9px]", winA ? "bg-gold/15 text-gold" : "bg-moss/25 text-moss-light")}>{t.compare.edge}: {tr(winA ? a.name : b.name)}</span>}
                    </span>
                    <span className="text-moss-light">{r.show(b)} {r.unit}</span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-1">
                    <div className="flex h-2.5 justify-end overflow-hidden rounded-l-full bg-ivory/5">
                      <motion.div className="h-full rounded-l-full bg-gold" initial={{ width: 0 }} whileInView={{ width: `${(r.va / max) * 100}%` }} animate={{ width: `${(r.va / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.9 }} />
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-r-full bg-ivory/5">
                      <motion.div className="h-full rounded-r-full bg-moss-light" initial={{ width: 0 }} whileInView={{ width: `${(r.vb / max) * 100}%` }} animate={{ width: `${(r.vb / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.9 }} />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
          <div className="grid gap-3 md:grid-cols-3">
            {[[t.common.diet, (x: Animal) => t.diet[x.diet]], [t.common.activity, (x: Animal) => t.activity[x.activity]], [t.common.habitat, (x: Animal) => t.habitat[x.habitats[0]]]].map(([lab, f]) => (
              <div key={lab as string} className="panel p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{lab as string}</p>
                <p className="mt-2 flex justify-between gap-3 text-sm"><span className="text-gold-light">{(f as (x: Animal) => string)(a)}</span><span className="text-moss-light">{(f as (x: Animal) => string)(b)}</span></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shared ancestry */}
      <section className="section border-t border-hair bg-mid">
        <div className="page">
          <Reveal><Kicker><GitBranch size={12} /> {t.compare.ancestry}</Kicker></Reveal>
          <Reveal delay={0.05}><h2 className="mt-4 max-w-3xl font-display text-4xl md:text-5xl">{t.compare.sharedText} <span className="italic text-gold-light">{lca.name}</span></h2></Reveal>
          <Reveal delay={0.1}>
            <div className="panel mt-10 p-6 md:p-10">
              <svg viewBox="0 0 600 220" className="w-full max-w-3xl" aria-hidden>
                <motion.path d="M 60 110 C 200 110, 220 40, 540 40" stroke="#D4A24C" strokeWidth="3" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
                <motion.path d="M 60 110 C 200 110, 220 180, 540 180" stroke="#AAD19B" strokeWidth="3" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.2 }} />
                <circle cx="60" cy="110" r="10" fill="#0B0F0C" stroke="#F3EFE6" strokeWidth="2" />
                <circle cx="540" cy="40" r="9" fill="#D4A24C" />
                <circle cx="540" cy="180" r="9" fill="#AAD19B" />
                <text x="60" y="145" textAnchor="middle" fill="#A8B0A6" fontSize="12" fontFamily="monospace">~{lca.mya >= 1 ? lca.mya : lca.mya} Ma</text>
                <text x="530" y="24" textAnchor="end" fill="#F3BE65" fontSize="14">{tr(a.name)}</text>
                <text x="530" y="208" textAnchor="end" fill="#AAD19B" fontSize="14">{tr(b.name)}</text>
              </svg>
              <p className="mt-6 max-w-2xl leading-relaxed text-muted">{tr(lca.text)}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
