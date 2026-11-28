"use client";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { Animal, Sound } from "@/data/types";
import { useI18n } from "@/i18n/context";
import { StatusPill, WildImage } from "../ui";
import { PlayButton, Waveform } from "./Waveform";
import { useAudio } from "./AudioProvider";
import { formatTime, cn } from "@/lib/utils";

const palette = ["#D4A24C", "#AAD19B", "#FFB68F", "#F3BE65"];

export function SoundCard({ sound, animal, index = 0, withImage = false }: { sound: Sound; animal: Animal; index?: number; withImage?: boolean }) {
  const { tr, href, t } = useI18n();
  const track = { ...sound, animal };
  const { track: cur, time, duration, error } = useAudio();
  const active = cur?.id === sound.id;
  const color = palette[index % palette.length];

  return (
    <div className={cn("panel group relative overflow-hidden transition hover:border-gold/25", active && "border-gold/40")}>
      {withImage && (
        <Link href={href(`/animals/${animal.slug}`)} className="relative block h-44">
          <WildImage media={animal.hero ?? animal.image} alt={tr(animal.name)} width={700} className="h-full w-full" imgClassName="group-hover:scale-105" />
          <div className="scrim absolute inset-0" />
          <div className="absolute inset-x-4 top-4 flex justify-between">
            <span className="rounded-full bg-night/70 px-2.5 py-1 font-mono text-[10px] text-gold backdrop-blur">{tr(sound.title)}</span>
            <StatusPill status={animal.status} short />
          </div>
          <div className="absolute bottom-3 left-5">
            <p className="font-display text-2xl text-ivory">{tr(animal.name)}</p>
            <p className="font-mono text-[11px] italic text-muted">{animal.sci}</p>
          </div>
        </Link>
      )}
      <div className="p-5">
        {!withImage && (
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]" style={{ color }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} /> {t.common.fieldRecording} {String(index + 1).padStart(2, "0")}
              </p>
              <h4 className="mt-2 font-display text-2xl text-ivory">{tr(sound.title)}</h4>
            </div>
            <span className="rounded-md bg-ivory/5 px-2 py-1 font-mono text-[11px] text-gold">{active ? formatTime(duration) : "--:--"}</span>
          </div>
        )}
        {sound.note && <p className="mb-4 text-sm leading-relaxed text-muted">{tr(sound.note)}</p>}
        <div className="flex items-center gap-4 rounded-xl bg-night/70 p-3">
          <PlayButton track={track} size={42} />
          <div className="flex-1">
            <Waveform track={track} bars={40} height={34} color={color} />
            {active && <p className="mt-1 font-mono text-[10px] text-muted">{error ? t.common.loadError : `${formatTime(time)} / ${formatTime(duration)}`}</p>}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 font-mono text-[10px] text-muted">
          <span className="truncate">© {sound.credit}</span>
          <a href={sound.page} target="_blank" rel="noreferrer" className="flex shrink-0 items-center gap-1 text-gold/80 hover:text-gold">
            {sound.license} <ExternalLink size={10} />
          </a>
        </div>
      </div>
    </div>
  );
}
