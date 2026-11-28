"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Animal, Sound } from "@/data/types";

export type Track = Sound & { animal?: Animal };

interface AudioState {
  track: Track | null;
  playing: boolean;
  time: number;
  duration: number;
  error: boolean;
  volume: number;
  toggle: (t: Track) => void;
  pause: () => void;
  seek: (fraction: number) => void;
  setVolume: (v: number) => void;
  close: () => void;
}

const Ctx = createContext<AudioState | null>(null);

/**
 * One shared <audio> element for the whole site, so only one recording plays at a time
 * and the docked mini-player can control whatever is playing.
 */
export function AudioProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [track, setTrack] = useState<Track | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);
  const [volume, setVol] = useState(0.9);

  useEffect(() => {
    const a = new Audio();
    a.preload = "none";
    ref.current = a;
    const on = (e: string, f: () => void) => a.addEventListener(e, f);
    on("timeupdate", () => setTime(a.currentTime));
    on("loadedmetadata", () => setDuration(a.duration));
    on("durationchange", () => setDuration(a.duration));
    on("play", () => setPlaying(true));
    on("pause", () => setPlaying(false));
    on("ended", () => { setPlaying(false); setTime(0); });
    return () => { a.pause(); a.src = ""; };
  }, []);

  const load = useCallback(async (t: Track) => {
    const a = ref.current!;
    setError(false); setTime(0); setDuration(0);
    // pick the first source format this browser can play
    const src = t.src.find((s) => {
      const ext = s.split("?")[0].split(".").pop()!.toLowerCase();
      const type = ext === "mp3" ? "audio/mpeg" : ext === "ogg" ? "audio/ogg" : ext === "wav" ? "audio/wav" : "";
      return !type || a.canPlayType(type) !== "";
    }) ?? t.src[0];
    a.src = src;
    a.volume = volume;
    try {
      await a.play();
    } catch {
      // try remaining sources before reporting an error
      for (const alt of t.src.filter((s) => s !== src)) {
        try { a.src = alt; await a.play(); return; } catch { /* next */ }
      }
      setError(true); setPlaying(false);
    }
  }, [volume]);

  const toggle = useCallback((t: Track) => {
    const a = ref.current;
    if (!a) return;
    if (track?.id === t.id) {
      if (a.paused) a.play().catch(() => setError(true)); else a.pause();
      return;
    }
    setTrack(t);
    void load(t);
  }, [track, load]);

  const value: AudioState = {
    track, playing, time, duration, error, volume,
    toggle,
    pause: () => ref.current?.pause(),
    seek: (f) => { const a = ref.current; if (a && isFinite(a.duration)) a.currentTime = f * a.duration; },
    setVolume: (v) => { setVol(v); if (ref.current) ref.current.volume = v; },
    close: () => { ref.current?.pause(); setTrack(null); },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAudio() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAudio outside provider");
  return c;
}
