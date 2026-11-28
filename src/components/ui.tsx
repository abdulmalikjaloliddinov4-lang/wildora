"use client";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Media, Status } from "@/data/types";
import { imageUrl } from "@/lib/media";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/context";
import { fmt } from "@/i18n/config";

/* ───────────── Image with graceful fallback ───────────── */
export function WildImage({
  media, alt, width = 1280, className, imgClassName, priority, credit = false,
}: {
  media: Media; alt: string; width?: number; className?: string; imgClassName?: string; priority?: boolean; credit?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // images can finish loading before hydration attaches onLoad — check once mounted
  useEffect(() => {
    const el = img.current;
    if (el?.complete) { if (el.naturalWidth > 0) setLoaded(true); else setFailed(true); }
  }, []);
  return (
    <div className={cn("relative overflow-hidden bg-card", className)}>
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={img}
          src={imageUrl(media, width)}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{ objectPosition: media.focus ?? "50% 50%" }}
          className={cn(
            "h-full w-full object-cover transition-[opacity,transform] duration-700",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,#2a3a2c,#0b0f0c_70%)]">
          <span className="font-display text-5xl text-ivory/15">{alt.slice(0, 1)}</span>
        </div>
      )}
      {!loaded && !failed && <div className="absolute inset-0 animate-shimmer bg-[linear-gradient(90deg,#1c241f_0%,#263029_50%,#1c241f_100%)] bg-[length:200%_100%]" />}
      {credit && (
        <span className="absolute bottom-2 right-3 z-10 font-mono text-[9px] uppercase tracking-wider text-ivory/50">
          © {media.credit} · {media.license}
        </span>
      )}
    </div>
  );
}

/* ───────────── IUCN status pill ───────────── */
export function StatusPill({ status, short = false, className }: { status: Status; short?: boolean; className?: string }) {
  const { t } = useI18n();
  return (
    <span
      className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]", className)}
      style={{ color: `var(--st-${status})`, background: `color-mix(in srgb, var(--st-${status}) 16%, transparent)` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: `var(--st-${status})` }} />
      {status}{!short && <> · {t.status[status]}</>}
    </span>
  );
}

/* ───────────── Section header ───────────── */
export function Kicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-gold", className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
      {children}
    </p>
  );
}

export function SectionHeader({
  kicker, title, text, align = "left", children,
}: { kicker: string; title: React.ReactNode; text?: string; align?: "left" | "center"; children?: React.ReactNode }) {
  return (
    <div className={cn("mb-12 flex flex-col gap-6 md:mb-16", align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between")}>
      <div className={cn("max-w-3xl", align === "center" && "flex flex-col items-center")}>
        <Reveal><Kicker>{kicker}</Kicker></Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ivory md:text-6xl">{title}</h2>
        </Reveal>
        {text && align === "center" && <Reveal delay={0.1}><p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{text}</p></Reveal>}
      </div>
      {text && align === "left" && <Reveal delay={0.1}><p className="max-w-md text-base leading-relaxed text-muted">{text}</p></Reveal>}
      {children}
    </div>
  );
}

/* ───────────── Scroll reveal ───────────── */
export function Reveal({
  children, delay = 0, y = 24, className, as = "div",
}: { children: React.ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "span" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

/** Headline that reveals word by word. */
export function SplitWords({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}{i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ───────────── 3D tilt card with cursor glow ───────────── */
export function TiltCard({ children, className, max = 8 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 200, damping: 20 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(212,162,76,0.18), transparent 45%)`;

  return (
    <motion.div
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => { mx.set(0.5); my.set(0.5); }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={cn("group relative", className)}
    >
      {children}
      <motion.div className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glow }} />
    </motion.div>
  );
}

/* ───────────── Animated counter ───────────── */
export function Counter({ to, decimals = 0, prefix = "", suffix = "" }: { to: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const { locale } = useI18n();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  const shown = decimals ? v.toFixed(decimals) : fmt(Math.round(v), locale);
  return <span ref={ref}>{prefix}{shown}{suffix}</span>;
}

/* ───────────── Chip / filter pill ───────────── */
export function Chip({
  active, children, onClick, className,
}: { active?: boolean; children: React.ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "relative whitespace-nowrap rounded-full px-4 py-1.5 text-sm transition",
        active ? "text-night" : "bg-ivory/5 text-ivory/80 hover:bg-ivory/10 hover:text-ivory",
        className,
      )}
    >
      {active && <motion.span layoutId={undefined} className="absolute inset-0 rounded-full bg-gold" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} />}
      <span className="relative">{children}</span>
    </button>
  );
}

/* ───────────── Buttons ───────────── */
export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-night shadow-glow transition hover:-translate-y-0.5 hover:bg-gold-light active:translate-y-0";
export const btnGlass =
  "inline-flex items-center justify-center gap-2 rounded-full border border-ivory/15 bg-ivory/[0.06] px-6 py-3 text-sm font-medium text-ivory backdrop-blur-md transition hover:bg-ivory/[0.12]";
export const linkMono =
  "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-gold transition hover:gap-2.5";
