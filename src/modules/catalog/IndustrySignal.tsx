"use client";
import { useId, useRef, useState } from "react";
import { courseSignals } from "./career-context";
export function IndustrySignal({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const signal = courseSignals[slug];
  if (!signal) return null;
  function close() {
    trigger.current?.focus();
    setOpen(false);
  }
  return (
    <div
      className="industry-signal"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement))
          setOpen(false);
      }}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          close();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="industry-signal-trigger"
        aria-label={`Industry context for ${title}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(true)}
      >
        <span aria-hidden="true">
          {signal.title.includes("growth") ? "↗" : "ⓘ"}
        </span>
      </button>
      <div
        id={id}
        className="industry-popover"
        hidden={!open}
        role="region"
        aria-label={`${title} industry context`}
      >
        <div className="industry-popover-heading">
          <strong>{signal.title}</strong>
          <button
            className="text-button"
            type="button"
            aria-label={`Close industry context for ${title}`}
            onClick={close}
          >
            ×
          </button>
        </div>
        <p>{signal.detail}</p>
        <p>
          Usage and ecosystem signals do not measure job vacancies. Source
          snapshot: 2025; reviewed 6 October 2026.
        </p>
        <a href={signal.source} target="_blank" rel="noreferrer">
          {signal.sourceTitle} ↗
        </a>
      </div>
    </div>
  );
}
