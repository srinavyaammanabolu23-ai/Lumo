"use client";
import { useState } from "react";
import { TokenChip, TokenRow } from "@/components/ui";
import type { Token } from "../activities/schema";

type Props = {
  tokens: Token[];
  collection: string[];
  results: string[];
  action: string;
  processed?: number;
  interactive?: boolean;
  concealCurrent?: boolean;
  onInspected?: () => void;
};
export function LoopModel({
  tokens,
  collection,
  results,
  action,
  processed = 0,
  interactive = true,
  concealCurrent = false,
  onInspected,
}: Props) {
  const [step, setStep] = useState(processed);
  const done = step === collection.length;
  const current = tokens.find((t) => t.id === collection[step]);
  function advance() {
    const next = Math.min(step + 1, collection.length);
    setStep(next);
    if (next === collection.length) onInspected?.();
  }
  return (
    <section className="loop-model" aria-label="Step through the process">
      <div className="model-label">
        <span>
          01 <strong>The collection</strong>
        </span>
        <span>
          {collection.length} {collection.length === 1 ? "item" : "items"}
        </span>
      </div>
      <ol className="collection-path">
        {collection.map((id, index) => (
          <li
            key={`${index}-${id}`}
            className={
              index === step && !concealCurrent
                ? "current-position"
                : index < step
                  ? "processed-position"
                  : ""
            }
          >
            <span className="position-caption">
              {index < step
                ? "✓ Done"
                : index === step && !concealCurrent
                  ? "↓ Current"
                  : `Item ${index + 1}`}
            </span>
            <TokenChip token={tokens.find((t) => t.id === id)!} />
          </li>
        ))}
      </ol>
      {!collection.length && (
        <p className="empty-state">
          The collection is empty. There is no first item.
        </p>
      )}
      <div className="action-lane">
        <div>
          <span className="model-kicker">02 / CURRENT ITEM</span>
          <strong>
            {concealCurrent
              ? "Your prediction?"
              : (current?.label ?? "No item left")}
          </strong>
        </div>
        <span className="flow-arrow" aria-hidden="true">
          →
        </span>
        <div className="action-box">
          <span className="model-kicker">03 / SAME ACTION</span>
          <strong>{action}</strong>
        </div>
      </div>
      <div className="result-area">
        <div className="model-label">
          <span>
            04 <strong>Result so far</strong>
          </span>
          <span>
            {step} of {collection.length} processed
          </span>
        </div>
        <TokenRow
          ids={results.slice(0, step)}
          tokens={tokens}
          empty="Nothing added yet"
        />
      </div>
      <div className="model-controls">
        <p role="status" aria-live="polite">
          {!interactive
            ? "Make your prediction, then step through the process."
            : done
              ? `All done. ${step} items, ${step} actions.`
              : `Next: ${action.toLowerCase()}${current ? ` — ${current.label}` : ""}.`}
        </p>
        {interactive && (
          <div className="button-row">
            {done ? (
              <>
                <button
                  className="button button-secondary button-small"
                  onClick={() => setStep(0)}
                >
                  Replay process
                </button>
                {collection.length === 0 && (
                  <button
                    className="button button-small"
                    onClick={() => onInspected?.()}
                  >
                    Inspect empty result
                  </button>
                )}
              </>
            ) : (
              <button className="button button-small" onClick={advance}>
                Process next item <span aria-hidden="true">→</span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
