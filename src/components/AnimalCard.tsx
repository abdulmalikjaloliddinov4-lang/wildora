"use client";
import Link from "next/link";
import { ArrowRight, Volume2, MapPin } from "lucide-react";
import type { Animal } from "@/data/types";
import { useI18n } from "@/i18n/context";
import { StatusPill, TiltCard, WildImage, linkMono } from "./ui";
import { PlayButton } from "./audio/Waveform";
import { cn } from "@/lib/utils";
import { fmt } from "@/i18n/config";

/** Portrait card used in grids and carousels. */
export function AnimalCard({ animal, variant = "portrait", className }: { animal: Animal; variant?: "portrait" | "catalog"; className?: string }) {
  const { tr, href, t, locale } = useI18n();
  const sound = animal.sounds[0];
  const track = sound ? { ...sound, animal } : null;

  return (
    <TiltCard className={cn("rounded-card", className)}>
      <Link
        href={href(`/animals/${animal.slug}`)}
        className="relative block overflow-hidden rounded-card border border-hair bg-card shadow-glass"
      >
        <WildImage
          media={animal.image}
          alt={tr(animal.name)}
          width={800}
          className={variant === "portrait" ? "aspect-[3/4]" : "aspect-[4/5]"}
          imgClassName="group-hover:scale-[1.06]"
        />
        <div className="scrim absolute inset-0" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <StatusPill status={animal.status} short={variant === "portrait"} className="backdrop-blur-md" />
          {track && (
            <span onClick={(e) => e.preventDefault()}>
              <PlayButton track={track} size={34} />
            </span>
          )}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5">
          {variant === "catalog" && (
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.12em] text-moss-light">{t.habitat[animal.habitats[0]]}</p>
          )}
          <p className="font-mono text-[11px] italic text-muted">{animal.sci}</p>
          <h3 className="mt-1 font-display text-2xl font-medium leading-tight text-ivory md:text-[1.7rem]">{tr(animal.name)}</h3>
          {variant === "catalog" ? (
            <>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-muted">
                <span className="flex items-center gap-1"><MapPin size={11} />{animal.continents.slice(0, 2).map((c) => t.continent[c]).join(" · ")}</span>
                <span>{fmt(animal.stats.weight[0], locale)}–{fmt(animal.stats.weight[1], locale)} {t.common.kg}</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-hair pt-3">
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-gold/80">
                  {track ? <><Volume2 size={11} /> {t.explore.soundAvailable}</> : <span className="text-muted">{t.diet[animal.diet]}</span>}
                </span>
                <span className={linkMono}>{t.common.monograph}<ArrowRight size={12} /></span>
              </div>
            </>
          ) : (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ivory/70 opacity-0 transition-all duration-500 group-hover:opacity-100">{tr(animal.tagline)}</p>
          )}
        </div>
      </Link>
    </TiltCard>
  );
}
