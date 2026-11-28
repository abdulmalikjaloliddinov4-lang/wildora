"use client";
import { motion } from "framer-motion";
import { Pause, Play, AlertCircle, Loader2 } from "lucide-react";
import { useMemo } from "react";
import { cn, seeded } from "@/lib/utils";
import { useAudio, type Track } from "./AudioProvider";
import { useI18n } from "@/i18n/context";

/** Bar waveform (stable per track). Click or drag to seek when the track is active. */
export function Waveform({
  track, bars = 48, color = "#D4A24C", className, height = 40,
}: { track: Track; bars?: number; color?: string; className?: string; height?: number }) {
  const { track: cur, time, duration, playing, seek } = useAudio();
  const active = cur?.id === track.id;
  const progress = active && duration ? time / duration : 0;
  const heights = useMemo(() => {
    const r = seeded(track.id);
    return Array.from({ length: bars }, (_, i) => {
      const env = Math.sin((i / bars) * Math.PI) * 0.6 + 0.4;
      return Math.max(0.12, Math.min(1, env * (0.35 + r() * 0.75)));
    });
  }, [track.id, bars]);

  const handle = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    seek(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
  };

  return (
    <div
      className={cn("flex items-center gap-[3px] select-none", active && "cursor-pointer", className)}
      style={{ height }}
      onPointerDown={handle}
      role={active ? "slider" : undefined}
      aria-valuenow={Math.round(progress * 100)}
    >
      {heights.map((h, i) => {
        const lit = i / bars < progress;
        return (
          <motion.span
            key={i}
            className="flex-1 rounded-full"
            style={{ background: color, opacity: lit ? 1 : 0.28, height: `${h * 100}%` }}
            animate={active && playing ? { scaleY: [1, 0.55 + (i % 5) * 0.12, 1] } : { scaleY: 1 }}
            transition={active && playing ? { duration: 0.6 + (i % 7) * 0.08, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
          />
        );
      })}
    </div>
  );
}

export function PlayButton({
  track, size = 44, className, label,
}: { track: Track; size?: number; className?: string; label?: string }) {
  const { track: cur, playing, error, toggle, duration } = useAudio();
  const { t } = useI18n();
  const active = cur?.id === track.id;
  const loading = active && playing && !duration;
  const Icon = active && error ? AlertCircle : active && playing ? (loading ? Loader2 : Pause) : Play;
  return (
    <button
      type="button"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(track); }}
      aria-label={label ?? (active && playing ? t.common.pause : t.common.play)}
      className={cn(
        "relative grid shrink-0 place-items-center rounded-full bg-gold text-night shadow-glow transition hover:scale-105 hover:bg-gold-light active:scale-95",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {active && playing && (
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/30" aria-hidden />
      )}
      <Icon className={cn("relative", loading && "animate-spin")} size={size * 0.42} fill={Icon === Play || Icon === Pause ? "currentColor" : "none"} />
    </button>
  );
}
