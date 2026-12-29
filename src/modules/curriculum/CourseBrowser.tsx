"use client";
import { useState } from "react";
import Link from "@/modules/account/AppLink";
import {
  programmingCourses,
  courseHref,
  guidedHref,
  courseStages,
  courseStage,
} from "./courses";
import type { Course } from "./course-types";
import { PreviewFrame } from "@/modules/reference/Preview";
import { Icon } from "@/modules/reference/Icons";
import { RoadmapCards } from "@/modules/catalog/RoadmapViews";
import { subjectRoadmaps } from "@/modules/catalog/roadmaps";
import { workAreas, courseAreas } from "@/modules/catalog/career-context";
import { IndustrySignal } from "@/modules/catalog/IndustrySignal";
import { CareerTeaser } from "@/modules/catalog/CareerPaths";
export function ProgrammingCourses() {
  const [area, setArea] = useState("All areas");
  const [search, setSearch] = useState("");
  const matches = (slug: string, title: string) =>
    (area === "All areas" || courseAreas[slug]?.includes(area)) &&
    title.toLowerCase().includes(search.trim().toLowerCase());
  return (
    <PreviewFrame screen="courses">
      <Link className="back-link" href="/preview/courses">
        ← All learning paths
      </Link>
      <section className="game-library-hero">
        <div>
          <p className="eyebrow">CHOOSE YOUR SUBJECT</p>
          <h1>Programming Languages</h1>
          <p>
            Choose a language, runtime or database subject. Every topic has the
            same guided experience: explanation, three games, notes, two MCQs,
            two coding questions and a summary.
          </p>
        </div>
        <Icon kind="chip" tone="violet" />
      </section>
      <div className="application-selectors">
        <label>
          Filter by work area
          <select value={area} onChange={(e) => setArea(e.target.value)}>
            {workAreas.map((area) => (
              <option key={area}>{area}</option>
            ))}
          </select>
        </label>
        <label>
          Find a subject
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Python, SQL, Java…"
          />
        </label>
      </div>
      <p className="ref-caption">
        A subject can serve several work areas. AI &amp; Data includes
        foundational languages, not a complete framework course. Hover, focus or
        tap a card’s small industry icon to see its dated source. Hiring demand
        is not inferred from usage.
      </p>
      <div className="programming-course-grid">
        {programmingCourses
          .filter((course) => matches(course.slug, course.title))
          .map((course) => (
            <article
              data-course-status="available"
              className={`ref-card programming-course-card game-color-${course.tone}`}
              key={course.slug}
            >
              <IndustrySignal slug={course.slug} title={course.title} />
              <Icon
                kind={
                  course.slug === "python"
                    ? "python"
                    : course.slug === "sql"
                      ? "file"
                      : course.slug === "nodejs" || course.slug === "expressjs"
                        ? "globe"
                        : "chip"
                }
                tone={course.tone}
              />
              <p className="eyebrow">{course.kind}</p>
              <h2>{course.title}</h2>
              <div className="course-area-tags">
                {courseAreas[course.slug]?.map((area) => (
                  <span key={area} className="pill lavender">
                    {area}
                  </span>
                ))}
              </div>
              <p>{course.description}</p>
              <span className="badge-state">
                {course.lessons.length} topics · Core syllabus
              </span>
              <p className="ref-caption">{course.recommendedBefore}</p>
              <Link className="button" href={courseHref(course.slug)}>
                Explore {course.title} →
              </Link>
            </article>
          ))}
      </div>
      {!programmingCourses.some((course) =>
        matches(course.slug, course.title),
      ) && (
        <p role="status">
          No active courses match this filter. Try another area or search.
        </p>
      )}
      <section className="ref-how">
        <h2>More programming languages</h2>
        <p>
          Rust, Kotlin and Swift are assigned to this path. Explore their
          introductions and planned topics; lesson activities will follow.
        </p>
        <RoadmapCards
          subjects={subjectRoadmaps.filter(
            (subject) =>
              subject.category === "Programming Languages" &&
              matches(subject.slug, subject.title),
          )}
        />
      </section>
      <CareerTeaser />
    </PreviewFrame>
  );
}
export function ProgrammingTopicList({ course }: { course: Course }) {
  const [tab, setTab] = useState("Topics");
  return (
    <PreviewFrame screen="course">
      <Link className="back-link" href="/preview/programming">
        ← Programming Languages
      </Link>
      <div className="ref-topic-title">
        <Icon
          kind={course.slug === "python" ? "python" : "chip"}
          tone={course.tone}
        />
        <div>
          <p className="eyebrow">{course.kind}</p>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
        </div>
      </div>
      <div className="ref-tabs" aria-label="Course sections">
        {["Topics", "Overview", "Resources"].map((name) => (
          <button
            key={name}
            aria-current={tab === name ? "page" : undefined}
            onClick={() => setTab(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {tab === "Topics" ? (
        <>
          <p>
            {course.lessons.length} topics, from foundations to applied
            projects. Follow the sequence or choose a topic to revisit. Games
            are also available directly in the Games library.
          </p>
          <div className="ref-topic-list programming-topic-list">
            {courseStages.map((stage) => (
              <section className="course-stage" key={stage} aria-label={stage}>
                <h2>{stage}</h2>
                {course.lessons.map((lesson, i) =>
                  courseStage(course, i) === stage ? (
                    <Link
                      className="ref-topic-row"
                      key={lesson.slug}
                      href={guidedHref(course.slug, lesson.slug)}
                    >
                      <span className="ref-topic-number">{i + 1}</span>
                      <div>
                        <h3>{lesson.title}</h3>
                        <p>{lesson.description}</p>
                      </div>
                      <span aria-hidden="true">›</span>
                    </Link>
                  ) : null,
                )}
              </section>
            ))}
          </div>
        </>
      ) : tab === "Overview" ? (
        <div className="ref-card">
          <h2>From basics to practical projects</h2>
          <p>
            {course.lessons.length} topics cover this subject's core syllabus,
            including advanced concepts and two guided project topics. Project
            exercises help you combine concepts; they are starting points for
            building larger applications.
          </p>
          <h2>Your learning flow</h2>
          <p>
            Overview → three concept games → optional quick notes → two MCQs →
            two coding questions → summary and personal notes.
          </p>
          <p>{course.recommendedBefore}</p>
          <p>
            All topics use the same controls and feedback. Coding answers are
            saved as text for comparison and self-review; this preview does not
            execute code.
          </p>
          <div className="application-actions">
            <Link
              className="button"
              href={guidedHref(course.slug, course.lessons[0]!.slug)}
            >
              Start the first topic →
            </Link>
            <Link className="text-link" href="/preview/games">
              Open the Games library →
            </Link>
          </div>
        </div>
      ) : (
        <div className="ref-card">
          <h2>Course resources</h2>
          <p>
            Worked examples, summaries and local personal notes appear inside
            each topic.
          </p>
          <ul>
            {course.sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noreferrer">
                  {source.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </PreviewFrame>
  );
}
