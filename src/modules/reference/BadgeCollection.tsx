"use client";
import { useState } from "react";
import Link from "@/modules/account/AppLink";
import { PreviewFrame } from "./Preview";
import { Icon } from "./Icons";
import { useLearningSummary } from "@/modules/workspace/LearningPanels";
import { programmingCourses } from "@/modules/curriculum/courses";

const badgeDetails: Record<string, { icon: string; line: string }> = {
  overview: { icon: "book", line: "Read the concept and stepped into games." },
  games: { icon: "play", line: "Finished all three concept games." },
  recall: { icon: "bolt", line: "Answered both practice questions correctly." },
  coding: { icon: "notes", line: "Self-reviewed both coding answers." },
};
export function BadgeCollection() {
  const summary = useLearningSummary();
  const [subject, setSubject] = useState("all");
  const [limit, setLimit] = useState(24);
  const awards = summary.topics.flatMap((topic) =>
    topic.badges
      .filter((badge) => badge.earned)
      .map((badge) => ({ topic, badge })),
  );
  const shown = awards.filter(
    ({ topic }) => subject === "all" || topic.course === subject,
  );
  return (
    <PreviewFrame screen="progress" activeNavigation="Badges">
      <div className="collection-heading">
        <div>
          <p className="eyebrow">LITTLE WINS, ALL YOURS</p>
          <h1>Badges & milestones</h1>
        </div>
        <span className="collection-count">{awards.length} earned</span>
      </div>
      {summary.status === "loading" ? (
        <p role="status">Opening your badge collection…</p>
      ) : (
        <>
          {awards.length > 0 && (
            <div className="collection-filter">
              <label htmlFor="badge-subject">Your collection</label>
              <select
                id="badge-subject"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setLimit(24);
                }}
              >
                <option value="all">All subjects</option>
                {programmingCourses.map((course) => (
                  <option key={course.slug} value={course.slug}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>
          )}
          {shown.length ? (
            <ul className="badge-shelf" aria-label="Earned badges">
              {shown.slice(0, limit).map(({ topic, badge }) => (
                <li
                  className={`badge-keepsake badge-${badge.tone}`}
                  data-badge={badge.id}
                  key={`${topic.course}-${topic.topic}-${badge.id}`}
                >
                  <div className="badge-patch" aria-hidden="true">
                    <span className="patch-spark">✦</span>
                    <Icon
                      kind={badgeDetails[badge.id]!.icon}
                      tone={badge.tone}
                    />
                    <span className="patch-check">✓</span>
                  </div>
                  <h2>{badge.title}</h2>
                  <Link href={topic.href}>
                    {topic.subject} · {topic.title}
                  </Link>
                  <p>{badgeDetails[badge.id]!.line}</p>
                </li>
              ))}
            </ul>
          ) : (
            <section className="badge-empty">
              <div className="badge-patch" aria-hidden="true">
                <Icon kind="trophy" />
              </div>
              <h2>
                {awards.length
                  ? "A little room for new wins"
                  : "Your first little win is waiting"}
              </h2>
              <p>
                Read a concept and continue to its games to earn Concept
                Explorer.
              </p>
              <Link className="button" href="/preview/learn/python/variables">
                Explore a concept →
              </Link>
            </section>
          )}
          {shown.length > limit && (
            <button
              className="button button-secondary"
              onClick={() => setLimit(limit + 24)}
            >
              Show more badges
            </button>
          )}
          <p className="ref-caption collection-caption">
            Your learning milestones
          </p>
          {summary.status === "session" && (
            <p role="status">
              Browser storage is unavailable, so your saved badges cannot be
              shown.
            </p>
          )}
          {summary.recovered > 0 && (
            <p role="status">
              Some saved progress could not be read. Reopen the affected topic
              to recover it.
            </p>
          )}
        </>
      )}
    </PreviewFrame>
  );
}
