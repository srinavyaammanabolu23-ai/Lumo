"use client";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "@/modules/account/AppLink";
import { usePathname } from "next/navigation";
import { lessonHref, lessonSteps, type Lesson } from "./content";
import { availableStage, createLessonStore } from "./progress";
import { conceptExamples } from "./concept-examples";
import type { ConceptExampleContent } from "./concept-examples";
import { ConceptExample } from "@/components/ConceptExample";
import { SuccessCelebration } from "@/components/SuccessCelebration";
import { ChoiceQuestion, MatchGame, OrderGame } from "./TopicGames";
import { TopicBadges } from "@/components/TopicBadges";
import { rememberTopic } from "@/modules/workspace/learning-summary";

function PersonalNotes({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const accountMode = usePathname().startsWith("/app/");
  return (
    <section className="personal-notes">
      <label htmlFor="personal-notes">
        <strong>My notes</strong>
        <span>
          Optional — write the idea in your own words or save a question for
          later.
        </span>
      </label>
      <textarea
        id="personal-notes"
        maxLength={4000}
        rows={6}
        value={value}
        placeholder="What clicked? What would you like to remember?"
        onChange={(event) => onChange(event.target.value)}
      />
      <p className="fine-print">
        {value.length}/4000 characters ·{" "}
        {accountMode
          ? "Check account saving status above."
          : "Notes stay in this browser when storage is available."}
      </p>
    </section>
  );
}
export function GuidedLesson({
  lesson,
  next,
  preview = false,
  course = { slug: "python", title: "Python" },
  example = conceptExamples[lesson.slug]!,
}: {
  lesson: Lesson;
  next: { slug: string; title: string } | null;
  preview?: boolean;
  course?: { slug: string; title: string };
  example?: ConceptExampleContent;
}) {
  const accountMode = usePathname().startsWith("/app/");
  const [store] = useState(() =>
    createLessonStore(
      preview ? `preview-${lesson.slug}` : lesson.slug,
      course.slug,
    ),
  );
  const { record, status, recovered } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  const [revealed, setRevealed] = useState<boolean[]>([false, false]);
  const [generation, setGeneration] = useState(0);
  const focusRequested = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    store.hydrate();
    if (preview) rememberTopic(course.slug, lesson.slug);
  }, [store, preview, course.slug, lesson.slug]);
  useLayoutEffect(() => {
    if (focusRequested.current) {
      focusRequested.current = false;
      panel.current?.focus();
      panel.current?.scrollIntoView({ block: "start" });
    }
  }, [record.stage, generation]);
  function go(stage: number) {
    focusRequested.current = true;
    store.update((current) => ({ ...current, stage }));
  }
  function passGame(index: number) {
    store.update((current) => ({
      ...current,
      games: current.games.map((value, i) => i === index || value),
    }));
  }
  const maxStage = availableStage(record);
  const steps = (
    <ol className="guided-steps">
      {lessonSteps.map((step, i) => (
        <li key={step}>
          <button
            disabled={status === "loading" || i > maxStage}
            aria-current={i === record.stage ? "step" : undefined}
            onClick={() => go(i)}
          >
            <span className="step-index">{i + 1}</span>
            <span>
              {step}
              {i === 2 && <small>Optional</small>}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
  const saveNotes = (notes: string) =>
    store.update((current) => ({ ...current, notes }));
  return (
    <main id="main-content" className="page-width guided-page">
      <Link
        className="back-link"
        href={
          preview
            ? `/preview/programming/${course.slug}`
            : "/explore/programming-languages/python"
        }
      >
        ← All {course.title} topics
      </Link>
      <div className="guided-title">
        <div>
          <p className="eyebrow">
            {course.title.toUpperCase()} / {lesson.group.toUpperCase()}
          </p>
          <h1>{lesson.title}</h1>
          <p className="lead-small">{lesson.description}</p>
        </div>
        <span className="pill lavender">
          3 games · 2 MCQs · 2 coding questions
        </span>
      </div>
      <div className="guided-layout">
        <aside className="guided-sidebar" aria-label="Lesson steps">
          <div className="journey-desktop">
            <p className="eyebrow">YOUR LESSON PATH</p>
            {steps}
          </div>
          <details className="journey-mobile" key={record.stage}>
            <summary>
              Step {record.stage + 1}: {lessonSteps[record.stage]}
            </summary>
            {steps}
          </details>
          <p className="fine-print">
            Learn first, then practice. You can revisit completed steps.
          </p>
        </aside>
        <div
          className="guided-content"
          ref={panel}
          tabIndex={-1}
          aria-label={lessonSteps[record.stage]}
        >
          <p className="eyebrow">STEP {record.stage + 1} OF 6</p>
          <h2>{lessonSteps[record.stage]}</h2>
          {status === "loading" ? (
            <p role="status">Opening your lesson…</p>
          ) : (
            <>
              {record.stage === 0 && (
                <>
                  <ConceptExample example={example} />
                  <p className="concept-explanation">{lesson.explanation}</p>
                  <h3>A worked example</h3>
                  <pre className="lesson-code">
                    <code>{lesson.code}</code>
                  </pre>
                  <div className="example-output">
                    <span className="eyebrow">RESULT</span>
                    <pre>{lesson.output}</pre>
                  </div>
                  <div className="concept-cards">
                    {lesson.terms.map(([term, meaning]) => (
                      <div key={term}>
                        <strong>{term}</strong>
                        <p>{meaning}</p>
                      </div>
                    ))}
                  </div>
                  <button
                    className="button"
                    onClick={() => {
                      store.update((current) => ({
                        ...current,
                        overview: true,
                      }));
                      go(1);
                    }}
                  >
                    Continue to games →
                  </button>
                </>
              )}
              {record.stage === 1 && (
                <>
                  <p>
                    Three short games to put the explanation into practice.
                    Complete each one to unlock the next stage. There’s no timer
                    or limit on retries.
                  </p>
                  <details className="lesson-reference">
                    <summary>Revisit the explanation</summary>
                    <ConceptExample example={example} showReflection={false} />
                    <p>{lesson.explanation}</p>
                    <pre className="lesson-code">
                      <code>{lesson.code}</code>
                    </pre>
                  </details>
                  <MatchGame
                    key={`match-${generation}`}
                    lesson={lesson}
                    passed={record.games[0]!}
                    onPass={() => passGame(0)}
                  />
                  <OrderGame
                    key={`order-${generation}`}
                    lesson={lesson}
                    passed={record.games[1]!}
                    onPass={() => passGame(1)}
                  />
                  <div className="prediction-game">
                    <p className="eyebrow">GAME 3 OF 3 / PREDICT THE RESULT</p>
                    <ChoiceQuestion
                      key={`prediction-${generation}`}
                      question={lesson.prediction}
                      label="What happens next?"
                      passed={record.games[2]!}
                      onPass={() => passGame(2)}
                    />
                  </div>
                  <button
                    className="button"
                    disabled={!record.games.every(Boolean)}
                    onClick={() => go(2)}
                  >
                    Continue to quick notes →
                  </button>
                </>
              )}
              {record.stage === 2 && (
                <>
                  <p>
                    Keep these key ideas nearby. Personal notes are optional;
                    you can continue whenever you’re ready.
                  </p>
                  <ul className="reference-list">
                    {lesson.terms.map(([term, meaning]) => (
                      <li key={term}>
                        <strong>{term}:</strong> {meaning}
                      </li>
                    ))}
                  </ul>
                  <p>{lesson.explanation}</p>
                  <PersonalNotes value={record.notes} onChange={saveNotes} />
                  <button className="button" onClick={() => go(3)}>
                    Continue to MCQs →
                  </button>
                </>
              )}
              {record.stage === 3 && (
                <>
                  <p>
                    Two quick checks. A wrong answer gives you another chance to
                    think it through.
                  </p>
                  {lesson.quiz.map((question, i) => (
                    <ChoiceQuestion
                      key={`${i}-${generation}`}
                      question={question}
                      label={`Question ${i + 1} of 2`}
                      passed={record.quiz[i]!}
                      onPass={() =>
                        store.update((current) => ({
                          ...current,
                          quiz: current.quiz.map(
                            (value, j) => j === i || value,
                          ),
                        }))
                      }
                    />
                  ))}
                  <button
                    className="button"
                    disabled={!record.quiz.every(Boolean)}
                    onClick={() => go(4)}
                  >
                    Continue to coding questions →
                  </button>
                </>
              )}
              {record.stage === 4 && (
                <>
                  <p>
                    Apply the topic in two small coding questions. Write your
                    answer, compare with a worked solution, then mark your
                    review. You can also skip a question.
                  </p>
                  <p className="coding-disclosure">
                    Your code is saved as text. It is not executed or
                    automatically graded here.
                  </p>
                  {lesson.coding.map((question, i) => (
                    <section className="question-card coding-card" key={i}>
                      <h3>Coding question {i + 1} of 2</h3>
                      <p>{question.prompt}</p>
                      <label htmlFor={`code-${i}`}>
                        Your {course.title} answer
                      </label>
                      <textarea
                        id={`code-${i}`}
                        spellCheck={false}
                        maxLength={3000}
                        rows={7}
                        value={record.drafts[i]}
                        placeholder={question.starter}
                        onChange={(event) => {
                          const draft = event.target.value;
                          store.update((current) => ({
                            ...current,
                            drafts: current.drafts.map((value, j) =>
                              j === i ? draft : value,
                            ),
                            coding: current.coding.map((value, j) =>
                              j === i ? "pending" : value,
                            ),
                          }));
                        }}
                      />
                      <div className="question-actions">
                        <button
                          className="button button-small button-secondary"
                          onClick={() =>
                            setRevealed(
                              revealed.map((value, j) =>
                                j === i ? !value : value,
                              ),
                            )
                          }
                        >
                          {revealed[i] ? "Hide" : "View"} worked solution{" "}
                          {i + 1}
                        </button>
                        <button
                          className="text-button"
                          onClick={() =>
                            store.update((current) => ({
                              ...current,
                              coding: current.coding.map((value, j) =>
                                j === i ? "skipped" : value,
                              ),
                            }))
                          }
                        >
                          Skip question {i + 1}
                        </button>
                      </div>
                      {revealed[i] && (
                        <div className="worked-solution">
                          <pre className="lesson-code">
                            <code>{question.solution}</code>
                          </pre>
                          <ul>
                            {question.checks.map((check) => (
                              <li key={check}>{check}</li>
                            ))}
                          </ul>
                          <p>
                            Other correct solutions are possible. Compare the
                            behavior and explain why your approach works.
                          </p>
                          <button
                            className="button button-small"
                            disabled={
                              !record.drafts[i]?.trim() ||
                              record.coding[i] === "reviewed"
                            }
                            onClick={() =>
                              store.update((current) => ({
                                ...current,
                                coding: current.coding.map((value, j) =>
                                  j === i ? "reviewed" : value,
                                ),
                              }))
                            }
                          >
                            Mark question {i + 1} reviewed
                          </button>
                        </div>
                      )}
                      <p role="status" className="feedback-line">
                        {record.coding[i] === "reviewed"
                          ? "✓ Self-review recorded; code correctness is not verified."
                          : record.coding[i] === "skipped"
                            ? "Question skipped. You can revisit it."
                            : "Write an answer and review it, or skip this question."}
                      </p>
                    </section>
                  ))}
                  <button
                    className="button"
                    disabled={record.coding.some(
                      (value) => value === "pending",
                    )}
                    onClick={() => go(5)}
                  >
                    Continue to summary →
                  </button>
                </>
              )}
              {record.stage === 5 && (
                <>
                  <span className="summary-icon sage" aria-hidden="true">
                    ✓
                  </span>
                  <h3>You’ve reached the end of this lesson.</h3>
                  <SuccessCelebration
                    title="Topic explored!"
                    message="Take a moment to enjoy your progress, then keep the ideas in your own words."
                    heading="h4"
                    announce={false}
                  />
                  <p>{lesson.explanation}</p>
                  <div className="ref-soft-note">
                    <h4>Remember the example</h4>
                    <p>{example.takeaway}</p>
                    <p>{example.ownWords}</p>
                  </div>
                  <ul className="summary-checks">
                    <li>3 of 3 games completed</li>
                    <li>
                      2 of 2 MCQs answered correctly, with retries available
                    </li>
                    {record.coding.map((result, i) => (
                      <li key={i}>
                        Coding question {i + 1}:{" "}
                        {result === "reviewed" ? "self-reviewed" : "skipped"}
                      </li>
                    ))}
                  </ul>
                  <TopicBadges progress={record} />
                  <p className="fine-print">
                    This records participation and practice, not verified
                    mastery.
                  </p>
                  <PersonalNotes value={record.notes} onChange={saveNotes} />
                  <div className="question-actions">
                    {next && (
                      <Link
                        className="button"
                        href={
                          preview
                            ? `/preview/learn/${course.slug}/${next.slug}`
                            : lessonHref(next.slug)
                        }
                      >
                        Next topic: {next.title} →
                      </Link>
                    )}
                    <Link
                      className="button button-secondary"
                      href={
                        preview
                          ? `/preview/programming/${course.slug}`
                          : "/explore/programming-languages/python"
                      }
                    >
                      Back to {course.title} topics
                    </Link>
                  </div>
                </>
              )}
            </>
          )}
          {record.stage > 0 && (
            <button
              className="text-button lesson-back"
              onClick={() => go(record.stage - 1)}
            >
              ← Previous step
            </button>
          )}
        </div>
      </div>
      <div className="storage-bar">
        <div>
          <strong role="status">
            {status === "saved"
              ? accountMode
                ? "Changes queued · Check account saving status above"
                : "Saved in this browser"
              : status === "session"
                ? "Session only — changes won’t survive a reload"
                : "Opening your progress…"}
          </strong>
          <p>
            {recovered
              ? "An unreadable lesson record was replaced with a fresh start."
              : accountMode
                ? "Your progress, coding drafts and personal notes belong to your private account. Keep this tab open until changes are saved."
                : "Progress, coding drafts and personal notes are local to this browser. No account needed."}
          </p>
        </div>
        <button
          className="text-button"
          disabled={status === "loading"}
          onClick={() => dialog.current?.showModal()}
        >
          Reset this lesson
        </button>
      </div>
      <dialog ref={dialog} aria-labelledby="reset-lesson-title">
        <h2 id="reset-lesson-title">Reset this lesson?</h2>
        <p>
          This removes this topic’s progress, coding drafts and personal notes
          from this learning record.
        </p>
        <div className="question-actions">
          <button
            className="button"
            autoFocus
            onClick={() => dialog.current?.close()}
          >
            Keep learning
          </button>
          <button
            className="button button-secondary"
            onClick={() => {
              dialog.current?.close();
              focusRequested.current = true;
              store.reset();
              setRevealed([false, false]);
              setGeneration(generation + 1);
            }}
          >
            Reset lesson and notes
          </button>
        </div>
      </dialog>
    </main>
  );
}
