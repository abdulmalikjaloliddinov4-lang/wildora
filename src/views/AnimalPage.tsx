"use client";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronRight, Dna, FlaskConical, Gauge, Hourglass, MapPin, Ruler, Scale, TrendingDown, TrendingUp, Minus, Users, Utensils, Volume2, Mountain } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/context";
import { animalBySlug, animals } from "@/data/animals";
import { ancestors } from "@/data/ancestors";
import type { Animal } from "@/data/types";
import { AncestorPlate } from "@/components/AncestorPlate";
import { AnimalCard } from "@/components/AnimalCard";
import { Globe } from "@/components/Globe";
import { PlayButton, Waveform } from "@/components/audio/Waveform";
import { SoundCard } from "@/components/audio/SoundCard";
import { Kicker, Reveal, StatusPill, WildImage, linkMono } from "@/components/ui";
import { cn } from "@/lib/utils";
import { fmt } from "@/i18n/config";
import { mediaPage } from "@/lib/media";

const tabIds = ["overview", "history", "lifestyle", "diet", "sounds", "habitat", "facts"] as const;
const dayColors = ["#3a443d", "#AAD19B", "#FFB68F", "#D4A24C"];

function SectionTitle({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <Reveal><Kicker>{kicker}</Kicker></Reveal>
      <Reveal delay={0.05}><h2 className="mt-4 font-display text-4xl leading-tight text-ivory md:text-5xl">{title}</h2></Reveal>
      {text && <Reveal delay={0.1}><p className="mt-4 text-muted">{text}</p></Reveal>}
    </div>
  );
}

/* ── 24-hour activity dial ── */
function DayDial({ a }: { a: Animal }) {
  const { tr, t } = useI18n();
  const R = 80, C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <div className="flex flex-col items-center gap-8 md:flex-row">
      <div className="relative h-64 w-64 shrink-0">
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
          <circle cx="100" cy="100" r={R} fill="none" stroke="#1c241f" strokeWidth="22" />
          {a.day.map((d, i) => {
            const len = (d.hours / 24) * C;
            const off = acc; acc += len;
            return (
              <motion.circle key={i} cx="100" cy="100" r={R} fill="none" stroke={dayColors[i % 4]} strokeWidth="22"
                strokeDasharray={`${len - 2} ${C}`} strokeDashoffset={-off}
                initial={{ opacity: 0, strokeWidth: 4 }} whileInView={{ opacity: 1, strokeWidth: 22 }} viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.18 }} />
            );
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted">24h</p>
            <p className="font-display text-4xl text-gold-light">{a.day[0].hours}</p>
            <p className="max-w-[8rem] font-mono text-[10px] text-muted">{tr(a.day[0].label)}</p>
          </div>
        </div>
      </div>
      <ul className="grid w-full gap-2 sm:grid-cols-2">
        {a.day.map((d, i) => (
          <li key={i} className="flex items-center gap-3 rounded-xl bg-card px-4 py-3">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: dayColors[i % 4] }} />
            <span>
              <span className="block font-mono text-[11px] text-gold">{d.hours} h</span>
              <span className="block text-sm text-ivory/85">{tr(d.label)}</span>
            </span>
          </li>
        ))}
      </ul>
      <span className="sr-only">{t.animal.dayTitle}</span>
    </div>
  );
}

/* ── ancestry timeline with scroll beam ── */
function Timeline({ a }: { a: Animal }) {
  const { tr, t, locale } = useI18n();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const beam = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const steps = a.ancestry.map((id) => ancestors[id]);

  return (
    <ol ref={ref} className="relative space-y-10 pl-10">
      <div className="absolute bottom-2 left-[11px] top-2 w-px bg-ivory/10" />
      <motion.div style={{ scaleY: beam }} className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-gold via-gold to-moss-light" />
      {steps.map((s, i) => (
        <Reveal as="li" key={s.id} className="relative">
          <span className={cn("absolute -left-10 top-1 grid h-6 w-6 place-items-center rounded-full border-2 bg-night", s.relative ? "border-ivory/30" : "border-gold")}>
            <span className={cn("h-2 w-2 rounded-full", s.relative ? "bg-ivory/30" : "bg-gold")} />
          </span>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-gold">
            ~{s.mya >= 1 ? `${s.mya} ${t.common.mya}` : `${fmt(Math.round(s.mya * 1e6), locale)} ${t.common.ya}`} <span className="text-muted">· {tr(s.era)}</span>
          </p>
          <h3 className="mt-1 font-display text-2xl italic text-ivory">{s.name}</h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{tr(s.text)}</p>
          {s.relative && <p className="mt-2 inline-block rounded-full border border-ivory/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-ivory/50">{t.common.sister}</p>}
          {i === 0 && <span className="sr-only">{t.evolution.start}</span>}
        </Reveal>
      ))}
      <Reveal as="li" className="relative">
        <span className="absolute -left-10 top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-moss-light bg-moss/30 shadow-[0_0_20px_rgba(170,209,155,0.5)]">
          <span className="h-2 w-2 rounded-full bg-moss-light" />
        </span>
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-moss-light">{t.common.today} · Holocene</p>
        <h3 className="mt-1 font-display text-2xl text-moss-light">{tr(a.name)} <span className="italic text-ivory/60">({a.sci})</span></h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{tr(a.tagline)}</p>
      </Reveal>
    </ol>
  );
}

export function AnimalPage({ slug }: { slug: string }) {
  const a = animalBySlug[slug];
  const { t, tr, href, locale } = useI18n();
  const [active, setActive] = useState<string>("overview");
  const hero = a.hero ?? a.image;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    tabIds.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: "smooth" });
  };

  const TrendIcon = a.stats.trend === "down" ? TrendingDown : a.stats.trend === "up" ? TrendingUp : Minus;
  const trendColor = a.stats.trend === "down" ? "text-status-EN" : a.stats.trend === "up" ? "text-moss-light" : "text-muted";
  const lenLabel = a.stats.lengthKind === "wingspan" ? t.common.wingspan : a.stats.lengthKind === "height" ? t.common.height : t.common.length;
  const facts = [
    { icon: Scale, label: t.common.weight, value: `${fmt(a.stats.weight[0], locale)}–${fmt(a.stats.weight[1], locale)}`, unit: t.common.kg },
    { icon: Ruler, label: lenLabel, value: `${fmt(a.stats.length[0], locale)}–${fmt(a.stats.length[1], locale)}`, unit: t.common.m },
    { icon: Hourglass, label: t.common.lifespan, value: `${a.stats.lifespan[0]}–${a.stats.lifespan[1]}`, unit: t.common.years },
    { icon: Gauge, label: t.common.speed, value: `${a.stats.speed}`, unit: t.common.kmh },
    { icon: Users, label: t.common.population, value: `~${fmt(a.stats.population, locale)}`, unit: "", trend: true },
    { icon: Mountain, label: t.common.habitat, value: t.habitat[a.habitats[0]], unit: "", small: true },
    { icon: Utensils, label: t.common.diet, value: t.diet[a.diet], unit: "", small: true },
  ];
  const related = animals.filter((x) => x.slug !== a.slug && (x.classification.family === a.classification.family || a.relatives.includes(x.slug))).slice(0, 4);
  const others = related.length < 4 ? animals.filter((x) => x.slug !== a.slug && !related.includes(x)).slice(0, 4 - related.length) : [];
  const compareWith = animals.filter((x) => x.slug !== a.slug && x.classification.class === a.classification.class).slice(0, 2);

  return (
    <article>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[55] h-0.5 origin-left bg-gold" />

      {/* HERO */}
      <section className="relative flex min-h-[92svh] items-end overflow-hidden">
        <motion.div initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
          <WildImage media={hero} alt={tr(a.name)} priority width={1920} className="h-full w-full" imgClassName={a.hero ? "object-[70%_35%]" : ""} />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/80 to-transparent" />
        <div className="page relative grid gap-8 pb-12 pt-40 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <nav className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ivory/60" aria-label="Breadcrumb">
              <Link href={href("/explore")} className="hover:text-gold">{t.nav.wild}</Link><ChevronRight size={10} />
              <span>{a.classification.family}</span><ChevronRight size={10} />
              <span className="text-gold">{tr(a.name)}</span>
            </nav>
            <div className="mt-5 flex flex-wrap gap-2">
              <StatusPill status={a.status} className="backdrop-blur" />
              <span className="flex items-center gap-1.5 rounded-full bg-night/60 px-3 py-1 font-mono text-[10px] text-ivory/80 backdrop-blur"><MapPin size={11} />{a.continents.map((c) => t.continent[c]).join(" · ")}</span>
            </div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
              className="mt-5 font-display text-6xl font-semibold leading-none tracking-tight md:text-8xl">{tr(a.name)}</motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-3 font-display text-2xl italic text-gold-light md:text-3xl">
              {a.sci} <span className="font-mono text-xs not-italic tracking-wider text-muted">({a.authority})</span>
            </motion.p>
          </div>
          {a.sounds[0] ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass w-full max-w-sm rounded-card p-5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                <span className="flex items-center gap-1.5 text-gold"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-status-CR" /> {t.common.fieldRecording}</span>
                <span className="text-muted">{a.sounds[0].license}</span>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <PlayButton track={{ ...a.sounds[0], animal: a }} size={52} label={t.animal.hear} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{tr(a.sounds[0].title)}</p>
                  <Waveform track={{ ...a.sounds[0], animal: a }} bars={28} height={26} className="mt-2" />
                </div>
              </div>
            </motion.div>
          ) : null}
        </div>
      </section>

      {/* QUICK FACTS */}
      <section className="border-y border-hair bg-mid">
        <div className="page no-scrollbar grid grid-flow-col auto-cols-[minmax(150px,1fr)] overflow-x-auto">
          {facts.map((f, i) => (
            <Reveal key={i} delay={i * 0.04} className="border-r border-hair px-4 py-6 last:border-r-0">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-gold"><f.icon size={12} /> {f.label}</p>
              <p className={cn("mt-2 font-display text-ivory", f.small ? "text-lg leading-tight" : "text-2xl")}>
                {f.value} <span className="font-mono text-xs text-muted">{f.unit}</span>
              </p>
              {f.trend && <p className={cn("mt-1 flex items-center gap-1 font-mono text-[10px]", trendColor)}><TrendIcon size={12} /> {t.common.trend[a.stats.trend]}</p>}
            </Reveal>
          ))}
        </div>
      </section>

      {/* STICKY TABS */}
      <div className="sticky top-3 z-40 mt-6 md:top-5">
        <div className="page">
          <div className="glass no-scrollbar mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1">
            {tabIds.map((id) => (
              <button key={id} onClick={() => goTo(id)}
                className={cn("relative whitespace-nowrap rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition", active === id ? "text-night" : "text-ivory/70 hover:text-ivory")}>
                {active === id && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative">{t.animal.tabs[id]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* OVERVIEW */}
      <section id="overview" className="page section grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Reveal><Kicker>{t.common.monograph} · {a.classification.family}</Kicker></Reveal>
          <Reveal delay={0.05}><h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{tr(a.tagline)}</h2></Reveal>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ivory/80">
            {a.intro.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-gold" : ""}>{tr(p)}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <aside className="space-y-5">
          <Reveal>
            <div className="panel p-6">
              <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-gold">{t.animal.classification} <FlaskConical size={14} /></p>
              <dl className="mt-5 space-y-2.5 font-mono text-[12px]">
                {[
                  [t.animal.kingdom, "Animalia"], [t.animal.phylum, "Chordata"], [t.animal.class, a.classification.class],
                  [t.animal.order, a.classification.order], [t.animal.familyL, a.classification.family],
                  [t.animal.genus, a.classification.genus], [t.animal.species, a.sci],
                ].map(([k, v], i, arr) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-hair pb-2 last:border-0">
                    <dt className="text-muted">{k}</dt><dd className={cn("text-right", i === arr.length - 1 ? "italic text-gold" : "text-ivory")}>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <a href={mediaPage(a.image)} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-card border border-hair">
              <WildImage media={a.image} alt={tr(a.name)} width={900} className="aspect-[4/3]" imgClassName="group-hover:scale-105" />
              <p className="bg-card px-4 py-3 font-mono text-[10px] text-muted">{t.animal.photoCredit}: {a.image.credit} · {a.image.license} · Wikimedia Commons</p>
            </a>
          </Reveal>
        </aside>
      </section>

      {/* HISTORY */}
      <section id="history" className="section border-y border-hair bg-mid">
        <div className="page">
          <SectionTitle kicker={t.animal.historyKicker} title={t.animal.historyTitle} text={t.animal.historyText} />
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <Timeline a={a} />
            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <Reveal><AncestorPlate a={ancestors[a.ancestry[0]]} className="aspect-[4/3]" big /></Reveal>
              <Reveal delay={0.1}>
                <div className="panel p-6">
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-gold"><Dna size={14} /> {t.animal.relatives}</p>
                  <ul className="mt-4 space-y-2">
                    {a.relatives.map((r) => {
                      const rel = animalBySlug[r];
                      return (
                        <li key={r}>
                          {rel ? (
                            <Link href={href(`/animals/${rel.slug}`)} className="flex items-center justify-between rounded-lg bg-night/60 px-4 py-2.5 text-sm transition hover:bg-night">
                              <span>{tr(rel.name)} <span className="font-mono text-[11px] italic text-muted">{rel.sci}</span></span><ArrowRight size={14} className="text-gold" />
                            </Link>
                          ) : (
                            <span className="block rounded-lg bg-night/60 px-4 py-2.5 font-mono text-[12px] italic text-ivory/70">{r}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  <Link href={href("/evolution")} className={`${linkMono} mt-5`}>{t.home.seeTree} <ArrowRight size={12} /></Link>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* LIFESTYLE */}
      <section id="lifestyle" className="page section">
        <SectionTitle kicker={t.animal.lifestyleKicker} title={t.animal.lifestyleTitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {a.lifestyle.map((m, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="panel h-full p-7 transition hover:-translate-y-1 hover:border-gold/30">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-gold">{String(i + 1).padStart(2, "0")} / {t.animal.lifestyleTitle}</p>
                <h3 className="mt-3 font-display text-2xl text-ivory">{tr(m.t)}</h3>
                <p className="mt-3 leading-relaxed text-muted">{tr(m.d)}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16">
          <Reveal><Kicker>{t.animal.dayKicker}</Kicker></Reveal>
          <Reveal delay={0.05}><h3 className="mb-8 mt-3 font-display text-3xl">{t.animal.dayTitle}</h3></Reveal>
          <DayDial a={a} />
        </div>
      </section>

      {/* DIET */}
      <section id="diet" className="section border-y border-hair bg-mid">
        <div className="page">
          <SectionTitle kicker={t.animal.dietKicker} title={t.animal.dietTitle} text={tr(a.dietText)} />
          <Reveal>
            <div className="panel p-6 md:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-gold">{t.animal.preyShare}</p>
              <div className="mt-4 flex h-10 overflow-hidden rounded-full">
                {a.prey.map((p, i) => (
                  <motion.div key={i} initial={{ width: 0 }} whileInView={{ width: `${p.share}%` }} viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center justify-center overflow-hidden whitespace-nowrap font-mono text-[10px] text-night"
                    style={{ background: ["#F3BE65", "#AAD19B", "#D4A24C", "#FFB68F", "#5a655d"][i % 5] }}>
                    {p.share >= 10 && `${p.share}%`}
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {a.prey.map((p, i) => (
                  <div key={i} className="rounded-xl bg-night/60 p-4">
                    <span className="block h-1 w-8 rounded-full" style={{ background: ["#F3BE65", "#AAD19B", "#D4A24C", "#FFB68F", "#5a655d"][i % 5] }} />
                    <p className="mt-3 text-sm text-ivory">{tr(p.name)}</p>
                    <p className="font-mono text-[11px] text-gold">{p.share}%</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SOUNDS */}
      <section id="sounds" className="page section">
        <SectionTitle kicker={t.animal.soundsKicker} title={t.animal.soundsTitle} />
        {a.sounds.length ? (
          <div className="grid gap-5 md:grid-cols-2">
            {a.sounds.map((s, i) => <Reveal key={s.id} delay={i * 0.08}><SoundCard sound={s} animal={a} index={i} /></Reveal>)}
          </div>
        ) : (
          <Reveal>
            <div className="panel flex items-center gap-4 p-6 text-muted">
              <Volume2 size={20} className="shrink-0 text-gold/60" />
              <p>{t.common.noSound}. <Link href={href("/sounds")} className="text-gold hover:underline">{t.home.soundAll} →</Link></p>
            </div>
          </Reveal>
        )}
      </section>

      {/* HABITAT */}
      <section id="habitat" className="section border-y border-hair bg-mid">
        <div className="page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle kicker={t.animal.habitatKicker} title={t.animal.habitatTitle} text={tr(a.range)} />
            <div className="grid gap-3 sm:grid-cols-2">
              {a.habitats.map((h, i) => (
                <Reveal key={h} delay={i * 0.06}>
                  <Link href={href("/habitats")} className="panel block p-5 transition hover:border-gold/30">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-moss-light">{t.common.habitat}</p>
                    <p className="mt-2 font-display text-xl">{t.habitat[h]}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-muted">{t.habitats.rotate}</p>
          </div>
          <Reveal><Globe markers={a.coords.map((c) => ({ location: c, size: 0.08 }))} focus={a.coords[0]} className="mx-auto max-w-[560px]" /></Reveal>
        </div>
      </section>

      {/* FACTS */}
      <section id="facts" className="page section">
        <SectionTitle kicker={t.animal.factsKicker} title={t.animal.factsTitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {a.facts.map((f, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="panel group relative h-full overflow-hidden p-7">
                <div className="absolute -right-6 -top-6 font-display text-[7rem] leading-none text-ivory/[0.04] transition group-hover:text-gold/10">{i + 1}</div>
                <h3 className="relative font-display text-2xl text-ivory">{tr(f.t)}</h3>
                <p className="relative mt-3 leading-relaxed text-muted">{tr(f.d)}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {compareWith.length > 0 && (
          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {compareWith.map((b) => (
              <Reveal key={b.slug}>
                <Link href={href(`/compare`) + `?a=${a.slug}&b=${b.slug}`} className="panel group flex items-center justify-between gap-4 p-6 transition hover:border-gold/30">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-gold">{t.animal.compareWith}</p>
                    <p className="mt-2 font-display text-2xl">{tr(a.name)} <span className="mx-2 font-mono text-sm text-muted">vs</span> {tr(b.name)}</p>
                  </div>
                  <ArrowRight className="text-gold transition group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* RELATED */}
      <section className="section border-t border-hair bg-mid">
        <div className="page">
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory">{t.animal.relatedTitle}</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[...related, ...others].map((r, i) => <Reveal key={r.slug} delay={i * 0.06}><AnimalCard animal={r} /></Reveal>)}
          </div>
        </div>
      </section>
    </article>
  );
}
