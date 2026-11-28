import type { Metadata } from "next";
import { EvolutionPage } from "@/views/EvolutionPage";

export const metadata: Metadata = { title: "Evolution" };

export default function Page() {
  return <EvolutionPage />;
}
