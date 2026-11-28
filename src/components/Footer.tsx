"use client";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/i18n/context";
import { LanguageSwitcher } from "./Navbar";

export function Footer() {
  const { t, href } = useI18n();
  const [sent, setSent] = useState(false);
  const cats = [
    { label: t.nav.wild, on: true }, { label: t.nav.marine }, { label: t.nav.birds }, { label: t.nav.insects }, { label: t.nav.domestic },
  ];
  const pages = [
    ["/explore", t.nav.explore], ["/evolution", t.nav.evolution], ["/sounds", t.nav.sounds],
    ["/habitats", t.nav.habitats], ["/compare", t.nav.compare], ["/quiz", t.nav.quiz],
  ] as const;

  return (
    <footer className="relative overflow-hidden border-t border-hair bg-night pb-28 pt-24">
      <motion.p
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2 }}
        className="pointer-events-none select-none text-center font-display text-[22vw] font-semibold leading-none tracking-tight text-ivory/[0.035] md:text-[16vw]"
        aria-hidden
      >
        WILDORA
      </motion.p>
      <div className="page -mt-[2vw] grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="flex items-center gap-2 font-display text-2xl tracking-[0.06em]"><span className="h-1.5 w-1.5 rounded-full bg-gold" /> WILDORA</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
          <LanguageSwitcher className="mt-6 w-fit" />
        </div>
        <div className="md:col-span-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">Wildora</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {pages.map(([p, label]) => (
              <li key={p}><Link href={href(p)} className="text-ivory/70 transition hover:text-ivory">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">{t.footer.categories}</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {cats.map((c) => (
              <li key={c.label} className={c.on ? "text-ivory" : "text-ivory/35"}>
                {c.label}{!c.on && <span className="ml-1 text-[11px]">({t.nav.soon})</span>}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">{t.footer.dispatch}</p>
          <p className="mt-4 text-sm text-muted">{t.footer.dispatchText}</p>
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="glass mt-4 flex items-center gap-2 rounded-full p-1.5 pl-5"
          >
            <input required type="email" placeholder={t.footer.email} aria-label={t.footer.email}
              className="min-w-0 flex-1 bg-transparent text-sm text-ivory placeholder:text-muted focus:outline-none" />
            <button className="flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-night transition hover:bg-gold-light">
              {sent ? <Check size={16} /> : <>{t.footer.subscribe}<ArrowRight size={14} /></>}
            </button>
          </form>
          {sent && <p className="mt-2 text-xs text-moss-light">{t.footer.thanks}</p>}
        </div>
      </div>
      <div className="page mt-16 flex flex-col gap-2 border-t border-hair pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-muted md:flex-row md:justify-between">
        <span>{t.footer.credits}</span>
        <span>{t.footer.data} · © {new Date().getFullYear()} Wildora</span>
      </div>
    </footer>
  );
}
