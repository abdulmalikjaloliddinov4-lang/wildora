import type { Metadata } from "next";
import { SoundsPage } from "@/views/SoundsPage";

export const metadata: Metadata = { title: "Sounds" };

export default function Page() {
  return <SoundsPage />;
}
