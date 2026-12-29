"use client";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "@/modules/account/AppLink";
import { createLessonStore } from "@/modules/curriculum/progress";
import { Icon } from "./Icons";
import { ConceptExample } from "@/components/ConceptExample";
import { conceptExamples } from "@/modules/curriculum/concept-examples";
import {
  SuccessCelebration,
  SelectionMark,
} from "@/components/SuccessCelebration";
import { TopicBadges } from "@/components/TopicBadges";
const games = [
  {
    title: "Bug Hunt - Loops",
    prompt: "Find the mistake in the code below.",
    code: "for i in range(5)\n    print(i)",
    options: [
      "Missing colon",
      "Wrong indentation",
      "range(5) should be range(4)",
      "print(i) is incorrect",
    ],
    answer: "Missing colon",
    explanation:
      "A for-loop header ends with a colon (:). The indented body then runs for every item.",
    fixed: "for i in range(5):\n    print(i)",
  },
  {
    title: "Next Item",
    prompt: "The loop has printed 0. Which number comes next?",
    code: "for i in range(3):\n    print(i)",
    options: ["0", "1", "2", "3"],
    answer: "1",
    explanation: "range(3) visits 0, then 1, then 2. Each item gets a turn.",
    fixed: "for i in range(3):\n    print(i)",
  },
  {
    title: "Build the Result",
    prompt: "Build the output in the order this loop produces it.",
    code: "for i in range(5):\n    print(i)",
    options: ["3", "1", "4", "0", "2"],
    answer: "0 1 2 3 4",
    explanation:
      "range(5) starts at 0 and stops before 5. The output is 0, 1, 2, 3 and 4 on separate lines.",
    fixed: "for i in range(5):\n    print(i)",
  },
];
const recalls = [
  {
    code: "for i in range(4):\n    print(i)",
    options: ["1 2 3", "0 1 2", "0 1 2 3", "Error"],
    answer: "0 1 2 3",
    explanation: "The start is 0 and the stop value 4 is excluded.",
  },
  {
    code: "for i in range(0):\n    print(i)",
    options: ["0", "No output", "1", "Error"],
    answer: "No output",
    explanation: "range(0) has no items. The loop body does not run.",
  },
];
type View =
  | "learn"
  | "visualize"
  | "play"
  | "notes"
  | "feedback"
  | "completion"
  | "recall";
export function LoopLesson({
  mode,
  initialView = "learn",
}: {
  mode: "guest" | "preview";
  initialView?: View;
}) {
  const [store] = useState(() => createLessonStore(`${mode}-loops-reference`));
  const { record, status } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  const [view, setView] = useState<View>(initialView);
  const [step, setStep] = useState(-1);
  const [answer, setAnswer] = useState("");
  const [sequence, setSequence] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<{
    correct: boolean;
    explanation: string;
    fixed: string;
  } | null>(null);
  const [hint, setHint] = useState(false);
  const [recallFeedback, setRecallFeedback] = useState("");
  const [gameIndex, setGameIndex] = useState(0);
  const [recallIndex, setRecallIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusRequested = useRef(false);
  const resetDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    store.hydrate();
  }, [store]);
  useLayoutEffect(() => {
    if (focusRequested.current) {
      focusRequested.current = false;
      heading.current?.focus();
      heading.current?.scrollIntoView({ block: "start" });
    }
  }, [view]);
  function change(next: View) {
    focusRequested.current = true;
    setView(next);
    setAnswer("");
    setSequence([]);
    setHint(false);
    setRecallFeedback("");
  }
  const game = games[gameIndex]!;
  const recall = recalls[recallIndex]!;
  const guest = mode === "guest";
  function startGames() {
    store.update((current) => ({ ...current, overview: true }));
    const unfinished = record.games.findIndex((done) => !done);
    setGameIndex(unfinished < 0 ? 0 : unfinished);
    change("play");
  }
  function checkGame() {
    const submitted = gameIndex === 2 ? sequence.join(" ") : answer;
    const correct = submitted === game.answer;
    if (correct)
      store.update((current) => ({
        ...current,
        overview: true,
        games: current.games.map((value, i) => i === gameIndex || value),
      }));
    setOutcome({ correct, explanation: game.explanation, fixed: game.fixed });
    change("feedback");
  }
  const choices = (options: string[], name: string) => (
    <fieldset className="ref-choices">
      <legend className="sr-only">{name}</legend>
      {options.map((option) => (
        <label key={option} className={answer === option ? "selected" : ""}>
          <input
            type="radio"
            name={name}
            checked={answer === option}
            onChange={() => {
              setAnswer(option);
              setRecallFeedback("");
            }}
          />
          <span>{option}</span>
          {answer === option && <SelectionMark />}
        </label>
      ))}
    </fieldset>
  );
  const Container = guest ? "main" : "section";
  return (
    <Container
      id={guest ? "main-content" : "loop-lesson"}
      className={`ref-lesson ${guest ? "ref-narrow" : ""}`}
    >
      <div className="ref-heading-line">
        <Link
          className="back-link"
          href={
            guest ? "/explore/programming-languages/python" : "/preview/course"
          }
        >
          ← Python
        </Link>
        {guest && (
          <span className="ref-badge">Guest Mode · 1 concept unlocked</span>
        )}
      </div>
      <div className="ref-topic-title">
        <Icon kind="file" tone="teal" />
        <div>
          <h1 ref={heading} tabIndex={-1}>
            Loops in Python
          </h1>
          <p>Topic 5 · for loops and range()</p>
        </div>
      </div>
      {!["feedback", "completion", "recall"].includes(view) && (
        <nav className="ref-tabs" aria-label="Loop lesson sections">
          {[
            ["learn", "Learn"],
            ["visualize", "Visualize"],
            ["play", "Play"],
            ["notes", "Notes"],
          ].map(([id, label]) => (
            <button
              key={id}
              aria-current={view === id ? "page" : undefined}
              onClick={() =>
                id === "play" ? startGames() : change(id as View)
              }
            >
              {label}
            </button>
          ))}
        </nav>
      )}
      {status === "loading" ? (
        <p role="status">Opening your lesson…</p>
      ) : (
        <>
          {view === "learn" && (
            <div className="ref-card">
              <h2>For Loop: one action, each item.</h2>
              <ConceptExample example={conceptExamples["for-loops"]!} />
              <p>
                A for loop repeats the same action for every item in a
                collection. The current item changes each turn, while the
                indented action stays the same.
              </p>
              <pre className="ref-code">
                <code>{"for i in range(5):\n    print(i)"}</code>
              </pre>
              <div className="ref-soft-note">
                <strong>Read it in three steps</strong>
                <ol>
                  <li>range(5) supplies the numbers 0, 1, 2, 3 and 4.</li>
                  <li>i refers to the current number.</li>
                  <li>
                    print(i) displays it, then the loop moves to the next
                    number.
                  </li>
                </ol>
              </div>
              <p>
                The stop value 5 is excluded. An empty collection causes no
                turns, and repeated values still get their own turns.
              </p>
              <button
                className="button ref-full-button"
                onClick={() => change("visualize")}
              >
                See the visualization →
              </button>
            </div>
          )}
          {view === "visualize" && (
            <div className="ref-card">
              <h2>For Loop Visualization</h2>
              <p>See how a for loop works step by step.</p>
              <pre className="ref-code">
                <code>{"for i in range(5):\n    print(i)"}</code>
              </pre>
              <div className="ref-action-right">
                <button
                  className="button button-small"
                  onClick={() => setStep(step >= 4 ? -1 : step + 1)}
                >
                  {step < 0 || step >= 4
                    ? "Run Visualization"
                    : "Next iteration"}
                </button>
              </div>
              <div
                className="range-visual"
                aria-label="Values supplied by range five"
              >
                <span>i →</span>
                {[0, 1, 2, 3, 4].map((n) => (
                  <span
                    className={
                      step === n ? "current" : step > n ? "visited" : ""
                    }
                    key={n}
                  >
                    {n}
                  </span>
                ))}
              </div>
              <div className="ref-soft-note" role="status">
                {step < 0
                  ? "The loop runs 5 times. In each iteration, i takes the next value from 0 to 4."
                  : `Iteration ${step + 1}: i is ${step}. The action prints ${step}.`}
              </div>
              <div className="ref-output">
                <strong>Output so far</strong>
                <pre>
                  {step < 0
                    ? "No output yet"
                    : Array.from({ length: step + 1 }, (_, i) => i).join("\n")}
                </pre>
              </div>
              <button className="button ref-full-button" onClick={startGames}>
                Play the 3 loop games →
              </button>
            </div>
          )}
          {view === "play" && (
            <div className="ref-card">
              <div className="ref-heading-line">
                <h2>
                  <Icon kind="file" tone="blue" small />
                  {game.title}
                </h2>
                <span className="ref-badge tone-pink">
                  Game {gameIndex + 1}/3
                </span>
              </div>
              <p>{game.prompt}</p>
              <pre className="ref-code">
                <code>{game.code}</code>
              </pre>
              {gameIndex === 2 ? (
                <>
                  <div className="ref-output">
                    <strong>Your output</strong>
                    <p>
                      {sequence.length
                        ? sequence.join(" → ")
                        : "Choose the numbers below, in order."}
                    </p>
                  </div>
                  <div className="range-choices">
                    {game.options.map((option) => (
                      <button
                        key={option}
                        disabled={sequence.includes(option)}
                        onClick={() => setSequence([...sequence, option])}
                      >
                        {option}
                      </button>
                    ))}
                    <button onClick={() => setSequence([])}>Clear</button>
                  </div>
                </>
              ) : (
                choices(game.options, "Game answer")
              )}
              <div className="ref-two-actions">
                <button
                  className="button"
                  disabled={gameIndex === 2 ? sequence.length !== 5 : !answer}
                  onClick={checkGame}
                >
                  Submit Answer
                </button>
                <button
                  className="button button-secondary"
                  onClick={() => setHint(!hint)}
                >
                  ♧ Hint
                </button>
              </div>
              {hint && (
                <p className="ref-soft-note">
                  {gameIndex === 0
                    ? "Look at the end of the loop header."
                    : gameIndex === 1
                      ? "range starts at 0 and visits numbers in increasing order."
                      : "Start at 0, then add one each turn. The stop value is excluded."}
                </p>
              )}
              <p className="ref-caption">
                No timer. Retry as often as you need.
              </p>
            </div>
          )}
          {view === "feedback" && outcome && (
            <div className="ref-card ref-feedback-page">
              {outcome.correct ? (
                <SuccessCelebration heading="h2" />
              ) : (
                <>
                  <Icon kind="book" tone="blue" />
                  <h2>Let’s trace it together.</h2>
                  <p>Read the explanation, then give it another try.</p>
                </>
              )}
              <div className="ref-soft-note">
                <h3>Explanation</h3>
                <p>{outcome.explanation}</p>
                <strong>Correct Code</strong>
                <pre className="ref-code">
                  <code>{outcome.fixed}</code>
                </pre>
              </div>
              <button
                className="button ref-full-button"
                onClick={() => {
                  if (!outcome.correct) change("play");
                  else if (gameIndex < 2) {
                    setGameIndex(gameIndex + 1);
                    change("play");
                  } else change("completion");
                }}
              >
                {outcome.correct ? "Next Question →" : "Try Again →"}
              </button>
              <button
                className="button button-secondary ref-full-button"
                onClick={() => change("learn")}
              >
                View Full Explanation
              </button>
            </div>
          )}
          {view === "completion" && (
            <div className="ref-card ref-feedback-page">
              <SuccessCelebration
                title="Topic Completed!"
                message="You have explored Loops in Python."
                heading="h2"
              />
              <div className="ref-stat-grid">
                <div>
                  <strong>{record.games.filter(Boolean).length}/3</strong>
                  <span>Games completed</span>
                </div>
                <div>
                  <strong>{record.quiz.filter(Boolean).length}/2</strong>
                  <span>Recall checks</span>
                </div>
                <div>
                  <strong>1</strong>
                  <span>Concept</span>
                </div>
              </div>
              <h3>What You Learned</h3>
              <ul className="ref-check-list">
                <li>For-loop syntax</li>
                <li>Loop with range()</li>
                <li>The stop value is excluded</li>
                <li>Every item gets a turn</li>
              </ul>
              <TopicBadges progress={record} includeCoding={false} />
              <button
                className="button ref-full-button"
                onClick={() => {
                  setRecallIndex(0);
                  change("recall");
                }}
              >
                Go to Quick Recall →
              </button>
              <button
                className="button button-secondary ref-full-button"
                onClick={() => change("notes")}
              >
                Write your notes
              </button>
              {guest && (
                <Link className="text-link" href="/register">
                  See the account preview →
                </Link>
              )}
              <p className="ref-caption">
                Completion records participation, not verified mastery.
              </p>
            </div>
          )}
          {view === "recall" && (
            <div className="ref-card">
              <h2 className="ref-centered">
                <Icon kind="bolt" tone="orange" small />
                Quick Recall!
              </h2>
              <p className="ref-centered">
                A fresh example of the same concept.
              </p>
              <h3>What will this code print?</h3>
              <pre className="ref-code">
                <code>{recall.code}</code>
              </pre>
              {choices(recall.options, "Recall answer")}
              <button
                className="button ref-full-button"
                disabled={!answer}
                onClick={() => {
                  if (answer === recall.answer) {
                    store.update((current) => ({
                      ...current,
                      overview: true,
                      games: guest ? current.games : [true, true, true],
                      quiz: current.quiz.map(
                        (value, i) => i === recallIndex || value,
                      ),
                    }));
                    setRecallFeedback(`Correct! ${recall.explanation}`);
                  } else
                    setRecallFeedback(
                      "Not quite. Remember: start at 0 and exclude the stop value.",
                    );
                }}
              >
                Submit
              </button>
              <p className="ref-caption ref-centered">{recallIndex + 1}/2</p>
              <div role="status">{recallFeedback}</div>
              {recallFeedback.startsWith("Correct!") && (
                <SuccessCelebration announce={false} />
              )}
              {recallFeedback.startsWith("Correct!") && (
                <button
                  className="button ref-full-button"
                  onClick={() => {
                    if (recallIndex === 0) {
                      setRecallIndex(1);
                      change("recall");
                    } else change("completion");
                  }}
                >
                  {recallIndex === 0 ? "Next Question →" : "Back to Summary →"}
                </button>
              )}
            </div>
          )}
          {view === "notes" && (
            <div className="ref-card">
              <h2>My Loops Notes</h2>
              <p>Write the idea in your own words. Notes are optional.</p>
              <div className="ref-soft-note">
                <strong>Key idea</strong>
                <p>
                  A loop gives each item a turn. range(5) supplies 0 through 4.
                </p>
              </div>
              <label htmlFor="loop-notes">Your notes</label>
              <textarea
                id="loop-notes"
                rows={8}
                maxLength={4000}
                value={record.notes}
                onChange={(event) => {
                  const notes = event.target.value;
                  store.update((current) => ({ ...current, notes }));
                }}
              />
              <p className="ref-caption">
                {record.notes.length}/4000 characters
              </p>
              <button
                className="button ref-full-button"
                onClick={() =>
                  change(record.games.every(Boolean) ? "completion" : "learn")
                }
              >
                {record.games.every(Boolean)
                  ? "View lesson summary →"
                  : "Back to the lesson →"}
              </button>
            </div>
          )}
        </>
      )}
      <div className="ref-local-status">
        <span role="status">
          {status === "saved"
            ? "Saved in this browser"
            : status === "session"
              ? "Session only — storage is unavailable"
              : "Loading…"}
        </span>
        <button
          className="text-button"
          onClick={() => resetDialog.current?.showModal()}
        >
          Reset lesson
        </button>
      </div>
      <dialog ref={resetDialog} aria-labelledby="reset-loop-title">
        <h2 id="reset-loop-title">Reset this loops lesson?</h2>
        <p>This clears its game progress and personal notes in this browser.</p>
        <button
          className="button"
          autoFocus
          onClick={() => resetDialog.current?.close()}
        >
          Keep learning
        </button>
        <button
          className="button button-secondary"
          onClick={() => {
            resetDialog.current?.close();
            store.reset();
            setStep(-1);
            setGameIndex(0);
            change("learn");
          }}
        >
          Reset progress and notes
        </button>
      </dialog>
    </Container>
  );
}
