"use client";
import { useState } from "react";
import type { Lesson, Question } from "./content";
import {
  SuccessCelebration,
  SelectionMark,
} from "@/components/SuccessCelebration";
export function ChoiceQuestion({
  question,
  label,
  passed,
  onPass,
}: {
  question: Question;
  label: string;
  passed: boolean;
  onPass: () => void;
}) {
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const displayedAnswer = passed ? question.answer : answer;
  // Stable presentation order; the first choice is not always the correct one.
  const pivot = question.prompt.length % question.options.length;
  const options = [
    ...question.options.slice(pivot),
    ...question.options.slice(0, pivot),
  ];
  return (
    <section className="question-card">
      <h3>{label}</h3>
      <fieldset disabled={passed}>
        <legend className="question-prompt">{question.prompt}</legend>
        <div className="answer-options">
          {options.map((option) => (
            <label
              className={`choice ${displayedAnswer === option ? "selected" : ""}`}
              key={option}
            >
              <input
                type="radio"
                name={label}
                value={option}
                checked={displayedAnswer === option}
                onChange={() => {
                  setAnswer(option);
                  setFeedback("");
                }}
              />
              <span>{option}</span>
              {displayedAnswer === option && <SelectionMark />}
            </label>
          ))}
        </div>
      </fieldset>
      {passed && feedback.startsWith("Correct.") && (
        <SuccessCelebration heading="h4" announce={false} />
      )}
      <div className="question-actions">
        <button
          className="button button-small"
          disabled={!answer || passed}
          onClick={() => {
            if (answer === question.answer) {
              onPass();
              setFeedback(`Correct. ${question.explanation}`);
            } else
              setFeedback(
                "Not quite yet. Revisit the example and try another answer.",
              );
          }}
        >
          Check answer
        </button>
        <span className="feedback-line" role="status">
          {passed ? `✓ Completed. ${question.explanation}` : feedback}
        </span>
      </div>
      {!passed && feedback && (
        <details className="ref-soft-note">
          <summary>Show a concept reminder</summary>
          <p>{question.explanation}</p>
        </details>
      )}
    </section>
  );
}
export function MatchGame({
  lesson,
  passed,
  onPass,
}: {
  lesson: Lesson;
  passed: boolean;
  onPass: () => void;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState("");
  return (
    <section className="question-card">
      <p className="eyebrow">GAME 1 OF 3 / CONCEPT MATCH</p>
      <h3>Connect the idea</h3>
      <p>Match each term with its meaning.</p>
      <div className="match-grid">
        {lesson.terms.map(([term, correctMeaning], index) => (
          <div key={term}>
            <label htmlFor={`match-${lesson.slug}-${index}`}>
              <strong>{term}</strong>
            </label>
            <select
              id={`match-${lesson.slug}-${index}`}
              disabled={passed}
              value={passed ? correctMeaning : (answers[term] ?? "")}
              onChange={(event) => {
                setAnswers({ ...answers, [term]: event.target.value });
                setFeedback("");
              }}
            >
              <option value="">Choose a meaning</option>
              {[...lesson.terms].reverse().map(([, meaning]) => (
                <option key={meaning} value={meaning}>
                  {meaning}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <div className="question-actions">
        <button
          className="button button-small"
          disabled={passed || lesson.terms.some(([term]) => !answers[term])}
          onClick={() => {
            if (
              lesson.terms.every(([term, meaning]) => answers[term] === meaning)
            ) {
              onPass();
              setFeedback("All pairs match. You connected the ideas.");
            } else
              setFeedback(
                `Some pairs need another look. ${lesson.terms.filter(([term, meaning]) => answers[term] === meaning).length} of ${lesson.terms.length} pairs match. Compare the terms with the overview and try again.`,
              );
          }}
        >
          Check matches
        </button>
        <span role="status" className="feedback-line">
          {passed ? "✓ All pairs matched" : feedback}
        </span>
      </div>
      {passed && feedback.startsWith("All pairs match.") && (
        <SuccessCelebration
          title="All pairs matched!"
          message="You connected the names with their meanings."
          heading="h4"
          announce={false}
        />
      )}
    </section>
  );
}
export function OrderGame({
  lesson,
  passed,
  onPass,
}: {
  lesson: Lesson;
  passed: boolean;
  onPass: () => void;
}) {
  const [order, setOrder] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  return (
    <section className="question-card">
      <p className="eyebrow">GAME 2 OF 3 / STEP BUILDER</p>
      <h3>Build the sequence</h3>
      <p>
        Select the steps in the order you would follow. You can undo and try
        again.
      </p>
      <div className="step-pool">
        {[...lesson.steps].reverse().map((step) => (
          <button
            className="choice"
            key={step}
            disabled={passed || order.includes(step)}
            onClick={() => {
              setOrder([...order, step]);
              setFeedback("");
            }}
          >
            {step} <span aria-hidden="true">＋</span>
          </button>
        ))}
      </div>
      <ol className="built-steps">
        {(passed ? lesson.steps : order).map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <div className="question-actions">
        <button
          className="button button-small"
          disabled={passed || order.length !== lesson.steps.length}
          onClick={() => {
            if (order.every((step, i) => step === lesson.steps[i])) {
              onPass();
              setFeedback("The sequence is ready.");
            } else
              setFeedback(
                "The order needs a small change. Undo your steps or clear them and try again.",
              );
          }}
        >
          Check sequence
        </button>
        <button
          className="text-button"
          disabled={passed || !order.length}
          onClick={() => {
            setOrder(order.slice(0, -1));
            setFeedback("");
          }}
        >
          Undo last step
        </button>
        <button
          className="text-button"
          disabled={passed || !order.length}
          onClick={() => {
            setOrder([]);
            setFeedback("");
          }}
        >
          Clear sequence
        </button>
        <span role="status" className="feedback-line">
          {passed ? "✓ Sequence completed" : feedback}
        </span>
      </div>
      {passed && feedback === "The sequence is ready." && (
        <SuccessCelebration
          title="Sequence complete!"
          message="You put the steps in the right order."
          heading="h4"
          announce={false}
        />
      )}
    </section>
  );
}
