"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/modules/reference/Icons";
const steps = [
  {
    name: "Understand",
    icon: "book",
    title: "An idea you can picture.",
    text: "A player has 10 points. The score label stays the same when the points change. That is your first picture of a variable.",
    detail: "Name: score",
    value: "10 → 15",
    caption: "Same name. A new value.",
  },
  {
    name: "Play",
    icon: "play",
    title: "Make the idea move.",
    text: "Match terms to their meanings, arrange steps in order and predict a result. Three small concept games turn reading into doing.",
    detail: "Concept games",
    value: "Match · Arrange · Predict",
    caption: "A little challenge. A clearer idea.",
  },
  {
    name: "Keep notes",
    icon: "notes",
    title: "Say it your way.",
    text: "Pause after the games to keep a useful observation. Your own words make a better reminder than a definition you copied.",
    detail: "My learning note",
    value: "A name remembers a value.",
    caption: "Your words belong here.",
  },
  {
    name: "Practice",
    icon: "check",
    title: "Check what clicked.",
    text: "Answer topic MCQs and read why an answer works. A retry is another chance to understand, with helpful feedback along the way.",
    detail: "An understanding check",
    value: "✓ Understand why",
    caption: "Feedback, then another try.",
  },
  {
    name: "Apply",
    icon: "file",
    title: "Use it in a small problem.",
    text: "Write solutions to two small coding questions and compare them with worked examples. Start with a score, a budget or a simple calculation.",
    detail: "Topic assignments",
    value: "Idea → solution",
    caption: "Apply only what you have learned.",
  },
  {
    name: "Remember",
    icon: "bolt",
    title: "Leave with something that stays.",
    text: "Finish with a summary and personal notes. Return later for a short revision or a 5–10 minute Quick Test before an interview.",
    detail: "Your topic summary",
    value: "Learned. Played. Remembered.",
    caption: "A little refresh, whenever you need it.",
  },
];
export function LearningStory() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [scrollEnabled, setScrollEnabled] = useState(true);
  useEffect(() => {
    const media = matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 800px)",
    );
    const element = section.current;
    function configure() {
      if (element)
        element.dataset.motion = media.matches ? "disabled" : "enabled";
    }
    configure();
    let frame = 0;
    function scroll() {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          if (!scrollEnabled || media.matches || !section.current) return;
          const rect = section.current.getBoundingClientRect();
          const progress = Math.max(
            0,
            Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)),
          );
          setActive(Math.min(5, Math.floor(progress * 6)));
        });
    }
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    media.addEventListener("change", configure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      media.removeEventListener("change", configure);
      if (element) delete element.dataset.motion;
    };
  }, [scrollEnabled]);
  const step = steps[active]!;
  return (
    <section
      id="learning-story"
      className={`marketing-story ${scrollEnabled ? "story-scroll" : "story-manual"}`}
      ref={section}
      aria-label="A topic, from first idea to lasting understanding"
    >
      <div className="marketing-story-sticky">
        <div className="marketing-story-heading">
          <p className="marketing-kicker">THE LUMO LEARNING RHYTHM</p>
          <h2>
            Watch a concept
            <br />
            become confidence.
          </h2>
          <p>Scroll through the journey, or choose any step.</p>
          <button
            className="marketing-motion"
            aria-pressed={!scrollEnabled}
            onClick={() => setScrollEnabled(!scrollEnabled)}
          >
            {scrollEnabled
              ? "Use buttons instead of scroll"
              : "Follow my scroll"}
          </button>
        </div>
        <div className="marketing-story-window">
          <div className="marketing-window-bar">
            <span aria-hidden="true">● ● ●</span>
            <span>LUMO / Python / Variables</span>
            <span className="marketing-demo-label">
              Illustrated walkthrough
            </span>
          </div>
          <div className="marketing-story-content" key={active}>
            <span className="marketing-step-count">0{active + 1} / 06</span>
            <Icon kind={step.icon} tone={active % 2 ? "teal" : "violet"} />
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <div className={`marketing-model model-${active}`}>
              <span>{step.detail}</span>
              <strong>{step.value}</strong>
              <p>{step.caption}</p>
            </div>
          </div>
          <nav
            className="marketing-story-nav"
            aria-label="Learning journey steps"
          >
            {steps.map((item, index) => (
              <button
                key={item.name}
                aria-current={active === index ? "step" : undefined}
                onClick={() => {
                  setScrollEnabled(false);
                  setActive(index);
                }}
              >
                {index + 1}. {item.name}
              </button>
            ))}
          </nav>
        </div>
      </div>
      <details className="marketing-story-transcript">
        <summary>Read the complete learning journey</summary>
        <ol>
          {steps.map((item) => (
            <li key={item.name}>
              <strong>
                {item.name}: {item.title}
              </strong>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
