import Link from "next/link";
import { Icon } from "@/modules/reference/Icons";
export default function Explore() {
  return (
    <main id="main-content" className="page-width ref-catalog">
      <p className="eyebrow">
        LEARN · PLAY · PRACTICE · TAKE NOTES · TRACK PROGRESS
      </p>
      <h1>Choose a Learning Path</h1>
      <p>Select a course to get started.</p>
      <div className="ref-card ref-guest-callout">
        <span className="ref-badge">Guest Mode</span>
        <div>
          <h2>Discover how LUMO teaches</h2>
          <p>
            Visual explanations, interactive games, quick recall and personal
            notes. Start with a code-free introduction to Variables and see what
            is included in a full topic.
          </p>
        </div>
        <Link className="button" href="/guest">
          Enter Guest Mode →
        </Link>
      </div>
      <div className="ref-course-selection">
        {[
          [
            "chip",
            "violet",
            "Programming Languages",
            "Eight lesson previews, plus Rust, Kotlin and Swift roadmaps",
            "/explore/programming-languages",
          ],
          [
            "globe",
            "teal",
            "DevOps & Deployment",
            "Docker containers and Jenkins automation",
            "/explore/devops-deployment",
          ],
          [
            "globe",
            "blue",
            "Web Development",
            "HTML, CSS and JavaScript",
            "/register",
          ],
          [
            "chip",
            "violet",
            "Software Foundations",
            "Understand how software works",
            "/register",
          ],
        ].map(([kind, tone, title, description, href]) => (
          <Link key={title} className="ref-card ref-course-choice" href={href!}>
            <Icon kind={kind!} tone={tone!} />
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
              <span className="ref-caption">
                {title === "Programming Languages"
                  ? "Eight subjects · Python Variables guide available in Guest Mode"
                  : title === "DevOps & Deployment"
                    ? "Planned courses · Introductions and roadmaps available"
                    : "Account preview · More content coming later"}
              </span>
            </div>
            <span aria-hidden="true">›</span>
          </Link>
        ))}
      </div>
      <section className="ref-card ref-how">
        <h2>How your learning journey works</h2>
        <ol>
          <li>Read the overview and learning notes.</li>
          <li>Play three concept games and understand the feedback.</li>
          <li>
            Practice MCQs, then apply the idea in small coding assignments.
          </li>
          <li>Review the summary and write your own notes.</li>
          <li>Return for a 5–10 minute test or short revision cards.</li>
        </ol>
        <Link href="/preview/dashboard" className="text-link">
          Inspect all account screens with demo data →
        </Link>
      </section>
    </main>
  );
}
