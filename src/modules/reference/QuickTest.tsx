"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/modules/account/AppLink";
import { PreviewFrame } from "./Preview";
import { quickTestResult } from "./revision-content";
import { questionsForSubject } from "@/modules/workspace/practice-content";
import { getCourse, programmingCourses } from "@/modules/curriculum/courses";
import {
  SuccessCelebration,
  SelectionMark,
} from "@/components/SuccessCelebration";
export function QuickTest() {
  const [minutes, setMinutes] = useState<5 | 10>(5);
  const [courseSlug, setCourseSlug] = useState("python");
  const [topic, setTopic] = useState("variables");
  const course = getCourse(courseSlug)!;
  const [stage, setStage] = useState<"setup" | "test" | "result">("setup");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [index, setIndex] = useState(0);
  const [seconds, setSeconds] = useState(300);
  const [expired, setExpired] = useState(false);
  const deadline = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const questions = questionsForSubject(courseSlug, topic, minutes);
  const question = questions[index]!;
  const result = quickTestResult(questions, answers);
  useEffect(() => {
    if (stage !== "test") return;
    const timer = setInterval(() => {
      const left = Math.max(
        0,
        Math.ceil((deadline.current - performance.now()) / 1000),
      );
      setSeconds(left);
      if (left === 0) {
        setExpired(true);
        setStage("result");
      }
    }, 250);
    return () => clearInterval(timer);
  }, [stage]);
  function finish() {
    setStage("result");
    requestAnimationFrame(() => heading.current?.focus());
  }
  function move(next: number) {
    setIndex(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  return (
    <PreviewFrame screen="recall" activeNavigation="Quick Test">
      <p className="eyebrow">
        A SMALL REFRESHER · {course.title} ·{" "}
        {topic === "all"
          ? "Mixed topics"
          : course.lessons.find((lesson) => lesson.slug === topic)!.title}
      </p>
      <h1 ref={heading} tabIndex={-1}>
        Quick Test Board
      </h1>
      <p>
        Recall the main ideas in a short MCQ session. Your answers stay in this
        session; this is practice, not an interview-readiness certification.
      </p>
      {stage === "setup" && (
        <div className="ref-card ref-test-setup">
          <h2>How much time do you have?</h2>
          <div className="application-selectors">
            <label>
              Quick test subject
              <select
                value={courseSlug}
                onChange={(e) => {
                  setCourseSlug(e.target.value);
                  setTopic("all");
                  setAnswers({});
                }}
              >
                {programmingCourses.map((course) => (
                  <option key={course.slug} value={course.slug}>
                    {course.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Quick test topic
              <select
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  setAnswers({});
                }}
              >
                <option value="all">Mix of course topics</option>
                {course.lessons.map((lesson) => (
                  <option key={lesson.slug} value={lesson.slug}>
                    {lesson.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <fieldset className="ref-choices">
            <legend>Choose your session</legend>
            {([5, 10] as const).map((value) => (
              <label
                key={value}
                className={minutes === value ? "selected" : ""}
              >
                <input
                  type="radio"
                  name="test-duration"
                  checked={minutes === value}
                  onChange={() => setMinutes(value)}
                />
                <span>
                  {value} minutes ·{" "}
                  {questionsForSubject(courseSlug, topic, value).length}{" "}
                  questions
                </span>
                {minutes === value && <SelectionMark />}
              </label>
            ))}
          </fieldset>
          <p>
            Review your selected subject and concepts. You can skip a question,
            revisit it or finish early. A single topic may have fewer questions
            than a mixed session. At the time limit, your answers remain
            available for review.
          </p>
          <button
            className="button"
            onClick={() => {
              setAnswers({});
              setIndex(0);
              setExpired(false);
              setSeconds(minutes * 60);
              deadline.current = performance.now() + minutes * 60000;
              setStage("test");
              requestAnimationFrame(() => heading.current?.focus());
            }}
          >
            Start Quick Test →
          </button>
          <Link className="text-link" href="/preview/revision">
            Read the key points first →
          </Link>
        </div>
      )}
      {stage === "test" && (
        <section className="ref-card">
          <div className="ref-heading-line">
            <span className="ref-badge">
              Question {index + 1} of {questions.length}
            </span>
            <span
              className="ref-badge"
              role="timer"
              aria-label="Time remaining"
            >
              {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
            </span>
          </div>
          <h2>{question.question}</h2>
          <fieldset className="ref-choices">
            <legend className="sr-only">Choose your answer</legend>
            {question.options.map((option, choice) => (
              <label
                key={`${question.id}-${choice}`}
                className={answers[question.id] === choice ? "selected" : ""}
              >
                <input
                  type="radio"
                  name={question.id}
                  checked={answers[question.id] === choice}
                  onChange={() =>
                    setAnswers((current) => ({
                      ...current,
                      [question.id]: choice,
                    }))
                  }
                />
                <span>{option}</span>
                {answers[question.id] === choice && <SelectionMark />}
              </label>
            ))}
          </fieldset>
          <div className="ref-two-actions">
            <button
              className="button button-secondary"
              disabled={index === 0}
              onClick={() => move(index - 1)}
            >
              Previous question
            </button>
            {index < questions.length - 1 ? (
              <button className="button" onClick={() => move(index + 1)}>
                Next question →
              </button>
            ) : (
              <button className="button" onClick={finish}>
                Finish & review →
              </button>
            )}
          </div>
          <p className="ref-caption">
            {Object.keys(answers).length} of {questions.length} answered · You
            can return to unanswered questions.
          </p>
          {index < questions.length - 1 && (
            <button className="text-button" onClick={finish}>
              Finish early & review
            </button>
          )}
        </section>
      )}
      {stage === "result" && (
        <section className="ref-card">
          <h2>
            {expired ? "Time is up — let’s review" : "Your quick test review"}
          </h2>
          {result.unanswered < result.total && (
            <SuccessCelebration
              title={
                result.correct === result.total
                  ? "All answers correct!"
                  : "Practice complete!"
              }
              message="Nice work making time to practice. Review the explanations to see what to revisit."
            />
          )}
          <p className="ref-test-score">
            <strong>
              {result.correct}/{result.total}
            </strong>{" "}
            correct · {result.unanswered} unanswered
          </p>
          <p>This result comes from your answers in this preview session.</p>
          <ol className="ref-test-review">
            {questions.map((item) => (
              <li key={item.id}>
                <h3>{item.question}</h3>
                <span
                  className={`badge-state ${answers[item.id] === item.correct ? "earned" : ""}`}
                >
                  {answers[item.id] === undefined
                    ? "Not answered"
                    : answers[item.id] === item.correct
                      ? "✓ Correct"
                      : "Revisit this idea"}
                </span>
                <p>
                  <strong>Your answer:</strong>{" "}
                  {answers[item.id] === undefined
                    ? "Not answered"
                    : item.options[answers[item.id]!]}
                </p>
                <p>
                  <strong>Correct answer:</strong> {item.options[item.correct]}
                </p>
                <p>{item.explanation}</p>
              </li>
            ))}
          </ol>
          <div className="ref-two-actions">
            <button
              className="button"
              onClick={() => {
                setStage("setup");
                requestAnimationFrame(() => heading.current?.focus());
              }}
            >
              Choose another session
            </button>
            <Link className="button button-secondary" href="/preview/revision">
              Review the key points →
            </Link>
          </div>
        </section>
      )}
    </PreviewFrame>
  );
}
