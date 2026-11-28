"use client";
import type { Ancestor } from "@/data/types";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";
import { fmt } from "@/i18n/config";

/**
 * Typographic "specimen plate" for a prehistoric ancestor.
 * (No photographs exist; this avoids presenting artistic reconstructions as fact.)
 */
export function AncestorPlate({ a, className, big = false }: { a: Ancestor; className?: string; big?: boolean }) {
  const { tr, t, locale } = useI18n();
  const myaLabel = a.mya >= 1 ? `${a.mya}` : fmt(Math.round(a.mya * 1e6), locale);
  const unit = a.mya >= 1 ? t.common.mya : t.common.ya;
  return (
    <div className={cn("relative overflow-hidden rounded-card border border-hair bg-[radial-gradient(circle_at_70%_20%,#2a2618,#0b0f0c_65%)]", className)}>
      <div className="dot-grid absolute inset-0" aria-hidden />
      {/* concentric strata lines */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.18]" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M0 ${40 + i * 30} C 100 ${20 + i * 32}, 300 ${70 + i * 28}, 400 ${35 + i * 30}`} stroke="#D4A24C" strokeWidth="0.6" fill="none" />
        ))}
      </svg>
      <div className="absolute right-5 top-5 grid h-16 w-16 place-items-center rounded-full border border-gold/40 font-mono text-[9px] uppercase leading-tight tracking-wider text-gold/80">
        <span className="text-center">Fossil<br />record</span>
      </div>
      <div className={cn("relative flex h-full flex-col justify-end p-6", big && "md:p-8")}>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold">{tr(a.era)}</p>
        <p className={cn("mt-2 font-display font-semibold leading-none text-ivory/90", big ? (a.mya >= 1 ? "text-7xl md:text-8xl" : "text-5xl md:text-6xl") : a.mya >= 1 ? "text-6xl" : "text-4xl")}>
          ~{myaLabel}
        </p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{unit}</p>
        <p className="mt-4 font-display text-xl italic text-gold-light">{a.name}</p>
      </div>
    </div>
  );
}
