import type { Metadata } from "next";
import { HabitatsPage } from "@/views/HabitatsPage";

export const metadata: Metadata = { title: "Habitats" };

export default function Page() {
  return <HabitatsPage />;
}
