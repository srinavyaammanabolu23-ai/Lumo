"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "@/modules/account/AppLink";
import { usePathname } from "next/navigation";
import { type Lesson } from "@/modules/curriculum/content";
import {
  programmingCourses,
  getCourse,
  guidedHref,
} from "@/modules/curriculum/courses";
import type { Course } from "@/modules/curriculum/course-types";
import {
  ChoiceQuestion,
  MatchGame,
  OrderGame,
} from "@/modules/curriculum/TopicGames";
import { ConceptExample } from "@/components/ConceptExample";
import { PreviewFrame } from "@/modules/reference/Preview";
import { Icon } from "@/modules/reference/Icons";
import { gameHref, gameModes, type GameMode } from "./content";
import { createGameStore } from "./progress";

function useGameProgress(topic: string, course: string) {
  const [store] = useState(() => createGameStore(topic, course));
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  useEffect(() => {
    store.hydrate();
  }, [store]);
  return { store, ...snapshot };
}
function SaveStatus({
  status,
  recovered,
}: {
  status: "loading" | "saved" | "session";
  recovered: boolean;
}) {
  const accountMode = usePathname().startsWith("/app/");
  return (
    <div className="ref-caption game-save-status">
      <p>
        {status === "loading"
          ? "Opening your game progress…"
          : status === "saved"
            ? accountMode
              ? "Changes queued · Check account saving status above."
              : "Game progress saved in this browser."
            : "Session only — game progress will not survive a reload."}
      </p>
      {recovered && (
        <p role="status">
          An unreadable game record was replaced with a fresh start.
        </p>
      )}
    </div>
  );
}
function TopicGameCards({
  lesson,
  course,
}: {
  lesson: Lesson;
  course: Course;
}) {
  const { record, status, recovered } = useGameProgress(
    lesson.slug,
    course.slug,
  );
  return (
    <>
      <div className="game-library-grid">
        {gameModes.map((mode) => (
          <article
            key={mode.id}
            className={`game-library-card game-color-${mode.tone}`}
          >
            <div className="game-card-art" aria-hidden="true">
              <Icon kind={mode.icon} tone={mode.tone} />
              <span>✦</span>
              <span>●</span>
            </div>
            <p className="eyebrow">
              {course.title} · {lesson.title}
            </p>
            <h2>{mode.title}</h2>
            <p>{mode.description}</p>
            <span className="badge-state">
              {status === "loading"
                ? "Opening progress…"
                : record.completed[mode.index]
                  ? "✓ Completed · replay welcome"
                  : "Ready to play"}
            </span>
            <Link
              className="button"
              href={gameHref(lesson.slug, mode.id, course.slug)}
            >
              {mode.action} →
            </Link>
          </article>
        ))}
      </div>
      <SaveStatus status={status} recovered={recovered} />
      <Link className="text-link" href={guidedHref(course.slug, lesson.slug)}>
        Learn this concept →
      </Link>
    </>
  );
}
export function GamesLibrary() {
  const [courseSlug, setCourseSlug] = useState("python");
  const [topic, setTopic] = useState("variables");
  const course = getCourse(courseSlug)!;
  const lesson = course.lessons.find((item) => item.slug === topic)!;
  return (
    <PreviewFrame screen="game" activeNavigation="Games">
      <section className="game-library-hero">
        <div>
          <p className="eyebrow">LEARN THROUGH PLAY</p>
          <h1>Games, your way</h1>
          <p>
            Already know a topic? Jump straight into a game and refresh what you
            remember. No lesson steps to unlock.
          </p>
          <span className="pill lavender">
            8 subjects · 3 game types · unlimited retries
          </span>
        </div>
        <Icon kind="play" tone="violet" />
      </section>
      <div className="application-selectors">
        <div>
          <label htmlFor="games-course">
            <strong>Choose a subject</strong>
          </label>
          <select
            id="games-course"
            className="badge-topic-select"
            value={courseSlug}
            onChange={(event) => {
              const selected = getCourse(event.target.value)!;
              setCourseSlug(selected.slug);
              setTopic(selected.lessons[0]!.slug);
            }}
          >
            {programmingCourses.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="games-topic">
            <strong>Choose a topic</strong>
          </label>
          <select
            id="games-topic"
            className="badge-topic-select"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          >
            {course.lessons.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p>
        Choose any game below. Need a refresher? Each game has an optional
        concept guide and a link back to learning.
      </p>
      <TopicGameCards
        key={`${courseSlug}-${topic}`}
        lesson={lesson}
        course={course}
      />
    </PreviewFrame>
  );
}
export function StandaloneGame({
  lesson,
  mode,
  course,
}: {
  lesson: Lesson;
  mode: GameMode;
  course: Course;
}) {
  const { store, record, status, recovered } = useGameProgress(
    lesson.slug,
    course.slug,
  );
  const [generation, setGeneration] = useState(0);
  const [replaying, setReplaying] = useState(false);
  const gamePanel = useRef<HTMLDivElement>(null);
  const passed = record.completed[mode.index]! && !replaying;
  function completeGame() {
    store.setPassed(mode.index, true);
    setReplaying(false);
  }
  const nextMode = gameModes[mode.index + 1];
  return (
    <PreviewFrame screen="game" activeNavigation="Games">
      <Link className="back-link" href="/preview/games">
        ← Games library
      </Link>
      <div className={`game-play-heading game-color-${mode.tone}`}>
        <Icon kind={mode.icon} tone={mode.tone} />
        <div>
          <p className="eyebrow">
            {course.title} · {lesson.title}
          </p>
          <h1>{mode.title}</h1>
          <p>Play directly, take your time and try as often as you like.</p>
        </div>
      </div>
      <details className="lesson-reference game-concept-guide">
        <summary>Need a refresher? Read the concept guide</summary>
        <ConceptExample
          example={course.examples[lesson.slug]!}
          showReflection={false}
        />
        <p>{lesson.explanation}</p>
      </details>
      <div
        className="standalone-game-panel"
        ref={gamePanel}
        tabIndex={-1}
        aria-label={`${mode.title} activity`}
      >
        {status === "loading" ? (
          <p role="status">Opening your game…</p>
        ) : (
          <>
            {mode.id === "match" && (
              <MatchGame
                key={generation}
                lesson={lesson}
                passed={passed}
                onPass={completeGame}
              />
            )}
            {mode.id === "sequence" && (
              <OrderGame
                key={generation}
                lesson={lesson}
                passed={passed}
                onPass={completeGame}
              />
            )}
            {mode.id === "predict" && (
              <ChoiceQuestion
                key={generation}
                question={lesson.prediction}
                label="What happens next?"
                passed={passed}
                onPass={completeGame}
              />
            )}
          </>
        )}
      </div>
      <div className="game-next-actions">
        {passed && (
          <button
            className="button button-secondary"
            onClick={() => {
              setReplaying(true);
              setGeneration((value) => value + 1);
              gamePanel.current?.focus();
            }}
          >
            Play again
          </button>
        )}
        <Link
          className="button"
          href={
            nextMode
              ? gameHref(lesson.slug, nextMode.id, course.slug)
              : "/preview/games"
          }
        >
          {nextMode ? "Try another game →" : "Choose another topic →"}
        </Link>
        <Link className="text-link" href={guidedHref(course.slug, lesson.slug)}>
          Back to learning: {lesson.title} →
        </Link>
      </div>
      <SaveStatus status={status} recovered={recovered} />
      <p className="ref-caption">
        This game keeps its own practice progress. Your lesson steps, notes and
        badges stay as you left them.
      </p>
    </PreviewFrame>
  );
}
