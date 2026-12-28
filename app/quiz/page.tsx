import type { Metadata } from "next";
import { Quiz } from "@/components/Quiz";
import { quizQuestions } from "@/lib/quiz";

export const metadata: Metadata = {
  title: "Supplement quiz | Daily Dose",
  description:
    "Test your knowledge of common vitamins, minerals and supplements with a short, beginner-friendly quiz.",
};

export default function QuizPage() {
  return (
    <main id="main" className="page-section quiz" tabIndex={-1}>
      <h1>Supplement quiz</h1>
      <p>
        {quizQuestions.length} beginner-friendly questions on vitamins, minerals and what they do.
        You’ll see your score and the answers at the end.
      </p>
      <Quiz />
    </main>
  );
}
