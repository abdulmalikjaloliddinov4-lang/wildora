"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, Check, RotateCcw, Share2, X, Timer } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useI18n } from "@/i18n/context";
import { animals } from "@/data/animals";
import { ancestors } from "@/data/ancestors";
import type { Animal, Ancestor, Status } from "@/data/types";
import { AncestorPlate } from "@/components/AncestorPlate";
import { PlayButton, Waveform } from "@/components/audio/Waveform";
import { useAudio } from "@/components/audio/AudioProvider";
import { Chip, Kicker, Reveal, TiltCard, WildImage, btnGlass, btnPrimary } from "@/components/ui";
import { cn, shuffle } from "@/lib/utils";

type Q =
  | { kind: "photo"; answer: Animal; options: Animal[] }
  | { kind: "sound"; answer: Animal; options: Animal[] }
  | { kind: "sci"; answer: Animal; options: Animal[] }
  | { kind: "ancestor"; answer: Animal; options: Animal[]; ancestor: Ancestor }
  | { kind: "status"; answer: Animal; options: Animal[]; status: Status };

type Mode = "all" | "photo" | "sound" | "ancestor";
const TIME = 30, COUNT = 10;

function optionsFor(answer: Animal, ok: (a: Animal) => boolean = () => true) {
  return shuffle([answer, ...shuffle(animals.filter((a) => a.slug !== answer.slug && ok(a))).slice(0, 3)]);
}

function buildQuiz(mode: Mode): Q[] {
  const qs: Q[] = [];
  const kinds: Q["kind"][] = mode === "all" ? ["photo", "sound", "sci", "ancestor", "status"] : [mode];
  let guard = 0;
  while (qs.length < COUNT && guard++ < 500) {
    const kind = kinds[qs.length % kinds.length];
    const answer = animals[Math.floor(Math.random() * animals.length)];
    if (kind === "sound" && !answer.sounds.length) continue;
    if (qs.some((q) => q.kind === kind && q.answer.slug === answer.slug)) continue;
    if (kind === "ancestor") {
      // pick an ancestor that, among the options, belongs only to the answer
      const anc = shuffle(answer.ancestry.map((id) => ancestors[id]).filter((x) => !x.relative))[0];
      if (!anc) continue;
      const options = optionsFor(answer, (a) => !a.ancestry.includes(anc.id));
      qs.push({ kind, answer, options, ancestor: anc });
    } else if (kind === "status") {
      const options = optionsFor(answer, (a) => a.status !== answer.status);
      qs.push({ kind, answer, options, status: answer.status });
    } else {
      qs.push({ kind, answer, options: optionsFor(answer) } as Q);
    }
  }
  return qs;
}

export function QuizPage() {
  const { t, tr } = useI18n();
  const { close } = useAudio();
  const [mode, setMode] = useState<Mode>("all");
  const [quiz, setQuiz] = useState<Q[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(TIME);
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const q = quiz?.[i];

  const start = () => { close(); setQuiz(buildQuiz(mode)); setI(0); setScore(0); setPicked(null); setLeft(TIME); setDone(false); };
  const choose = useCallback((slug: string) => {
    if (!q || picked) return;
    setPicked(slug);
    if (slug === q.answer.slug) setScore((s) => s + 1);
  }, [q, picked]);

  useEffect(() => {
    if (!quiz || picked || done) return;
    if (left <= 0) { setPicked("__timeout"); return; }
    const id = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [left, quiz, picked, done]);

  const next = () => {
    close();
    if (!quiz) return;
    if (i + 1 >= quiz.length) { setDone(true); return; }
    setI(i + 1); setPicked(null); setLeft(TIME);
  };

  const tier = t.quiz.tiers[Math.min(3, Math.floor((score / COUNT) * 4))];
  const share = async () => {
    const text = `WILDORA — ${t.quiz.score}: ${score}/${COUNT} · ${tier}`;
    try {
      if (navigator.share) await navigator.share({ text, url: window.location.href });
      else { await navigator.clipboard.writeText(`${text} ${window.location.href}`); setCopied(true); }
    } catch { /* dismissed */ }
  };

  const prompt = (q: Q) =>
    q.kind === "photo" ? t.quiz.qPhoto :
    q.kind === "sound" ? t.quiz.qSound :
    q.kind === "sci" ? t.quiz.qSci :
    q.kind === "ancestor" ? t.quiz.qAncestor :
    `${t.quiz.qStatus} “${t.status[q.status]}”?`;

  /* ── intro ── */
  if (!quiz) {
    const deck = ["african-lion", "siberian-tiger", "grey-wolf", "golden-eagle"].map((s) => animals.find((a) => a.slug === s)!);
    return (
      <div className="pt-32">
        <section className="page grid min-h-[70vh] items-center gap-12 pb-24 lg:grid-cols-2">
          <div>
            <Reveal><Kicker>{t.quiz.kicker}</Kicker></Reveal>
            <Reveal delay={0.05}><h1 className="mt-4 font-display text-5xl font-semibold leading-[1.02] md:text-7xl">{t.quiz.title}</h1></Reveal>
            <Reveal delay={0.1}><p className="mt-5 max-w-lg text-lg text-muted">{t.quiz.text}</p></Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-2">
                {(["all", "photo", "sound", "ancestor"] as Mode[]).map((m) => (
                  <Chip key={m} active={mode === m} onClick={() => setMode(m)}>
                    {m === "all" ? t.explore.all : m === "photo" ? t.quiz.qPhoto.replace("?", "") : m === "sound" ? t.nav.sounds : t.nav.evolution}
                  </Chip>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex items-center gap-5">
                <button onClick={start} className={`${btnPrimary} px-8 py-4 text-base`}>{t.quiz.start} <ArrowRight size={18} /></button>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{COUNT} · {TIME}s</span>
              </div>
            </Reveal>
          </div>
          <div className="relative h-[460px]">
            {deck.map((a, k) => (
              <motion.div key={a.slug} className="absolute w-[46%]"
                style={{ left: `${[2, 50, 8, 52][k]}%`, top: `${[0, 8, 50, 56][k]}%` }}
                initial={{ opacity: 0, y: 30, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: [-6, 4, 3, -4][k] }} transition={{ delay: 0.2 + k * 0.12, type: "spring" }}>
                <TiltCard className="rounded-card">
                  <div className="overflow-hidden rounded-card border border-hair shadow-glass">
                    <WildImage media={a.hero ?? a.image} alt={tr(a.name)} width={600} className="aspect-[4/3]" />
                    <div className="bg-card px-4 py-3">
                      <p className="font-mono text-[9px] uppercase tracking-wider text-gold">#{String(k + 1).padStart(2, "0")}</p>
                      <p className="font-display text-lg">{tr(a.name)}</p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  /* ── results ── */
  if (done) {
    return (
      <div className="page grid min-h-screen place-items-center pb-24 pt-32">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="panel relative w-full max-w-xl overflow-hidden p-10 text-center">
          <div className="pointer-events-none absolute left-1/2 top-0 h-60 w-60 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />
          <motion.div initial={{ rotate: -20, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", delay: 0.2 }}
            className="relative mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-gold bg-night shadow-glow">
            <Award className="text-gold" size={36} />
          </motion.div>
          <p className="relative mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">{t.quiz.score}</p>
          <h2 className="relative mt-2 font-display text-4xl">{tier}</h2>
          <p className="relative mt-4 font-display text-7xl text-gold-light">{score} <span className="text-ivory/30">/</span> {COUNT}</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <button onClick={share} className={btnPrimary}><Share2 size={16} /> {t.quiz.share}</button>
            <button onClick={start} className={btnGlass}><RotateCcw size={16} /> {t.quiz.retake}</button>
          </div>
          {copied && <p className="mt-3 text-xs text-moss-light">{t.quiz.copied}</p>}
        </motion.div>
      </div>
    );
  }

  /* ── question ── */
  const answered = picked !== null;
  return (
    <div className="page pb-24 pt-32">
      <div className="panel mx-auto max-w-5xl p-6 md:p-8">
        <div className="flex items-center gap-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{t.quiz.question} {i + 1} {t.quiz.of} {quiz.length}</p>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ivory/10">
            <motion.div className="h-full bg-gold" animate={{ width: `${((i + (answered ? 1 : 0)) / quiz.length) * 100}%` }} />
          </div>
          <div className="relative grid h-12 w-12 place-items-center">
            <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90">
              <circle cx="20" cy="20" r="17" fill="none" stroke="rgba(243,239,230,0.1)" strokeWidth="3" />
              <motion.circle cx="20" cy="20" r="17" fill="none" stroke={left <= 5 ? "#E07A3C" : "#D4A24C"} strokeWidth="3" animate={{ pathLength: left / TIME }} transition={{ duration: 0.4 }} />
            </svg>
            <span className="font-mono text-[11px]">{left}s</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35 }}
            className="mt-8 grid gap-8 md:grid-cols-[1fr_1.1fr]">
            <div>
              {q!.kind === "photo" && <WildImage media={q!.answer.image} alt="?" width={900} className="aspect-[4/3] rounded-card" />}
              {q!.kind === "sound" && (
                <div className="grid aspect-[4/3] place-items-center rounded-card bg-[radial-gradient(circle_at_50%_40%,#2a2618,#0b0f0c_70%)] p-8">
                  <div className="w-full text-center">
                    <PlayButton track={{ ...q!.answer.sounds[0], id: `quiz-${i}`, animal: undefined }} size={80} className="mx-auto" />
                    <Waveform track={{ ...q!.answer.sounds[0], id: `quiz-${i}` }} bars={40} height={48} className="mt-8" />
                  </div>
                </div>
              )}
              {q!.kind === "sci" && (
                <div className="grid aspect-[4/3] place-items-center rounded-card border border-hair bg-night/60 p-8 text-center">
                  <p className="font-display text-4xl italic text-gold-light md:text-5xl">{q!.answer.sci}</p>
                </div>
              )}
              {q!.kind === "ancestor" && <AncestorPlate a={q!.ancestor} className="aspect-[4/3]" big />}
              {q!.kind === "status" && (
                <div className="grid aspect-[4/3] place-items-center rounded-card border border-hair bg-night/60 p-8 text-center">
                  <p className="font-display text-3xl" style={{ color: `var(--st-${q!.status})` }}>{q!.status} · {t.status[q!.status]}</p>
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <h2 className="font-display text-3xl leading-tight md:text-4xl">{prompt(q!)}</h2>
              {q!.kind === "ancestor" && <p className="mt-3 text-sm text-muted">{tr(q!.ancestor.text)}</p>}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {q!.options.map((o, k) => {
                  const right = o.slug === q!.answer.slug;
                  const st = !answered ? "idle" : right ? "right" : picked === o.slug ? "wrong" : "dim";
                  return (
                    <button key={o.slug} disabled={answered} onClick={() => choose(o.slug)}
                      className={cn("flex items-center gap-3 rounded-xl border p-4 text-left transition",
                        st === "idle" && "border-hair bg-card hover:-translate-y-0.5 hover:border-gold/40",
                        st === "right" && "border-moss-light bg-moss/25",
                        st === "wrong" && "border-status-CR bg-status-CR/15",
                        st === "dim" && "border-hair bg-card opacity-40")}>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-night font-mono text-xs text-gold">
                        {st === "right" ? <Check size={15} /> : st === "wrong" ? <X size={15} /> : "ABCD"[k]}
                      </span>
                      <span>
                        <span className="block">{tr(o.name)}</span>
                        {q!.kind !== "sci" && <span className="block font-mono text-[10px] italic text-muted">{o.sci}</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
              <AnimatePresence>
                {answered && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-auto pt-6">
                    <div className={cn("flex items-start gap-3 rounded-xl p-4 text-sm",
                      picked === q!.answer.slug ? "bg-moss/20 text-moss-light" : "bg-status-EN/10 text-status-EN")}>
                      {picked === "__timeout" ? <Timer size={16} className="mt-0.5 shrink-0" /> : picked === q!.answer.slug ? <Check size={16} className="mt-0.5 shrink-0" /> : <X size={16} className="mt-0.5 shrink-0" />}
                      <span>
                        <b>{picked === "__timeout" ? t.quiz.timeUp : picked === q!.answer.slug ? t.quiz.correct : `${t.quiz.wrong} ${tr(q!.answer.name)}.`}</b>{" "}
                        <span className="text-ivory/75">{tr(q!.answer.facts[0].d)}</span>
                      </span>
                    </div>
                    <button onClick={next} className={`${btnPrimary} mt-4`}>{i + 1 >= quiz.length ? t.quiz.finish : t.quiz.next} <ArrowRight size={16} /></button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
