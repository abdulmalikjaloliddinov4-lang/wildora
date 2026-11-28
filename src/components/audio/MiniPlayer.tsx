"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, X, ExternalLink } from "lucide-react";
import { useAudio } from "./AudioProvider";
import { PlayButton, Waveform } from "./Waveform";
import { useI18n } from "@/i18n/context";
import { formatTime } from "@/lib/utils";

/** Glass player docked at the bottom whenever a recording is loaded. */
export function MiniPlayer() {
  const { track, time, duration, error, volume, setVolume, close } = useAudio();
  const { t, tr } = useI18n();
  return (
    <AnimatePresence>
      {track && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="glass fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-4xl items-center gap-4 rounded-2xl px-4 py-3 md:bottom-5"
          role="region"
          aria-label={t.sounds.nowPlaying}
        >
          <PlayButton track={track} size={42} />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <p className="truncate text-sm font-medium text-ivory">{tr(track.title)}</p>
              {track.animal && <p className="hidden truncate font-mono text-[11px] italic text-muted sm:block">{track.animal.sci}</p>}
            </div>
            {error ? (
              <p className="mt-1 text-xs text-status-EN">{t.common.loadError}</p>
            ) : (
              <div className="mt-1 flex items-center gap-3">
                <span className="w-10 font-mono text-[10px] text-gold">{formatTime(time)}</span>
                <Waveform track={track} bars={64} height={22} className="flex-1" />
                <span className="w-10 font-mono text-[10px] text-muted">{formatTime(duration)}</span>
              </div>
            )}
          </div>
          <label className="hidden items-center gap-2 md:flex">
            <Volume2 size={16} className="text-muted" />
            <input
              type="range" min={0} max={1} step={0.05} value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="h-1 w-20 cursor-pointer accent-[#D4A24C]"
              aria-label="Volume"
            />
          </label>
          <a href={track.page} target="_blank" rel="noreferrer" title={`${track.credit} · ${track.license}`}
            className="hidden text-muted transition hover:text-gold sm:block">
            <ExternalLink size={16} />
          </a>
          <button onClick={close} aria-label={t.nav.close} className="text-muted transition hover:text-ivory">
            <X size={18} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
