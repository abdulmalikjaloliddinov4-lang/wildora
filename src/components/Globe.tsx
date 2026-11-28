"use client";
import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface GlobeMarker { location: [number, number]; size?: number; color?: [number, number, number] }

const toAngles = ([lat, lon]: [number, number]) => [Math.PI - ((lon * Math.PI) / 180 - Math.PI / 2), (lat * Math.PI) / 180] as const;

/**
 * Interactive WebGL globe (cobe). Drag to rotate; when `focus` changes the globe
 * glides to face that point. Falls back to an empty disc if WebGL is unavailable.
 */
export function Globe({
  markers, focus, className, autoRotate = true,
}: { markers: GlobeMarker[]; focus?: [number, number]; className?: string; autoRotate?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ phi: 0, theta: 0.25, targetPhi: null as number | null, targetTheta: 0.25, drag: null as null | { x: number; y: number; phi: number; theta: number } });
  const markersRef = useRef(markers);
  markersRef.current = markers;

  useEffect(() => {
    if (focus) {
      const [p, th] = toAngles(focus);
      const s = state.current;
      // choose the equivalent target angle closest to the current one
      const twoPi = Math.PI * 2;
      s.targetPhi = p + twoPi * Math.round((s.phi - p) / twoPi);
      s.targetTheta = Math.max(-0.6, Math.min(0.9, th));
    }
  }, [focus]);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let width = el.offsetWidth;
    let globe: ReturnType<typeof createGlobe> | null = null;
    try {
      globe = createGlobe(el, {
        devicePixelRatio: Math.min(2, window.devicePixelRatio || 1),
        width: width * 2, height: width * 2,
        phi: state.current.phi, theta: state.current.theta,
        dark: 1, diffuse: 1.4, mapSamples: 18000, mapBrightness: 5, mapBaseBrightness: 0.03,
        baseColor: [0.16, 0.2, 0.17], markerColor: [0.83, 0.64, 0.3], glowColor: [0.22, 0.2, 0.12],
        markers: markersRef.current.map((m) => ({ location: m.location, size: m.size ?? 0.06, color: m.color })),
        opacity: 0.95, markerElevation: 0,
      });
    } catch {
      return;
    }
    let raf = 0;
    const loop = () => {
      const s = state.current;
      if (!s.drag) {
        if (s.targetPhi !== null) {
          s.phi += (s.targetPhi - s.phi) * 0.06;
          if (Math.abs(s.targetPhi - s.phi) < 0.002) s.targetPhi = null;
        } else if (autoRotate) s.phi += 0.0025;
        s.theta += (s.targetTheta - s.theta) * 0.06;
      }
      globe!.update({
        phi: s.phi, theta: s.theta, width: width * 2, height: width * 2,
        markers: markersRef.current.map((m) => ({ location: m.location, size: m.size ?? 0.06, color: m.color })),
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onResize = () => { width = el.offsetWidth; };
    window.addEventListener("resize", onResize);
    requestAnimationFrame(() => { el.style.opacity = "1"; });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); globe?.destroy(); };
  }, [autoRotate]);

  return (
    <div className={cn("relative aspect-square w-full", className)}>
      <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(212,162,76,0.10),transparent_60%)]" />
      <canvas
        ref={canvas}
        className="h-full w-full cursor-grab opacity-0 transition-opacity duration-1000 active:cursor-grabbing"
        style={{ contain: "layout paint size" }}
        onPointerDown={(e) => {
          const s = state.current;
          s.drag = { x: e.clientX, y: e.clientY, phi: s.phi, theta: s.theta };
          s.targetPhi = null;
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const s = state.current;
          if (!s.drag) return;
          s.phi = s.drag.phi + (e.clientX - s.drag.x) / 160;
          s.targetTheta = s.theta = Math.max(-0.8, Math.min(0.9, s.drag.theta + (e.clientY - s.drag.y) / 300));
        }}
        onPointerUp={() => { state.current.drag = null; }}
        onPointerCancel={() => { state.current.drag = null; }}
      />
    </div>
  );
}
