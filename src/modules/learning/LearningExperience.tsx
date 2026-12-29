"use client";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { PredictionEngine } from "../activities/PredictionEngine";
import {
  introModel,
  topicActivities,
  requiredActivities,
  topicTitle,
} from "./content";
import { LoopModel } from "./LoopModel";
import {
  attempt,
  completed,
  createGuestStore,
  evidenceLabel,
  furthestStage,
  move,
  review,
  support,
} from "./record";

const stageNames = [
  "Learn",
  "Next Item",
  "Complete Result",
  "Change Collection",
  "Recall 1",
  "Recall 2",
  "Optional practice",
  "Reflection",
];
export function LearningExperience() {
  const [store] = useState(createGuestStore);
  const [resetGeneration, setResetGeneration] = useState(0);
  const { record, status } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  const resetDialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const focusRequested = useRef(false);
  useEffect(() => {
    store.hydrate();
  }, [store]);
  useLayoutEffect(() => {
    if (focusRequested.current) {
      focusRequested.current = false;
      heading.current?.focus();
      heading.current?.scrollIntoView({ block: "start" });
    }
  }, [record, resetGeneration]);
  const stage = record.stage;
  const activity = topicActivities[stage - 1];
  const count =
    Number(record.learned) +
    requiredActivities.filter((a) => record.evidence[a.id]?.reviewed).length;
  function go(next: number) {
    focusRequested.current = true;
    store.update((r) => move(r, next));
  }
  const journeySteps = (
    <>
      <p className="eyebrow">YOUR SMALL STEPS</p>
      <ol>
        {stageNames.map((name, i) => (
          <li key={name}>
            <button
              disabled={status === "loading" || i > furthestStage(record)}
              aria-current={i === stage ? "step" : undefined}
              onClick={() => go(i)}
            >
              <span>
                {i === 0
                  ? record.learned
                    ? "✓"
                    : "01"
                  : i <= 5 &&
                      record.evidence[topicActivities[i - 1]!.id]?.reviewed
                    ? "✓"
                    : String(i + 1).padStart(2, "0")}
              </span>
              {name}
              {i === 6 && <small>Optional</small>}
            </button>
          </li>
        ))}
      </ol>
    </>
  );
  return (
    <main id="main-content" className="learning-page">
      <div className="topic-intro">
        <Link
          className="back-link"
          href="/explore/programming-languages/python"
        >
          ← Python / First ideas
        </Link>
        <div className="topic-title-row">
          <div>
            <p className="eyebrow">A LITTLE PYTHON. A BIG IDEA.</p>
            <h1>{topicTitle}</h1>
          </div>
          <span className="pill sage">Guest sample</span>
        </div>
        <p className="muted">
          Learn the idea. Play with it. See what stays with you.
        </p>
      </div>
      <div className="learning-layout">
        <aside className="journey-sidebar" aria-label="Topic journey">
          <div className="journey-desktop">{journeySteps}</div>
          <details className="journey-mobile" key={stage}>
            <summary>Your small steps · {stageNames[stage]}</summary>
            {journeySteps}
          </details>
          <div className="completion-meter">
            <label htmlFor="topic-progress">
              {Math.round((count / 6) * 100)}% of sample reviewed
            </label>
            <progress id="topic-progress" max={6} value={count} />
            <p>Completion records participation, not verified mastery.</p>
          </div>
        </aside>
        <div
          className="learning-content"
          ref={heading}
          tabIndex={-1}
          aria-label={stageNames[stage]}
        >
          {status === "loading" ? (
            <p role="status">Opening your sample…</p>
          ) : stage === 0 ? (
            <article>
              <p className="eyebrow">LEARN / MAKE THE IDEA VISIBLE</p>
              <h2>
                One collection.
                <br />
                One action, repeated.
              </h2>
              <p className="lead-small">
                Imagine packing a small order. Take the first item, pack it,
                then move to the next. That’s the idea behind a{" "}
                <strong>for-each loop</strong>.
              </p>
              <LoopModel key={resetGeneration} {...introModel} />
              <div className="concept-note">
                <span aria-hidden="true">↳</span>
                <p>
                  <strong>The action stays the same. The item changes.</strong>
                  <br />
                  We follow the collection in order, giving every position its
                  own turn.
                </p>
              </div>
              <details className="syntax-note">
                <summary>See the Python connection</summary>
                <p>
                  Python gives this idea a short form. You don’t need to write
                  or run code here.
                </p>
                <pre>
                  <code>
                    {'for item in ["book", "mug", "plant"]:\n    pack(item)'}
                  </code>
                </pre>
                <p>
                  <code>item</code> refers to the current item.{" "}
                  <code>pack(item)</code> represents our imaginary packing
                  action.
                </p>
              </details>
              <button
                className="button"
                onClick={() => {
                  store.update((r) => ({ ...r, learned: true }));
                  go(1);
                }}
              >
                Try Next Item <span aria-hidden="true">→</span>
              </button>
              <p className="fine-print">
                Start with this two-minute idea. Stay for the full sample at
                your own pace.
              </p>
            </article>
          ) : stage === 7 ? (
            <article className="summary-panel">
              <span className="summary-icon sage" aria-hidden="true">
                ✓
              </span>
              <p className="eyebrow">A SMALL STEP, TAKEN</p>
              <h2>You made the idea visible.</h2>
              <p className="lead-small">
                A collection gives each item a turn. The same action repeats, in
                order — even when values repeat. No items means no actions.
              </p>
              <p className="pill sage">
                {completed(record) ? "Sample completed" : "Sample in progress"}
              </p>
              <h3>What your responses show</h3>
              <ul className="evidence-list">
                {requiredActivities.map((a) => (
                  <li key={a.id}>
                    <span>{a.title}</span>
                    <strong>
                      {evidenceLabel(a.id, record.evidence[a.id])}
                    </strong>
                  </li>
                ))}
              </ul>
              <p className="muted">
                These are observations from this sample, not a mastery score.
                Correct answers after help or retries are kept separate from
                independent first responses. Revisit the idea on another day to
                see what stays with you.
              </p>
              <p className="fine-print">
                Optional playlist activity:{" "}
                {record.evidence["practice-removal"]?.reviewed
                  ? "reviewed"
                  : "skipped — your sample is still complete"}
                .
              </p>
              <div className="button-row">
                <button className="button" onClick={() => go(0)}>
                  Revisit the concept
                </button>
                <Link className="button button-secondary" href="/explore">
                  Explore learning areas
                </Link>
              </div>
            </article>
          ) : activity ? (
            <>
              <PredictionEngine
                key={activity.id}
                activity={activity}
                previousHints={record.evidence[activity.id]?.hints ?? 0}
                onHint={(n) => store.update((r) => support(r, activity.id, n))}
                onAttempt={(response) =>
                  store.update((r) => attempt(r, activity.id, response))
                }
                onExplanation={() =>
                  store.update((r) => support(r, activity.id))
                }
                onReviewed={() => store.update((r) => review(r, activity.id))}
                onContinue={() => go(stage + 1)}
                renderModel={(revealed, onInspected, round) => (
                  <LoopModel
                    key={`${activity.id}-${round}`}
                    tokens={activity.tokens}
                    collection={activity.collection}
                    results={activity.results}
                    action={activity.action}
                    processed={activity.processed}
                    interactive={revealed}
                    concealCurrent={!revealed && activity.kind === "next"}
                    onInspected={onInspected}
                  />
                )}
              />
              {stage === 6 && (
                <button
                  className="text-button skip-practice"
                  onClick={() => go(7)}
                >
                  Skip optional practice and finish →
                </button>
              )}
            </>
          ) : null}
        </div>
      </div>
      <div className="storage-bar">
        <div role="status">
          <strong>
            {status === "saved"
              ? "Saved in this browser"
              : status === "unavailable"
                ? "Progress isn’t being saved"
                : status === "recovered"
                  ? "Your previous progress couldn’t be restored"
                  : "Your progress stays in this browser"}
          </strong>
          <p>
            {status === "unavailable"
              ? "Browser storage is unavailable. You can keep learning in this session, but a reload may lose progress."
              : status === "recovered"
                ? "We opened a fresh sample. Your next interaction saves a new record."
                : "No account or cloud sync. Browser data can be cleared; this is not permanent storage."}
          </p>
        </div>
        <button
          className="text-button"
          onClick={() => resetDialog.current?.showModal()}
        >
          Reset sample
        </button>
      </div>
      <dialog ref={resetDialog} aria-labelledby="reset-title">
        <h2 id="reset-title">Start fresh?</h2>
        <p>
          This removes this sample’s progress from this browser. It does not
          clear other browser data.
        </p>
        <form method="dialog" className="button-row">
          <button className="button button-secondary">Keep learning</button>
          <button
            className="button"
            onClick={(event) => {
              event.preventDefault();
              resetDialog.current?.close();
              focusRequested.current = true;
              store.reset();
              setResetGeneration((value) => value + 1);
            }}
          >
            Reset progress
          </button>
        </form>
      </dialog>
    </main>
  );
}
