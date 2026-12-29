"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/modules/account/AppLink";
import { PreviewFrame } from "./Preview";
import { revisionForSubject } from "@/modules/workspace/practice-content";
import { getCourse, programmingCourses } from "@/modules/curriculum/courses";
export function RevisionNotes() {
  const [courseSlug, setCourseSlug] = useState("python");
  const [topic, setTopic] = useState("variables");
  const course = getCourse(courseSlug)!;
  const cards = revisionForSubject(courseSlug, topic);
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState("");
  const touch = useRef<{ x: number; y: number } | null>(null);
  const card = cards[index]!;
  useEffect(
    () => () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    },
    [],
  );
  function move(next: number) {
    if (next < 0 || next >= cards.length) return;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setIndex(next);
    setMessage("");
  }
  function listen() {
    if (
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) {
      setMessage(
        "Read-aloud is not available in this browser. You can read every point below.",
      );
      return;
    }
    const voice = window.speechSynthesis
      .getVoices()
      .find((item) => item.localService && item.lang.startsWith("en"));
    if (!voice) {
      setMessage(
        "No local English voice is ready on this device. Read the points here, or try again after your device voices load.",
      );
      return;
    }
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(
      `${card.title}. ${card.point} Example: ${card.example}`,
    );
    speech.voice = voice;
    speech.rate = 0.95;
    speech.onend = () => setMessage("Finished reading this point.");
    speech.onerror = () =>
      setMessage("Read-aloud stopped. The text remains available.");
    window.speechSynthesis.speak(speech);
    setMessage("Reading this point aloud using a local device voice.");
  }
  return (
    <PreviewFrame screen="recall" activeNavigation="Revision notes">
      <p className="eyebrow">
        KEY POINTS · {course.title} ·{" "}
        {course.lessons.find((lesson) => lesson.slug === topic)!.title}
      </p>
      <h1>Revision notes</h1>
      <p>
        A few clear points for a short break or a refresher before an interview.
        Read, swipe or listen at your own pace.
      </p>
      <div className="application-selectors">
        <label>
          Revision subject
          <select
            value={courseSlug}
            onChange={(e) => {
              if ("speechSynthesis" in window) window.speechSynthesis.cancel();
              const subject = getCourse(e.target.value)!;
              setCourseSlug(subject.slug);
              setTopic(subject.lessons[0]!.slug);
              setIndex(0);
              setMessage("");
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
          Revision topic
          <select
            value={topic}
            onChange={(e) => {
              if ("speechSynthesis" in window) window.speechSynthesis.cancel();
              setTopic(e.target.value);
              setIndex(0);
              setMessage("");
            }}
          >
            {course.lessons.map((lesson) => (
              <option key={lesson.slug} value={lesson.slug}>
                {lesson.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="ref-heading-line">
        <span className="ref-badge">
          Point {index + 1} of {cards.length}
        </span>
        <Link className="text-link" href="/preview/quick-test">
          Try a 5–10 minute test →
        </Link>
      </div>
      <article
        className="ref-card ref-revision-card"
        aria-label="Swipeable revision point"
        onTouchStart={(event) => {
          const first = event.touches[0];
          if (first) touch.current = { x: first.clientX, y: first.clientY };
        }}
        onTouchEnd={(event) => {
          const end = event.changedTouches[0];
          const start = touch.current;
          touch.current = null;
          if (!end || !start) return;
          const dx = end.clientX - start.x,
            dy = end.clientY - start.y;
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 45) return;
          const delta = Math.abs(dy) > Math.abs(dx) ? dy : dx;
          move(index + (delta < 0 ? 1 : -1));
        }}
      >
        <div aria-live="polite" aria-atomic="true">
          <span className="ref-revision-number" aria-hidden="true">
            0{index + 1}
          </span>
          <h2>{card.title}</h2>
          <p className="ref-revision-point">{card.point}</p>
          <div className="ref-soft-note">
            <h3>Remember it through a real situation</h3>
            <p>{card.example}</p>
          </div>
        </div>
      </article>
      <p className="ref-caption">
        Swipe up or left for the next point. Swipe down or right to go back. The
        buttons work with keyboard and touch too.
      </p>
      <div className="ref-two-actions">
        <button
          className="button button-secondary"
          disabled={index === 0}
          onClick={() => move(index - 1)}
        >
          Previous point
        </button>
        <button
          className="button"
          disabled={index === cards.length - 1}
          onClick={() => move(index + 1)}
        >
          Next point →
        </button>
      </div>
      <div className="ref-two-actions ref-listen-actions">
        <button className="button button-secondary" onClick={listen}>
          Listen to this point
        </button>
        <button
          className="text-button"
          onClick={() => {
            if ("speechSynthesis" in window) window.speechSynthesis.cancel();
            setMessage("Read-aloud stopped.");
          }}
        >
          Stop reading
        </button>
      </div>
      <p role="status">{message}</p>
      <p className="ref-caption">
        Audio uses an available local English voice on your device. If one is
        unavailable, the complete text remains readable.
      </p>
      <details className="ref-card">
        <summary>Read all five points together</summary>
        {cards.map((item) => (
          <section key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.point}</p>
            <p>{item.example}</p>
          </section>
        ))}
      </details>
    </PreviewFrame>
  );
}
