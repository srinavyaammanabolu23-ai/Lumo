"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "@/modules/account/AppLink";
import { programmingCourses, courseHref } from "@/modules/curriculum/courses";
import { createLearningSummaryStore } from "./learning-summary";
export function useLearningSummary() {
  const [store] = useState(createLearningSummaryStore);
  const summary = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  useEffect(() => store.refresh(), [store]);
  return summary;
}
export function ContinueLearning() {
  const summary = useLearningSummary();
  const last = summary.last;
  return (
    <section className="ref-card ref-continue">
      <h2>Continue Learning</h2>
      {summary.status === "loading" ? (
        <p role="status">Reading your saved learning position…</p>
      ) : last ? (
        <>
          <p className="eyebrow">
            {last.subject} · Topic {last.chapter} of {last.total}
          </p>
          <h3>{last.title}</h3>
          <p>
            <strong>{last.finished ? "Last reached" : "Paused at"}:</strong>{" "}
            {last.stage}
          </p>
          <div className="ref-progress-line">
            <progress
              aria-label="Topic path progress"
              max={100}
              value={last.percent}
            />
            <span>{last.percent}%</span>
          </div>
          <p className="ref-caption">
            Topic path progress includes completed or skipped coding steps.
            Coding-review badges require reviewed answers.
          </p>
          <Link className="button button-small" href={last.href}>
            {last.finished ? "Revisit topic" : "Continue"} →
          </Link>
        </>
      ) : (
        <>
          <p>
            {summary.status === "session"
              ? "Browser storage is unavailable. Choose a topic to begin this session."
              : "No saved learning position yet. Choose a subject and start your first topic."}
          </p>
          <Link className="button button-small" href="/preview/programming">
            Choose a subject →
          </Link>
        </>
      )}
      <p className="ref-caption">
        {summary.status === "session"
          ? "Session only — no saved position is available."
          : "Your saved position appears here. Account saving status is shown above."}
      </p>
    </section>
  );
}
export function LearningStats() {
  const summary = useLearningSummary();
  const values = [
    [summary.topics.filter((t) => t.started).length, "Topics started"],
    [summary.topics.filter((t) => t.finished).length, "Topic paths finished"],
    [
      summary.topics.reduce((n, t) => n + t.games + t.directGames, 0),
      "Guided + direct games",
    ],
    [summary.topics.filter((t) => t.hasNotes).length, "Topics with my notes"],
  ];
  return (
    <div className="ref-stat-grid">
      {values.map(([value, title]) => (
        <div key={title} className="tone-violet">
          <strong>{summary.status === "loading" ? "…" : value}</strong>
          <span>{title}</span>
        </div>
      ))}
    </div>
  );
}
export function LearningProgress() {
  const summary = useLearningSummary();
  const [tab, setTab] = useState("Courses");
  const [filter, setFilter] = useState("all");
  const active = summary.topics.filter((t) => t.started || t.directGames);
  const filtered = active.filter(
    (t) =>
      filter === "all" || (filter === "finished" ? t.finished : !t.finished),
  );
  return (
    <>
      <h1>Progress & Analytics</h1>
      <LearningStats />
      <p className="ref-caption">
        Calculated from your saved learning activity. Topic completion records a
        finished learning path, not independently verified mastery.
      </p>
      <div className="ref-tabs">
        {["Courses", "Topics", "Games"].map((name) => (
          <button
            key={name}
            aria-current={name === tab ? "page" : undefined}
            onClick={() => setTab(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {tab === "Courses" ? (
        <section className="ref-card course-chart">
          <h2>Your course progress</h2>
          {programmingCourses.map((course) => {
            const topics = summary.topics.filter(
              (t) => t.course === course.slug,
            );
            const completed = topics.filter((t) => t.finished).length;
            return (
              <div
                className={`application-course-progress progress-${course.tone}`}
                key={course.slug}
              >
                <Link href={courseHref(course.slug)}>{course.title}</Link>
                <progress
                  aria-label={`${course.title} topic paths finished`}
                  max={course.lessons.length}
                  value={completed}
                />
                <span>
                  {completed}/{course.lessons.length} topics
                </span>
              </div>
            );
          })}
        </section>
      ) : (
        <section className="ref-card">
          <h2>
            {tab === "Topics"
              ? "Topics with saved activity"
              : "Guided and direct game progress"}
          </h2>
          <div className="collection-filter">
            <label htmlFor="progress-filter">Show topics</label>
            <select
              id="progress-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All activity</option>
              <option value="ongoing">In progress</option>
              <option value="finished">Finished paths</option>
            </select>
          </div>
          {!filtered.length && (
            <p>No matching activity yet. Start a topic or play a game.</p>
          )}
          {filtered.map((topic) => (
            <article
              className="application-progress-row"
              key={`${topic.course}-${topic.topic}`}
            >
              <Link href={topic.href}>
                <strong>
                  {topic.subject} · {topic.title}
                </strong>
              </Link>
              <p>
                {tab === "Games"
                  ? `${topic.games}/3 guided games · ${topic.directGames}/3 direct games`
                  : `${topic.stage} · ${topic.percent}% of path · ${topic.reviewed}/2 coding answers reviewed${topic.skipped ? ` · ${topic.skipped} skipped` : ""}`}
              </p>
            </article>
          ))}
        </section>
      )}
      {summary.recovered > 0 && (
        <p role="status">
          Some unreadable local records were excluded. Open the affected topic
          to recover its saved state.
        </p>
      )}
      {summary.status === "session" && (
        <p role="status">
          Storage is unavailable. These totals cannot include saved activity.
        </p>
      )}
      <div className="application-actions">
        <Link className="button" href="/preview/programming">
          Continue learning →
        </Link>
        <Link className="text-link" href="/preview/badges">
          View milestones →
        </Link>
      </div>
    </>
  );
}
