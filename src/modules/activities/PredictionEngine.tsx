"use client";
import { useState, type ReactNode } from "react";
import { TokenChip, TokenRow } from "@/components/ui";
import type { PredictionActivity } from "./schema";
import { evaluatePrediction } from "./evaluate";

type Props = {
  activity: PredictionActivity;
  previousHints: number;
  onHint: (count: number) => void;
  onAttempt: (response: string[]) => void;
  onExplanation: () => void;
  onReviewed: () => void;
  onContinue: () => void;
  renderModel: (
    revealed: boolean,
    onInspected: () => void,
    attempt: number,
  ) => ReactNode;
};
/** Interaction emits evidence; the topic coordinator owns the learning record. */
export function PredictionEngine({
  activity,
  previousHints,
  onHint,
  onAttempt,
  onExplanation,
  onReviewed,
  onContinue,
  renderModel,
}: Props) {
  const [response, setResponse] = useState<string[]>(() => [
    ...(activity.initialResponse ?? []),
  ]);
  const [insertion, setInsertion] = useState(
    activity.initialResponse?.length ?? 0,
  );
  const [chosen, setChosen] = useState(false);
  const [outcome, setOutcome] = useState<ReturnType<
    typeof evaluatePrediction
  > | null>(null);
  const [hints, setHints] = useState(previousHints);
  const [inspected, setInspected] = useState(false);
  const [round, setRound] = useState(0);
  function choose(id: string) {
    setChosen(true);
    if (activity.kind === "change") {
      setResponse(
        [
          ...response.slice(0, insertion),
          id,
          ...response.slice(insertion),
        ].slice(0, 8),
      );
      setInsertion(Math.min(insertion + 1, 8));
    } else
      setResponse(
        activity.kind === "next" ? [id] : [...response, id].slice(0, 8),
      );
  }
  function check() {
    const result = evaluatePrediction(activity, response);
    onAttempt(response);
    setOutcome(result);
    setRound(round + 1);
  }
  function inspect() {
    setInspected(true);
    onExplanation();
    onReviewed();
  }
  return (
    <article className={`activity activity-${activity.kind}`}>
      <div className="activity-heading">
        <p className="eyebrow">{activity.eyebrow}</p>
        <h2 tabIndex={-1}>{activity.title}</h2>
        <p className="lead-small">{activity.prompt}</p>
      </div>
      {activity.before && (
        <div className="change-comparison">
          <div>
            <span className="model-kicker">BEFORE</span>
            <TokenRow ids={activity.before} tokens={activity.tokens} />
          </div>
          <span aria-hidden="true">→</span>
          <div>
            <span className="model-kicker">CHANGED COLLECTION</span>
            <TokenRow ids={activity.collection} tokens={activity.tokens} />
          </div>
        </div>
      )}
      {renderModel(outcome !== null, inspect, round)}
      <section className="prediction-panel" aria-label="Your prediction">
        <div className="prediction-top">
          <h3>
            {activity.kind === "next"
              ? "Choose the next item"
              : activity.kind === "change"
                ? "Edit the original result"
                : "Build your predicted result"}
          </h3>
          <span className="quiet-label">No timer. Think it through.</span>
        </div>
        <p className="muted">{activity.context}</p>
        {activity.kind !== "next" && (
          <div className="answer-tray" aria-live="polite">
            <span className="model-kicker">YOUR PREDICTION</span>
            {activity.kind === "change" && !outcome ? (
              <>
                <p className="edit-instruction">
                  Start with the original result. Choose where to add a token,
                  or remove one. Make it match the changed collection.
                </p>
                <button
                  className="insertion-button"
                  aria-pressed={insertion === 0}
                  onClick={() => setInsertion(0)}
                >
                  Insert at beginning
                </button>
                <ol className="editable-result">
                  {response.map((id, index) => (
                    <li key={`${index}-${id}`}>
                      <span className="position-caption">
                        Position {index + 1}
                      </span>
                      <div className="editable-token">
                        <TokenChip
                          token={activity.tokens.find((t) => t.id === id)!}
                          small
                        />
                        <button
                          className="remove-token"
                          aria-label={`Remove ${activity.tokens.find((t) => t.id === id)!.label} at position ${index + 1}`}
                          onClick={() => {
                            setResponse(response.filter((_, i) => i !== index));
                            setInsertion(
                              Math.min(insertion, response.length - 1),
                            );
                            setChosen(true);
                          }}
                        >
                          ×
                        </button>
                      </div>
                      <button
                        className="insertion-button"
                        aria-label={`Insert after position ${index + 1}`}
                        aria-pressed={insertion === index + 1}
                        onClick={() => setInsertion(index + 1)}
                      >
                        ＋ Add here {insertion === index + 1 ? "✓" : ""}
                      </button>
                    </li>
                  ))}
                </ol>
                {!response.length && <p className="empty-state">No result</p>}
                <p className="fine-print">
                  New tokens go{" "}
                  {insertion === 0
                    ? "at the beginning"
                    : `after position ${insertion}`}
                  .
                </p>
              </>
            ) : (
              <TokenRow
                ids={response}
                tokens={activity.tokens}
                empty={chosen ? "No result" : "Add labels below, in order"}
              />
            )}
          </div>
        )}
        <div className="choice-row">
          {activity.choices.map((id) => (
            <button
              key={id}
              className={`choice ${activity.kind === "next" && response[0] === id ? "selected" : ""}`}
              aria-pressed={
                activity.kind === "next" ? response[0] === id : undefined
              }
              aria-label={
                activity.kind === "next"
                  ? `Choose ${activity.tokens.find((t) => t.id === id)!.label}`
                  : `Add ${activity.tokens.find((t) => t.id === id)!.label}`
              }
              disabled={
                outcome !== null ||
                (activity.kind !== "next" && response.length >= 8)
              }
              onClick={() => choose(id)}
            >
              <TokenChip
                token={activity.tokens.find((t) => t.id === id)!}
                small
              />
              {activity.kind === "next" && response[0] === id && (
                <span className="selected-label">✓ Selected</span>
              )}
              {activity.kind !== "next" && <span aria-hidden="true">＋</span>}
            </button>
          ))}
        </div>
        {!outcome && (
          <>
            <div className="button-row prediction-tools">
              {activity.kind !== "next" && (
                <>
                  {activity.kind === "result" ? (
                    <button
                      className="text-button"
                      disabled={!response.length}
                      onClick={() => {
                        setResponse(response.slice(0, -1));
                        setChosen(response.length > 1);
                      }}
                    >
                      Undo last
                    </button>
                  ) : (
                    <button
                      className="text-button"
                      onClick={() => {
                        setResponse([...(activity.initialResponse ?? [])]);
                        setInsertion(activity.initialResponse?.length ?? 0);
                        setChosen(false);
                      }}
                    >
                      Restore original result
                    </button>
                  )}
                  <button
                    className="text-button"
                    onClick={() => {
                      setResponse([]);
                      setInsertion(0);
                      setChosen(true);
                    }}
                  >
                    Predict no result
                  </button>
                </>
              )}
            </div>
            <div className="prediction-actions">
              <button className="button" disabled={!chosen} onClick={check}>
                Reveal & inspect <span aria-hidden="true">→</span>
              </button>
              <button
                className="text-button"
                disabled={hints >= 2}
                onClick={() => {
                  const count = hints + 1;
                  setHints(count);
                  onHint(count);
                }}
              >
                {hints === 0
                  ? "A little hint"
                  : hints === 1
                    ? "Another hint"
                    : "Both hints shown"}
              </button>
            </div>
          </>
        )}
        {hints > 0 && (
          <aside className="hint-box" aria-label="Hints">
            <strong>A nudge, not a rush</strong>
            {activity.hints.slice(0, hints).map((hint, i) => (
              <p key={hint}>
                {i + 1}. {hint}
              </p>
            ))}
          </aside>
        )}
        {outcome && (
          <div
            className={`feedback ${outcome.correct ? "feedback-success" : "feedback-retry"}`}
            role="status"
          >
            <strong>
              {outcome.correct
                ? "✓ That follows the process."
                : "Let’s trace it together."}
            </strong>
            <p>{outcome.feedback}</p>
            <p>
              {inspected
                ? "The full reasoning is below."
                : "Use “Process next item” above to see why, one step at a time."}
            </p>
          </div>
        )}
        {outcome && !inspected && (
          <button className="text-button" onClick={inspect}>
            Read the full explanation
          </button>
        )}
        {outcome && inspected && (
          <div className="explanation">
            <p className="eyebrow">Why this happens</p>
            <p>{activity.explanation}</p>
            <div className="button-row">
              <button className="button" onClick={onContinue}>
                Continue <span aria-hidden="true">→</span>
              </button>
              <button
                className="button button-secondary"
                onClick={() => {
                  setOutcome(null);
                  setResponse([...(activity.initialResponse ?? [])]);
                  setInsertion(activity.initialResponse?.length ?? 0);
                  setChosen(false);
                  setInspected(false);
                }}
              >
                Try again
              </button>
            </div>
            <p className="fine-print">
              Retries are always welcome. A response after a hint, explanation
              or earlier attempt is recorded as supported.
            </p>
          </div>
        )}
      </section>
    </article>
  );
}
