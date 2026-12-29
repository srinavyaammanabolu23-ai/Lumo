import Link from "next/link";
import type { Course } from "@/modules/curriculum/course-types";
import { accountEntryHref } from "@/modules/account/destination";
import { Icon } from "@/modules/reference/Icons";
import { guestTopicHref, guestTopicSlug } from "@/modules/reference/content";

export function PublicCourse({ course }: { course: Course }) {
  return (
    <main id="main-content" className="ref-course-page page-width">
      <Link className="back-link" href="/explore/programming-languages">
        ← Programming languages
      </Link>
      <div className="ref-topic-title">
        <Icon
          kind={course.slug === "python" ? "python" : "book"}
          tone={course.tone}
        />
        <div>
          <h1>{course.title}</h1>
          <p>
            {course.kind} · {course.lessons.length} guided topics
          </p>
        </div>
        <span className="ref-badge">Course preview</span>
      </div>
      <nav className="ref-tabs" aria-label="Course sections">
        <a href="#topics">Topics</a>
        <a href="#overview">Overview</a>
        <a href="#resources">Resources</a>
      </nav>
      <section id="overview" className="ref-soft-note">
        <h2>What you’ll learn</h2>
        <p>{course.description}</p>
        <p>{course.recommendedBefore}</p>
        <p>
          Each topic takes you through an explanation and everyday example,
          three concept games, MCQ practice, two coding questions with worked
          examples, and a summary with your own notes. Coding answers are
          reviewed against examples; LUMO does not run your submitted code.
        </p>
        <Link
          className="button"
          href={accountEntryHref(
            "/register",
            `/app/programming/${course.slug}`,
          )}
        >
          Start learning {course.title} →
        </Link>
      </section>
      <section id="topics">
        <h2>Explore the syllabus</h2>
        <p>
          Browse the topics here. Sign in to learn, practise and save your
          progress. The free guest guide covers Python Variables through an
          overview, notes and summary.
        </p>
        <div className="ref-topic-list">
          {course.lessons.map((lesson, i) => {
            const guest =
              course.slug === "python" && lesson.slug === guestTopicSlug;
            return (
              <Link
                className={`ref-topic-row ${guest ? "unlocked" : "locked"}`}
                key={lesson.slug}
                href={
                  guest
                    ? guestTopicHref
                    : accountEntryHref(
                        "/register",
                        `/app/learn/${course.slug}/${lesson.slug}`,
                      )
                }
              >
                <span className="ref-topic-number">{i + 1}</span>
                <div>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.description}</p>
                </div>
                <span className="ref-topic-state">
                  {guest ? (
                    "Read guest guide →"
                  ) : (
                    <>
                      <Icon kind="lock" small />
                      Account required
                    </>
                  )}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <section id="resources" className="ref-card ref-how">
        <h2>Resources</h2>
        <p>Explore the official documentation alongside your lessons.</p>
        <ul>
          {course.sources.map((source) => (
            <li key={source.href}>
              <a
                className="text-link"
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {source.title} ↗
              </a>
            </li>
          ))}
        </ul>
        <Link
          className="button button-secondary"
          href={accountEntryHref("/login", `/app/programming/${course.slug}`)}
        >
          Already have an account? Log in
        </Link>
      </section>
    </main>
  );
}
