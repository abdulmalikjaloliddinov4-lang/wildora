"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function RootRedirect() {
  const router = useRouter();
  useEffect(() => {
    let l = "en";
    try {
      const saved = localStorage.getItem("wildora-locale");
      const nav = navigator.language.slice(0, 2).toLowerCase();
      l = saved && ["en", "ru", "uz"].includes(saved) ? saved : nav === "ru" ? "ru" : nav === "uz" ? "uz" : "en";
    } catch { /* default */ }
    router.replace(`/${l}/`);
  }, [router]);
  return (
    <div className="grid min-h-screen place-items-center">
      <p className="font-display text-2xl tracking-[0.1em] text-ivory/60">WILDORA</p>
    </div>
  );
}
