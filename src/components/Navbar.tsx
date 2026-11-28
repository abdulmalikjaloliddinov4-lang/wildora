"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Menu, Search, X, CornerDownLeft } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/i18n/context";
import { locales, localeLabels, localeNames, type Locale } from "@/i18n/config";
import { animals } from "@/data/animals";
import { cn } from "@/lib/utils";
import { StatusPill, WildImage } from "./ui";

const links = ["/", "/explore", "/evolution", "/sounds", "/habitats", "/compare", "/quiz"] as const;
const linkKey = { "/": "home", "/explore": "explore", "/evolution": "evolution", "/sounds": "sounds", "/habitats": "habitats", "/compare": "compare", "/quiz": "quiz" } as const;

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const go = (l: Locale) => {
    const rest = pathname.replace(/^\/(en|ru|uz)(?=\/|$)/, "");
    try { localStorage.setItem("wildora-locale", l); } catch { /* ignore */ }
    router.push(`/${l}${rest || "/"}`);
  };
  return (
    <div className={cn("flex items-center rounded-full border border-hair bg-ivory/[0.04] p-0.5", className)} role="group" aria-label="Language">
      {(["uz", "ru", "en"] as Locale[]).map((l) => (
        <button
          key={l}
          onClick={() => go(l)}
          title={localeNames[l]}
          aria-pressed={l === locale}
          className={cn("relative rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider transition", l === locale ? "text-night" : "text-muted hover:text-ivory")}
        >
          {l === locale && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
          <span className="relative">{localeLabels[l]}</span>
        </button>
      ))}
    </div>
  );
}

function Categories() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const items = [
    { label: t.nav.wild, active: true },
    { label: t.nav.marine }, { label: t.nav.birds }, { label: t.nav.insects }, { label: t.nav.domestic },
  ];
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-1 text-sm text-ivory/75 transition hover:text-ivory" aria-expanded={open}>
        {t.nav.categories} <ChevronDown size={14} className={cn("transition", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="glass absolute left-1/2 top-full mt-4 w-60 -translate-x-1/2 rounded-2xl p-2"
          >
            {items.map((it) => (
              <div key={it.label} className={cn("flex items-center justify-between rounded-xl px-3 py-2.5 text-sm", it.active ? "bg-ivory/[0.06] text-ivory" : "text-ivory/40")}>
                <span className="flex items-center gap-2">
                  <span className={cn("h-1.5 w-1.5 rounded-full", it.active ? "bg-gold" : "bg-ivory/20")} />
                  {it.label}
                </span>
                {!it.active && <span className="rounded border border-ivory/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-ivory/40">{t.nav.soon}</span>}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, tr, href, locale } = useI18n();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return animals;
    return animals.filter((a) =>
      [a.name.en, a.name.ru, a.name.uz, a.sci, a.classification.family].some((x) => x.toLowerCase().includes(s)),
    );
  }, [q]);
  useEffect(() => { if (open) { setQ(""); setSel(0); setTimeout(() => input.current?.focus(), 50); } }, [open]);
  useEffect(() => setSel(0), [q]);
  const go = (slug: string) => { onClose(); router.push(href(`/animals/${slug}`)); };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-start justify-center bg-night/70 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            initial={{ y: -20, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: -20, scale: 0.97 }}
            className="glass w-full max-w-xl overflow-hidden rounded-2xl" onClick={(e) => e.stopPropagation()}
            role="dialog" aria-label={t.nav.search}
          >
            <div className="flex items-center gap-3 border-b border-hair px-5 py-4">
              <Search size={18} className="text-muted" />
              <input
                ref={input} autoFocus value={q} onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
                  if (e.key === "Enter" && results[sel]) go(results[sel].slug);
                  if (e.key === "Escape") onClose();
                }}
                placeholder={t.nav.searchPlaceholder}
                className="flex-1 bg-transparent text-ivory placeholder:text-muted focus:outline-none"
              />
              <kbd className="rounded border border-ivory/15 px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" data-lenis-prevent>
              {results.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted">{t.nav.noResults}</li>}
              {results.map((a, i) => (
                <li key={a.slug}>
                  <button onMouseEnter={() => setSel(i)} onClick={() => go(a.slug)}
                    className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition", i === sel && "bg-ivory/[0.07]")}>
                    <WildImage media={a.image} alt={a.name[locale]} width={120} className="h-10 w-10 shrink-0 rounded-lg" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-ivory">{tr(a.name)}</span>
                      <span className="block truncate font-mono text-[11px] italic text-muted">{a.sci}</span>
                    </span>
                    <StatusPill status={a.status} short />
                    {i === sel && <CornerDownLeft size={14} className="text-gold" />}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Navbar() {
  const { t, href, locale } = useI18n();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 300 && !mobile);
  });
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch(true); }
      if (e.key === "/" && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); setSearch(true); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => setMobile(false), [pathname]);

  const current = pathname.replace(/^\/(en|ru|uz)/, "").replace(/\/$/, "") || "/";
  const isActive = (l: string) => (l === "/" ? current === "/" : current.startsWith(l));

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5"
      >
        <nav className="glass mx-auto flex max-w-[1180px] items-center justify-between gap-4 rounded-full py-2 pl-5 pr-2">
          <Link href={href("/")} className="flex items-center gap-2 font-display text-lg font-medium tracking-[0.06em] text-ivory">
            <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-glow" /> WILDORA
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l}>
                <Link href={href(l)} className={cn("relative rounded-full px-3 py-1.5 text-sm transition", isActive(l) ? "text-gold" : "text-ivory/75 hover:text-ivory")}>
                  {isActive(l) && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-gold/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{t.nav[linkKey[l]]}</span>
                </Link>
              </li>
            ))}
            <li className="ml-2"><Categories /></li>
          </ul>

          <div className="flex items-center gap-2">
            <button onClick={() => setSearch(true)} aria-label={t.nav.search}
              className="flex h-9 items-center gap-2 rounded-full px-2.5 text-muted transition hover:bg-ivory/[0.06] hover:text-ivory">
              <Search size={17} />
              <kbd className="hidden rounded border border-ivory/15 px-1.5 font-mono text-[10px] xl:block">Ctrl K</kbd>
            </button>
            <LanguageSwitcher className="hidden sm:flex" />
            <button onClick={() => setMobile((m) => !m)} aria-label={t.nav.menu} aria-expanded={mobile}
              className="grid h-9 w-9 place-items-center rounded-full bg-gold text-night lg:hidden">
              {mobile ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobile && (
            <motion.div
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="glass mx-auto mt-2 max-w-[1180px] rounded-3xl p-4 lg:hidden"
            >
              <ul className="grid grid-cols-2 gap-1">
                {links.map((l, i) => (
                  <motion.li key={l} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
                    <Link href={href(l)} className={cn("block rounded-xl px-4 py-3 text-base", isActive(l) ? "bg-gold/10 text-gold" : "text-ivory/85")}>
                      {t.nav[linkKey[l]]}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-hair pt-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{t.nav.categories}: {t.nav.wild}</span>
                <LanguageSwitcher key={locale} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
      <SearchPalette open={search} onClose={() => setSearch(false)} />
    </>
  );
}

export { locales };
