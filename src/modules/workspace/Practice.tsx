"use client";
import { useState } from "react";
import Link from "@/modules/account/AppLink";
import { PreviewFrame } from "@/modules/reference/Preview";
import {
  getCourse,
  programmingCourses,
  guidedHref,
} from "@/modules/curriculum/courses";
import { ChoiceQuestion } from "@/modules/curriculum/TopicGames";
function TopicPractice({ course, topic }: { course: string; topic: string }) {
  const lesson = getCourse(course)!.lessons.find(
    (lesson) => lesson.slug === topic,
  )!;
  const [passed, setPassed] = useState([false, false]);
  const [attempt, setAttempt] = useState(0);
  return (
    <section className="ref-card">
      <h2>{lesson.title} · MCQ practice</h2>
      <p>
        Two concept questions. Hints and retries are welcome. This standalone
        session does not change your guided lesson progress.
      </p>
      <div key={attempt}>
        {lesson.quiz.map((question, i) => (
          <ChoiceQuestion
            key={question.prompt}
            question={question}
            label={`Practice question ${i + 1}`}
            passed={passed[i]!}
            onPass={() =>
              setPassed((current) =>
                current.map((value, index) => value || index === i),
              )
            }
          />
        ))}
      </div>
      <p role="status">{passed.filter(Boolean).length}/2 questions completed</p>
      <div className="application-actions">
        <button
          className="button button-secondary"
          onClick={() => {
            setPassed([false, false]);
            setAttempt((value) => value + 1);
          }}
        >
          Restart these questions
        </button>
        <Link className="text-link" href={guidedHref(course, topic)}>
          Learn this concept →
        </Link>
      </div>
    </section>
  );
}
export function PracticeLibrary() {
  const [course, setCourse] = useState("python");
  const [topic, setTopic] = useState("variables");
  const [opened, setOpened] = useState(false);
  const subject = getCourse(course)!;
  return (
    <PreviewFrame screen="recall" activeNavigation="Practice">
      <p className="eyebrow">CHOOSE HOW TO PRACTICE</p>
      <h1>Practice</h1>
      <p>
        Pick a subject and concept for untimed MCQs, or choose a short timed
        test or revision notes. Opening Practice always starts here; it never
        starts a test automatically.
      </p>
      <section className="ref-card">
        <h2>Topic MCQs</h2>
        <div className="application-selectors">
          <label>
            Practice subject
            <select
              value={course}
              onChange={(e) => {
                const subject = getCourse(e.target.value)!;
                setCourse(subject.slug);
                setTopic(subject.lessons[0]!.slug);
                setOpened(false);
              }}
            >
              {programmingCourses.map((course) => (
                <option key={course.slug} value={course.slug}>
                  {course.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Practice topic
            <select
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                setOpened(false);
              }}
            >
              {subject.lessons.map((lesson) => (
                <option key={lesson.slug} value={lesson.slug}>
                  {lesson.title}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button className="button" onClick={() => setOpened(true)}>
          Start topic practice →
        </button>
      </section>
      {opened && (
        <TopicPractice
          key={`${course}-${topic}`}
          course={course}
          topic={topic}
        />
      )}
      <div className="application-card-grid">
        <Link className="ref-card" href="/preview/quick-test">
          <h2>Quick Test Board</h2>
          <p>
            Choose a 5–10 minute session. Review correct answers and skipped
            questions at the end.
          </p>
          <span className="text-link">Choose a timed test →</span>
        </Link>
        <Link className="ref-card" href="/preview/revision">
          <h2>Revision notes</h2>
          <p>
            Swipe through key ideas, read examples, or use an available local
            voice.
          </p>
          <span className="text-link">Review key points →</span>
        </Link>
      </div>
    </PreviewFrame>
  );
}
