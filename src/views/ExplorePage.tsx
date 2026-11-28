"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, LayoutGrid, List, MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/context";
import { animals, animalBySlug } from "@/data/animals";
import type { Diet, Habitat, Status } from "@/data/types";
import { AnimalCard } from "@/components/AnimalCard";
import { PlayButton } from "@/components/audio/Waveform";
import { Chip, Counter, Kicker, Reveal, StatusPill, WildImage, btnPrimary } from "@/components/ui";
import { cn } from "@/lib/utils";
import { fmt } from "@/i18n/config";

const statusOrder: Status[] = ["CR", "EN", "VU", "NT", "LC"];
const habitatList: Habitat[] = ["savanna", "forest", "rainforest", "arctic", "mountains", "wetlands", "desert"];

export function ExplorePage() {
  const { t, tr, href, locale } = useI18n();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<Status | "all">("all");
  const [habitat, setHabitat] = useState<Habitat | "all">("all");
  const [diet, setDiet] = useState<Diet | "all">("all");
  const [family, setFamily] = useState<string>("all");
  const [sort, setSort] = useState<"az" | "weight" | "threat">("az");
  const [view, setView] = useState<"grid" | "list">("grid");

  const families = useMemo(() => {
    const m = new Map<string, { label: string; n: number }>();
    animals.forEach((a) => {
      const f = a.classification.family;
      m.set(f, { label: tr(a.familyLabel), n: (m.get(f)?.n ?? 0) + 1 });
    });
    return [...m.entries()];
  }, [tr]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const r = animals.filter((a) =>
      (status === "all" || a.status === status) &&
      (habitat === "all" || a.habitats.includes(habitat)) &&
      (diet === "all" || a.diet === diet) &&
      (family === "all" || a.classification.family === family) &&
      (!s || [a.name.en, a.name.ru, a.name.uz, a.sci, a.classification.genus].some((x) => x.toLowerCase().includes(s))),
    );
    return r.sort((a, b) =>
      sort === "az" ? tr(a.name).localeCompare(tr(b.name), locale) :
      sort === "weight" ? b.stats.weight[1] - a.stats.weight[1] :
      statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status),
    );
  }, [q, status, habitat, diet, family, sort, tr, locale]);

  const filtered = status !== "all" || habitat !== "all" || diet !== "all" || family !== "all" || q !== "";
  const clear = () => { setQ(""); setStatus("all"); setHabitat("all"); setDiet("all"); setFamily("all"); };
  const featured = animalBySlug["siberian-tiger"];
  const totalSounds = animals.reduce((n, a) => n + a.sounds.length, 0);
  const label = "font-mono text-[10px] uppercase tracking-[0.12em] text-muted w-28 shrink-0 pt-2";

  return (
    <div className="pt-32">
      <section className="page">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal><Kicker>{t.explore.kicker}</Kicker></Reveal>
            <Reveal delay={0.05}><h1 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-7xl">{t.explore.title}</h1></Reveal>
            <Reveal delay={0.1}><p className="mt-4 max-w-xl text-lg text-muted">{t.explore.text}</p></Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="panel flex divide-x divide-hair">
              <div className="px-6 py-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{t.explore.indexed}</p>
                <p className="mt-1 font-display text-3xl text-ivory"><Counter to={animals.length} /></p>
              </div>
              <div className="px-6 py-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{t.explore.recordings}</p>
                <p className="mt-1 font-display text-3xl text-gold-light"><Counter to={totalSounds} /></p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal delay={0.1}>
          <div className="panel mt-10 space-y-4 p-5 md:p-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <label className="flex flex-1 items-center gap-3 rounded-full border border-ivory/10 bg-night/70 px-5 py-3 focus-within:border-gold/50">
                <Search size={18} className="text-muted" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.nav.searchPlaceholder}
                  className="flex-1 bg-transparent text-sm text-ivory placeholder:text-muted focus:outline-none" />
                {q && <button onClick={() => setQ("")} aria-label={t.nav.close}><X size={16} className="text-muted" /></button>}
              </label>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 rounded-full border border-ivory/10 bg-night/70 px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                  <SlidersHorizontal size={14} /> {t.explore.sort}:
                  <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="cursor-pointer bg-transparent normal-case tracking-normal text-gold focus:outline-none">
                    <option value="az">{t.explore.sortAZ}</option>
                    <option value="weight">{t.explore.sortWeight}</option>
                    <option value="threat">{t.explore.sortThreat}</option>
                  </select>
                </label>
                <div className="flex rounded-full border border-ivory/10 bg-night/70 p-1">
                  {(["grid", "list"] as const).map((v) => (
                    <button key={v} onClick={() => setView(v)} aria-label={v} aria-pressed={view === v}
                      className={cn("grid h-8 w-8 place-items-center rounded-full transition", view === v ? "bg-gold text-night" : "text-muted hover:text-ivory")}>
                      {v === "grid" ? <LayoutGrid size={15} /> : <List size={15} />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <span className={label}>{t.explore.status}</span>
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                <Chip active={status === "all"} onClick={() => setStatus("all")}>{t.explore.all}</Chip>
                {statusOrder.filter((s) => animals.some((a) => a.status === s)).map((s) => (
                  <Chip key={s} active={status === s} onClick={() => setStatus(s)}>
                    <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: `var(--st-${s})` }} />
                    {t.status[s]} ({animals.filter((a) => a.status === s).length})
                  </Chip>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <span className={label}>{t.explore.habitat}</span>
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                <Chip active={habitat === "all"} onClick={() => setHabitat("all")}>{t.explore.all}</Chip>
                {habitatList.map((h) => <Chip key={h} active={habitat === h} onClick={() => setHabitat(h)}>{t.habitat[h]}</Chip>)}
              </div>
            </div>
            <div className="flex gap-3">
              <span className={label}>{t.explore.diet}</span>
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                <Chip active={diet === "all"} onClick={() => setDiet("all")}>{t.explore.all}</Chip>
                {(["carnivore", "herbivore", "omnivore"] as Diet[]).map((d) => <Chip key={d} active={diet === d} onClick={() => setDiet(d)}>{t.diet[d]}</Chip>)}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Featured monograph */}
        {!filtered && (
          <Reveal>
            <Link href={href(`/animals/${featured.slug}`)} className="group relative mt-10 block min-h-[460px] overflow-hidden rounded-card border border-hair">
              <WildImage media={featured.hero!} alt={tr(featured.name)} className="!absolute inset-0" imgClassName="group-hover:scale-105 object-[75%_40%]" />
              <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-transparent" />
              <div className="relative flex h-full min-h-[460px] flex-col justify-between p-7 md:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusPill status={featured.status} />
                  <span className="flex items-center gap-1 rounded-full bg-night/60 px-3 py-1 font-mono text-[10px] text-muted"><MapPin size={11} /> 45.33° N, 136.50° E · Primorsky Krai</span>
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-gold">{t.explore.featured}</span>
                </div>
                <div className="max-w-xl">
                  <p className="font-mono text-xs italic text-gold-light">{featured.sci}</p>
                  <h2 className="mt-2 font-display text-5xl font-semibold md:text-7xl">{tr(featured.name)}</h2>
                  <p className="mt-4 text-ivory/75">{tr(featured.intro[0])}</p>
                  <div className="mt-6 flex flex-wrap items-end gap-8 font-mono text-[10px] uppercase tracking-wider text-muted">
                    <div>{t.common.weight}<p className="mt-1 font-display text-2xl normal-case tracking-normal text-ivory">{featured.stats.weight[0]}–{featured.stats.weight[1]} {t.common.kg}</p></div>
                    <div>{t.common.population}<p className="mt-1 font-display text-2xl normal-case tracking-normal text-status-EN">~{fmt(featured.stats.population, locale)}</p></div>
                    <span className={`${btnPrimary} ml-auto normal-case tracking-normal`}>{t.explore.examine} <ArrowRight size={16} /></span>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        {/* Families */}
        <div className="no-scrollbar mt-10 flex items-center gap-2 overflow-x-auto pb-2">
          <span className="mr-2 shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted">{t.common.family}:</span>
          <Chip active={family === "all"} onClick={() => setFamily("all")}>{t.explore.all} <span className="opacity-60">{animals.length}</span></Chip>
          {families.map(([f, { label: l, n }]) => (
            <Chip key={f} active={family === f} onClick={() => setFamily(f)}>{l} <span className="opacity-60">{n}</span></Chip>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-muted">
          <span>{list.length} {t.explore.results}</span>
          {filtered && <button onClick={clear} className="text-gold hover:underline">{t.explore.clear}</button>}
        </div>
      </section>

      {/* Results */}
      <section className="page pb-28 pt-6">
        {list.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="panel grid place-items-center gap-4 py-24 text-center">
            <Search size={28} className="text-muted" />
            <p className="font-display text-2xl">{t.nav.noResults}</p>
            <button onClick={clear} className={btnPrimary}>{t.explore.clear}</button>
          </motion.div>
        ) : view === "grid" ? (
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((a) => (
                <motion.div key={a.slug} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35 }}>
                  <AnimalCard animal={a} variant="catalog" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.ul layout className="divide-y divide-hair overflow-hidden rounded-card border border-hair bg-card">
            <AnimatePresence mode="popLayout">
              {list.map((a) => {
                const track = a.sounds[0] ? { ...a.sounds[0], animal: a } : null;
                return (
                  <motion.li key={a.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Link href={href(`/animals/${a.slug}`)} className="group flex items-center gap-4 p-4 transition hover:bg-ivory/[0.03] md:gap-6">
                      <WildImage media={a.image} alt={tr(a.name)} width={200} className="h-16 w-16 shrink-0 rounded-xl" />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xl text-ivory">{tr(a.name)}</p>
                        <p className="font-mono text-[11px] italic text-muted">{a.sci}</p>
                      </div>
                      <span className="hidden font-mono text-[11px] text-muted md:block">{t.habitat[a.habitats[0]]}</span>
                      <span className="hidden font-mono text-[11px] text-muted lg:block">{fmt(a.stats.weight[0], locale)}–{fmt(a.stats.weight[1], locale)} {t.common.kg}</span>
                      <StatusPill status={a.status} short />
                      {track ? <span onClick={(e) => e.preventDefault()}><PlayButton track={track} size={34} /></span> : <span className="w-[34px]" />}
                      <ArrowRight size={16} className="text-muted transition group-hover:translate-x-1 group-hover:text-gold" />
                    </Link>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        )}
      </section>
    </div>
  );
}
