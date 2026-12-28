"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { quizQuestions } from "@/lib/quiz";

const total = quizQuestions.length;

function scoreMessage(score: number) {
  if (score === total) return "Full marks. You know your supplements!";
  if (score >= total * 0.7) return "Great work. You have a solid grasp of the basics.";
  if (score >= total * 0.4) return "Good start. The answers below will fill in the gaps.";
  return "Everyone starts somewhere. Read through the answers below, then try again.";
}

export function Quiz() {
  // The results are shown once `step` moves past the last question.
  const [step, setStep] = useState(0);
  /** The chosen position for each question, in order. */
  const [answers, setAnswers] = useState<number[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef(step);

  useEffect(() => {
    // Move focus with the content, but leave it alone on first load.
    if (shownStep.current === step) return;
    shownStep.current = step;
    heading.current?.focus();
  }, [step]);

  function choose(choice: number) {
    setAnswers((current) => {
      const next = [...current];
      next[step] = choice;
      return next;
    });
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep(step + 1);
  }

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  if (step === total) {
    const score = quizQuestions.filter(({ answer }, i) => answers[i] === answer).length;

    return (
      <section aria-labelledby="results-title">
        <div className="panel panel-mint quiz-score">
          <h2 id="results-title" ref={heading} tabIndex={-1}>
            You scored {score} out of {total}
          </h2>
          <p>{scoreMessage(score)}</p>
          <div className="quiz-actions">
            <button type="button" className="button" onClick={restart}>
              Try again
            </button>
            <Link className="button button-outline" href="/discover">
              Browse supplements
            </Link>
          </div>
        </div>

        <h2 className="quiz-review-title">The answers</h2>
        <ol className="quiz-review">
          {quizQuestions.map(({ question, choices, answer, explanation }, i) => {
            const correct = answers[i] === answer;
            return (
              <li key={question}>
                <span className="pill-label" data-correct={correct}>
                  {correct ? "Correct" : "Not quite"}
                </span>
                <h3>
                  {i + 1}. {question}
                </h3>
                {!correct && <p>Your answer: {choices[answers[i]]}</p>}
                <p>
                  <strong>Correct answer: {choices[answer]}</strong>
                </p>
                <p>{explanation}</p>
              </li>
            );
          })}
        </ol>
      </section>
    );
  }

  const { question, choices } = quizQuestions[step];

  return (
    <form className="quiz-card" onSubmit={handleSubmit}>
      <p className="quiz-count" id="quiz-count">
        Question {step + 1} of {total}
      </p>
      <progress value={step + 1} max={total} aria-labelledby="quiz-count" />

      <h2 id="quiz-question" ref={heading} tabIndex={-1} aria-describedby="quiz-count">
        {question}
      </h2>
      <div className="quiz-choices" role="radiogroup" aria-labelledby="quiz-question">
        {choices.map((choice, i) => (
          <label key={`${step}-${choice}`}>
            <input
              type="radio"
              name={`question-${step}`}
              required
              checked={answers[step] === i}
              onChange={() => choose(i)}
            />
            {choice}
          </label>
        ))}
      </div>

      <div className="quiz-actions">
        {step > 0 && (
          <button type="button" className="button button-outline" onClick={() => setStep(step - 1)}>
            Back
          </button>
        )}
        <button type="submit" className="button">
          {step === total - 1 ? "See results" : "Next question"}
        </button>
      </div>
    </form>
  );
}
