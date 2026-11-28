"use client";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Volume2, Utensils, Globe2, AlertTriangle, Moon, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import { useRef } from "react";
import { useI18n } from "@/i18n/context";
import { animals, animalBySlug } from "@/data/animals";
import { ancestors } from "@/data/ancestors";
import { biomes } from "@/data/biomes";
import { AnimalCard } from "@/components/AnimalCard";
import { AncestorPlate } from "@/components/AncestorPlate";
import { PlayButton, Waveform } from "@/components/audio/Waveform";
import { useAudio } from "@/components/audio/AudioProvider";
import { Counter, Kicker, Reveal, SectionHeader, SplitWords, StatusPill, TiltCard, WildImage, btnGlass, btnPrimary, linkMono } from "@/components/ui";
import { formatTime } from "@/lib/utils";

/* ───────────── Hero ───────────── */
function Hero() {
  const { t, href } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.3]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const totalSounds = animals.reduce((n, a) => n + a.sounds.length, 0);
  const lion = animalBySlug["african-lion"];

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <WildImage media={lion.hero!} alt={lion.name.en} priority className="h-full w-full" imgClassName="object-[70%_30%]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-night via-night/80 to-night/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-night/40" />

      <motion.div style={{ opacity: fade }} className="page relative pb-10 pt-40">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" /> {t.home.kicker}
        </motion.div>
        <h1 className="mt-6 max-w-4xl font-display text-[2.9rem] font-semibold leading-[1.02] tracking-[-0.03em] text-ivory sm:text-6xl lg:text-[6.2rem]">
          <SplitWords text={t.home.title} delay={0.15} />
        </h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75 md:text-lg">
          {t.home.subtitle}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-9 flex flex-wrap gap-3">
          <Link href={href("/explore")} className={btnPrimary}>{t.home.explore} <ArrowRight size={16} /></Link>
          <Link href={href("/sounds")} className={btnGlass}><Volume2 size={16} /> {t.home.listen}</Link>
        </motion.div>

        <div className="mt-16 flex flex-col gap-6 border-t border-hair pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            <span className="relative h-8 w-5 rounded-full border border-ivory/25">
              <motion.span className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold" animate={{ y: [0, 10, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
            </span>
            {t.home.scroll}
          </div>
          <dl className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs text-muted">
            {[[animals.length, 0], [6, 1], [totalSounds, 2], [55, 3]].map(([n, i]) => (
              <div key={i} className="flex items-baseline gap-2">
                <dt className="font-display text-2xl text-gold-light"><Counter to={n} /></dt>
                <dd>{t.home.stats[i]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
    </section>
  );
}

/* ───────────── Scroll-driven parallax portrait rows (Aceternity "Hero Parallax" style) ───────────── */
function Portraits() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const spring = { stiffness: 120, damping: 30, mass: 0.6 };
  const x1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -420]), spring);
  const x2 = useSpring(useTransform(scrollYProgress, [0, 1], [-420, 0]), spring);
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.35], [18, 0]), spring);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.25], [0.3, 1]), spring);
  const row1 = animals.slice(0, 6);
  const row2 = animals.slice(5).concat(animals.slice(0, 1));

  return (
    <section ref={ref} className="section overflow-hidden [perspective:1200px]">
      <div className="page"><SectionHeader kicker={t.home.portraitsKicker} title={t.home.portraitsTitle} text={t.home.portraitsText} /></div>
      <motion.div style={{ rotateX, opacity }} className="flex flex-col gap-6">
        {[{ row: row1, x: x1 }, { row: row2, x: x2 }].map(({ row, x }, r) => (
          <motion.div key={r} style={{ x }} className="flex gap-6 pl-[6vw]">
            {row.map((a) => <AnimalCard key={a.slug + r} animal={a} className="w-[240px] shrink-0 md:w-[290px]" />)}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ───────────── From ancestor to today ───────────── */
function AncestorSection() {
  const { t, href, tr } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "center center"] });
  const line = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const lion = animalBySlug["african-lion"];
  const chain = ["proailurus", "pseudaelurus", "pantheraBlytheae", "pantheraSpelaea"];

  return (
    <section className="section border-y border-hair bg-mid">
      <div className="page">
        <SectionHeader align="center" kicker={t.home.ancestorKicker} title={t.home.ancestorTitle} text={t.home.ancestorText} />
        <div ref={ref} className="panel dot-grid relative grid gap-8 p-6 md:grid-cols-[1fr_auto_1fr] md:p-10">
          <Reveal>
            <AncestorPlate a={ancestors.proailurus} className="aspect-[4/3]" big />
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl italic text-ivory">Proailurus lemanensis</h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{t.home.ancestorLeftLabel}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.home.ancestorLeftText}</p>
          </Reveal>

          <div className="flex items-center justify-center md:flex-col">
            <div className="relative h-px w-full bg-ivory/10 md:h-full md:w-px">
              <motion.div style={{ scaleY: line, scaleX: line }} className="absolute inset-0 origin-top-left bg-gradient-to-b from-gold to-moss md:origin-top" />
            </div>
            <div className="absolute grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-night text-center font-mono text-[10px] leading-tight text-gold md:static md:my-4 md:shrink-0">
              25M<br />{t.common.years}
            </div>
            <div className="relative hidden h-full w-px bg-ivory/10 md:block" />
          </div>

          <Reveal delay={0.15}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-card">
              <WildImage media={lion.image} alt={tr(lion.name)} width={1000} className="h-full w-full" credit />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl italic text-ivory">Panthera leo</h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-moss-light">{t.home.ancestorRightLabel}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.home.ancestorRightText}</p>
          </Reveal>

          <div className="flex flex-col gap-4 border-t border-hair pt-6 md:col-span-3 md:flex-row md:items-center md:justify-between">
            <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
              <span className="text-ivory">{t.home.phylogeny}:</span>
              {chain.map((id) => (
                <span key={id} className="flex items-center gap-2">
                  <span className={ancestors[id].relative ? "text-muted" : "text-gold"}>{ancestors[id].name}</span>
                  <ArrowRight size={10} className="text-ivory/30" />
                </span>
              ))}
              <span className="text-gold">Panthera leo</span>
            </p>
            <Link href={href("/evolution")} className={linkMono}>{t.home.seeTree} <ArrowRight size={12} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Bento grid ───────────── */
function Bento() {
  const { t, href, tr } = useI18n();
  const count = (f: (a: (typeof animals)[number]) => boolean) => animals.filter(f).length;
  const threatened = animals.filter((a) => a.status === "EN" || a.status === "CR");
  const night = animalBySlug["siberian-tiger"];
  const tile = "panel group relative overflow-hidden p-6 md:p-8 transition hover:border-gold/30";

  return (
    <section className="section">
      <div className="page">
        <SectionHeader kicker={t.home.exploreKicker} title={t.home.exploreTitle} text={t.home.exploreText} />
        <div className="grid gap-5 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <TiltCard max={4} className="h-full rounded-card">
              <Link href={href("/habitats")} className={`${tile} flex min-h-[340px] flex-col justify-end`}>
                <WildImage media={{ local: "/images/hero-forest.jpg", credit: "Wildora", license: "Wildora" }} alt="" className="!absolute inset-0" imgClassName="group-hover:scale-105" />
                <div className="scrim absolute inset-0" />
                <div className="absolute right-6 top-6 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ivory/70">{biomes.length} biomes <ArrowUpRight size={12} /></div>
                <div className="relative">
                  <h3 className="font-display text-3xl text-ivory md:text-4xl">{t.home.habitatsTile}</h3>
                  <p className="mt-2 max-w-md text-sm text-ivory/70">{t.home.habitatsTileText}</p>
                </div>
              </Link>
            </TiltCard>
          </Reveal>
          <Reveal delay={0.08}>
            <Link href={href("/explore")} className={`${tile} flex h-full flex-col`}>
              <Utensils className="text-gold" size={20} />
              <h3 className="mt-auto pt-10 font-display text-2xl text-ivory">{t.home.dietTile}</h3>
              <p className="mt-2 text-sm text-muted">{t.home.dietTileText}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {(["carnivore", "herbivore", "omnivore"] as const).map((d) => (
                  <span key={d} className="rounded-full bg-ivory/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ivory/80">
                    {t.diet[d]} ({count((a) => a.diet === d)})
                  </span>
                ))}
              </div>
            </Link>
          </Reveal>
          <Reveal>
            <Link href={href("/habitats")} className={`${tile} flex h-full flex-col`}>
              <Globe2 className="text-gold" size={20} />
              <h3 className="mt-8 font-display text-2xl text-ivory">{t.home.continentsTile}</h3>
              <p className="mt-2 text-sm text-muted">{t.home.continentsTileText}</p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {(["africa", "asia", "europe", "namerica"] as const).map((c) => (
                  <span key={c} className="rounded-lg bg-ivory/5 px-3 py-2 text-center font-mono text-[10px] text-ivory/80">
                    {t.continent[c]} ({count((a) => a.continents.includes(c))})
                  </span>
                ))}
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <Link href={href("/explore")} className={`${tile} flex h-full flex-col bg-gradient-to-br from-card to-[#2a1a14]`}>
              <div className="flex items-center justify-between">
                <AlertTriangle className="text-status-EN" size={20} />
                <span className="rounded-full bg-status-EN/15 px-2 py-0.5 font-mono text-[10px] text-status-EN">EN / CR</span>
              </div>
              <h3 className="mt-8 font-display text-2xl text-ivory">{t.home.endangeredTile}</h3>
              <p className="mt-2 text-sm text-muted">{t.home.endangeredTileText}</p>
              <ul className="mt-5 space-y-2">
                {threatened.map((a) => (
                  <li key={a.slug} className="flex items-center justify-between rounded-lg bg-night/60 px-3 py-2 text-sm">
                    <span>{tr(a.name)}</span><StatusPill status={a.status} short />
                  </li>
                ))}
              </ul>
            </Link>
          </Reveal>
          <Reveal delay={0.16}>
            <Link href={href(`/animals/${night.slug}`)} className={`${tile} flex h-full min-h-[300px] flex-col justify-end`}>
              <WildImage media={night.hero!} alt={tr(night.name)} className="!absolute inset-0" imgClassName="group-hover:scale-105" />
              <div className="scrim absolute inset-0" />
              <Moon className="absolute right-6 top-6 text-gold" size={20} />
              <div className="relative">
                <h3 className="font-display text-2xl text-ivory">{t.home.nightTile}</h3>
                <p className="mt-2 text-sm text-ivory/70">{t.home.nightTileText}</p>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Sound of the day ───────────── */
function SoundOfTheDay() {
  const { t, href, tr } = useI18n();
  const wolf = animalBySlug["grey-wolf"];
  const track = { ...wolf.sounds[0], animal: wolf };
  const { track: cur, time, duration } = useAudio();
  const active = cur?.id === track.id;

  return (
    <section className="section border-y border-hair bg-mid">
      <div className="page grid items-center gap-12 md:grid-cols-[1fr_1.2fr]">
        <div>
          <Reveal><Kicker>{t.home.soundKicker}</Kicker></Reveal>
          <Reveal delay={0.05}><h2 className="mt-4 font-display text-4xl text-ivory md:text-5xl">{t.home.soundTitle}</h2></Reveal>
          <Reveal delay={0.1}><p className="mt-5 max-w-md leading-relaxed text-muted">{t.home.soundText}</p></Reveal>
          <Reveal delay={0.15}><Link href={href("/sounds")} className={`${linkMono} mt-8`}>{t.home.soundAll} <ArrowRight size={12} /></Link></Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="glass relative overflow-hidden rounded-card p-5 md:p-7">
            <div className="flex gap-5">
              <WildImage media={wolf.hero!} alt={tr(wolf.name)} width={400} className="h-28 w-28 shrink-0 rounded-xl md:h-36 md:w-36" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-gold/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-gold">{t.common.fieldRecording}</span>
                  <span className="hidden font-mono text-[10px] text-muted sm:block">{track.license}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl text-ivory">{tr(track.title)}</h3>
                <p className="font-mono text-[11px] italic text-muted">{wolf.sci} · {track.credit}</p>
                <div className="mt-4 flex items-center gap-4">
                  <PlayButton track={track} size={48} />
                  <span className="font-mono text-xs text-gold">{formatTime(active ? time : 0)} / {formatTime(active ? duration : 0)}</span>
                </div>
              </div>
            </div>
            <Waveform track={track} bars={56} height={56} className="mt-6 border-t border-hair pt-5" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Featured carousel ───────────── */
function Featured() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  const featured = ["siberian-tiger", "african-elephant", "grey-wolf", "cheetah", "snow-leopard", "golden-eagle", "mountain-gorilla"].map((s) => animalBySlug[s]);
  return (
    <section className="section">
      <div className="page">
        <SectionHeader kicker={t.home.featuredKicker} title={t.home.featuredTitle}>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} aria-label="Previous" className="grid h-11 w-11 place-items-center rounded-full border border-hair bg-card transition hover:border-gold/40"><ChevronLeft size={18} /></button>
            <button onClick={() => scroll(1)} aria-label="Next" className="grid h-11 w-11 place-items-center rounded-full border border-hair bg-card transition hover:border-gold/40"><ChevronRight size={18} /></button>
          </div>
        </SectionHeader>
      </div>
      <div ref={ref} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:px-8 xl:px-20" data-lenis-prevent-wheel="false">
        {featured.map((a, i) => (
          <Reveal key={a.slug} delay={i * 0.05} className="w-[78vw] shrink-0 snap-start sm:w-[320px]">
            <AnimalCard animal={a} variant="catalog" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Quiz teaser ───────────── */
function QuizTeaser() {
  const { t, href } = useI18n();
  const opts = ["Cheetah", "African Lion", "Snow Leopard", "Siberian Tiger"].map((n) => animals.find((a) => a.name.en === n)!);
  const { tr } = useI18n();
  return (
    <section className="section border-t border-hair bg-mid">
      <div className="page">
        <Reveal>
          <div className="panel relative mx-auto max-w-4xl overflow-hidden px-6 py-14 text-center md:px-16">
            <div className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-moss/15 blur-3xl" />
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
              <GraduationCap size={12} /> {t.home.quizKicker}
            </span>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-tight text-ivory md:text-5xl">{t.home.quizTitle}</h2>
            <div className="mx-auto mt-8 max-w-lg rounded-2xl border border-hair bg-night/70 p-5 text-left">
              <p className="text-sm text-ivory/90">“{t.home.quizSample}”</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {opts.map((a, i) => (
                  <span key={a.slug} className="rounded-lg bg-ivory/5 px-3 py-2 font-mono text-[11px] text-ivory/75">{"ABCD"[i]}. {tr(a.name)}</span>
                ))}
              </div>
            </div>
            <Link href={href("/quiz")} className={`${btnPrimary} mt-8 px-8 py-4 text-base`}>{t.home.quizCta} <GraduationCap size={18} /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Portraits />
      <AncestorSection />
      <Bento />
      <SoundOfTheDay />
      <Featured />
      <QuizTeaser />
    </>
  );
}
