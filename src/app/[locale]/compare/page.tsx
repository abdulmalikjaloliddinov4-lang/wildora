import type { Metadata } from "next";
import { ComparePage } from "@/views/ComparePage";

export const metadata: Metadata = { title: "Compare" };

export default function Page() {
  return <ComparePage />;
}
