"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Search, Shuffle, Volume2, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/context";
import { allSounds, animals } from "@/data/animals";
import { SoundCard } from "@/components/audio/SoundCard";
import { PlayButton, Waveform } from "@/components/audio/Waveform";
import { useAudio } from "@/components/audio/AudioProvider";
import { Chip, Counter, Kicker, Reveal, WildImage, btnGlass } from "@/components/ui";
import { cn, formatTime, seeded, shuffle } from "@/lib/utils";
import { l } from "@/data/l";

const kinds = {
  roars: { label: l("Roars & growls", "Рёв и рычание", "Oʻkirish va xirillash"), ids: ["lionRoar", "grizzlyFeeding"] },
  howls: { label: l("Howls", "Вой", "Uvillash"), ids: ["wolfHowls", "wolfRally"] },
  calls: { label: l("Calls & trumpets", "Крики и трубный зов", "Chaqiruv va karnay ovozi"), ids: ["eagleCall", "eagleShort", "elephantTrumpet"] },
} as const;
type Kind = keyof typeof kinds | "all";

function GuessGame() {
  const { t, tr } = useI18n();
  const pool = useMemo(() => allSounds.filter((s, i, arr) => arr.findIndex((x) => x.animal.slug === s.animal.slug) === i), []);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const target = pool[round % pool.length];
  const options = useMemo(() => {
    // seeded so the server-rendered HTML and the browser agree
    const rnd = seeded(`guess-${round}`);
    const others = shuffle(animals.filter((a) => a.slug !== target.animal.slug), rnd).slice(0, 3);
    return shuffle([target.animal, ...others], rnd);
  }, [target, round]);
  const mystery = { ...target, animal: undefined, credit: "?", id: `mystery-${target.id}`, title: { en: t.sounds.mystery, ru: t.sounds.mystery, uz: t.sounds.mystery } };
  const correct = picked === target.animal.slug;

  return (
    <div className="panel relative overflow-hidden p-6 md:p-8">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full border border-gold/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-gold">{t.sounds.gameKicker}</span>
        <span className="font-mono text-[11px] text-muted">{score} / {round + (picked ? 1 : 0)}</span>
      </div>
      <h3 className="mt-4 font-display text-3xl">{t.sounds.gameTitle}</h3>
      <div className="mt-6 flex items-center gap-4 rounded-2xl bg-night/70 p-4">
        <PlayButton track={mystery} size={56} />
        <div className="flex-1">
          <p className="font-display text-lg">{t.sounds.mystery} #{String(round + 1).padStart(2, "0")}</p>
          <Waveform track={mystery} bars={44} height={28} className="mt-2" />
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {options.map((a, i) => {
          const isAns = a.slug === target.animal.slug;
          const state = !picked ? "idle" : isAns ? "right" : picked === a.slug ? "wrong" : "dim";
          return (
            <motion.button
              key={a.slug + round}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              disabled={!!picked}
              onClick={() => { setPicked(a.slug); if (isAns) setScore((s) => s + 1); }}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-3 text-left transition",
                state === "idle" && "border-hair bg-card hover:border-gold/40",
                state === "right" && "border-moss-light bg-moss/25",
                state === "wrong" && "border-status-CR bg-status-CR/15",
                state === "dim" && "border-hair bg-card opacity-50",
              )}
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-night font-mono text-[11px] text-gold">
                {state === "right" ? <Check size={14} /> : state === "wrong" ? <X size={14} /> : "ABCD"[i]}
              </span>
              <span>
                <span className="block text-sm">{tr(a.name)}</span>
                <span className="block font-mono text-[10px] italic text-muted">{a.sci}</span>
              </span>
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence>
        {picked && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className={cn("text-sm", correct ? "text-moss-light" : "text-status-EN")}>
              {correct ? t.sounds.correct : t.sounds.wrong} {!correct && <>→ <b>{tr(target.animal.name)}</b></>}
            </p>
            <button onClick={() => { setPicked(null); setRound((r) => r + 1); }} className={btnGlass}><Shuffle size={14} /> {t.sounds.next}</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SoundsPage() {
  const { t, tr } = useI18n();
  const [kind, setKind] = useState<Kind>("all");
  const [q, setQ] = useState("");
  const { track: cur, time, duration } = useAudio();
  const master = allSounds.find((s) => s.id === "wolfHowls")!;
  const masterTrack = { ...master };
  const masterActive = cur?.id === master.id;

  const list = allSounds.filter((s) => {
    const okKind = kind === "all" || (kinds[kind].ids as readonly string[]).includes(s.id);
    const needle = q.trim().toLowerCase();
    const okQ = !needle || [s.title.en, s.title.ru, s.title.uz, s.animal.name.en, s.animal.name.ru, s.animal.name.uz, s.animal.sci].some((x) => x.toLowerCase().includes(needle));
    return okKind && okQ;
  });
  const speciesCount = new Set(allSounds.map((s) => s.animal.slug)).size;

  return (
    <div className="pt-32">
      <section className="page">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Reveal><Kicker>{t.sounds.kicker}</Kicker></Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-4 font-display text-5xl font-semibold md:text-7xl">{t.sounds.title} <span className="italic text-gold-light">{t.sounds.titleItalic}</span></h1>
            </Reveal>
            <Reveal delay={0.1}><p className="mt-5 max-w-xl text-lg text-muted">{t.sounds.text}</p></Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-3">
              {[[allSounds.length, t.sounds.calls, "text-gold-light"], [speciesCount, t.sounds.species, "text-moss-light"]].map(([n, lab, c], i) => (
                <div key={i} className="panel p-5">
                  <p className={cn("font-display text-4xl", c as string)}><Counter to={n as number} /></p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">{lab as string}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Master stream */}
        <Reveal delay={0.1}>
          <div className="relative mt-12 overflow-hidden rounded-card border border-hair">
            <WildImage media={{ local: "/images/hero-forest.jpg", credit: "Wildora", license: "Wildora" }} alt="" className="!absolute inset-0" />
            <div className="absolute inset-0 bg-night/75" />
            <div className="relative p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-4">
                <PlayButton track={masterTrack} size={56} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-gold"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" /> {t.common.fieldRecording}</p>
                  <p className="mt-1 font-display text-2xl">{tr(master.title)} — {tr(master.animal.name)}</p>
                  <p className="font-mono text-[11px] text-muted">{master.credit} · {master.license}</p>
                </div>
                <span className="font-mono text-sm text-gold">{formatTime(masterActive ? time : 0)} / {formatTime(masterActive ? duration : 0)}</span>
              </div>
              <Waveform track={masterTrack} bars={110} height={72} className="mt-6" />
            </div>
          </div>
        </Reveal>

        <Reveal><div className="mt-10"><GuessGame /></div></Reveal>

        {/* Filters */}
        <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            <Chip active={kind === "all"} onClick={() => setKind("all")}>{t.sounds.all} <span className="opacity-60">{allSounds.length}</span></Chip>
            {(Object.keys(kinds) as (keyof typeof kinds)[]).map((k) => (
              <Chip key={k} active={kind === k} onClick={() => setKind(k)}>{tr(kinds[k].label)} <span className="opacity-60">{kinds[k].ids.length}</span></Chip>
            ))}
          </div>
          <label className="flex items-center gap-3 rounded-full border border-ivory/10 bg-card px-5 py-2.5 md:w-80">
            <Search size={16} className="text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.sounds.filter} className="flex-1 bg-transparent text-sm placeholder:text-muted focus:outline-none" />
          </label>
        </div>
      </section>

      <section className="page pb-28 pt-8">
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((s, i) => (
              <motion.div key={s.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.04 }}>
                <SoundCard sound={s} animal={s.animal} index={i} withImage />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="py-16 text-center text-muted"><Volume2 className="mx-auto mb-3" />{t.nav.noResults}</p>}
      </section>
    </div>
  );
}
