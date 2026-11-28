import type { Metadata } from "next";
import { QuizPage } from "@/views/QuizPage";

export const metadata: Metadata = { title: "Quiz" };

export default function Page() {
  return <QuizPage />;
}
