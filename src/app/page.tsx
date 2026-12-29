import Link from "next/link";
import { Icon } from "@/modules/reference/Icons";
import { LearningStory } from "@/modules/marketing/LearningStory";
export default function Home() {
  return (
    <main id="main-content" className="marketing-home page-width">
      <section className="marketing-hero">
        <p className="marketing-kicker">
          A LITTLE CURIOSITY. A LOT OF POSSIBILITY.
        </p>
        <h1>
          From concepts
          <br />
          to <span>confidence.</span>
        </h1>
        <p className="marketing-intro">
          Understand the idea. Play with it. Make it yours.
          <br />A softer way into the world of programming.
        </p>
        <div className="marketing-actions">
          <Link className="button" href="/guest">
            Try a Demo →
          </Link>
          <Link className="button button-secondary" href="/register">
            Get Started
          </Link>
        </div>
        <p className="marketing-caption">
          Guest Mode · One concept · No sign-in needed
        </p>
        <a className="marketing-scroll" href="#learning-story">
          Scroll to see how learning feels ↓
        </a>
        <div className="marketing-orbit" aria-hidden="true">
          <span>Learn</span>
          <span>Play</span>
          <span>Remember</span>
        </div>
      </section>
      <LearningStory />
      <section id="features" className="marketing-features">
        <p className="marketing-kicker">MORE THAN A PAGE OF DEFINITIONS</p>
        <h2>Small steps. Real understanding.</h2>
        <div className="ref-feature-strip">
          {[
            [
              "book",
              "violet",
              "Visual learning",
              "Ideas explained through familiar situations.",
            ],
            [
              "play",
              "teal",
              "Interactive games",
              "Refresh what you know, with or without a lesson.",
            ],
            [
              "notes",
              "pink",
              "Personal notes",
              "Keep the explanation that makes sense to you.",
            ],
            [
              "chart",
              "orange",
              "Track progress",
              "Return to the topic and step where you paused.",
            ],
          ].map(([kind, tone, title, text]) => (
            <div key={title}>
              <Icon kind={kind!} tone={tone!} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="marketing-catalog">
        <div>
          <p className="marketing-kicker">YOUR NEXT IDEA STARTS HERE</p>
          <h2>
            Many languages.
            <br />
            One familiar learning rhythm.
          </h2>
          <p>Explore the course map before choosing a subject.</p>
          <Link className="text-link" href="/explore">
            Explore all learning paths →
          </Link>
        </div>
        <div className="marketing-subjects">
          {[
            ["python", "Python", "Data, automation & AI foundations"],
            ["javascript", "JavaScript", "Interactive experiences for the web"],
            ["java", "Java", "Structured applications & backend systems"],
            ["sql", "SQL", "Ask useful questions of your data"],
          ].map(([id, name, text]) => (
            <Link href={`/explore/programming-languages/${id}`} key={id}>
              <Icon kind="chip" tone={id === "sql" ? "teal" : "violet"} small />
              <h3>{name}</h3>
              <p>{text}</p>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section id="about" className="marketing-final">
        <p className="marketing-kicker">ONE SMALL IDEA AT A TIME</p>
        <h2>
          You don’t need to know everything.
          <br />
          Just where to begin.
        </h2>
        <p>
          Start with a code-free guide to Variables. See the overview, notes and
          summary, then explore the full learning workspace.
        </p>
        <div className="marketing-actions">
          <Link className="button" href="/guest">
            Enter Guest Mode →
          </Link>
          <Link className="button button-secondary" href="/register">
            Create your account
          </Link>
        </div>
        <p className="marketing-caption">
          Your topics, games and notes come together in one learning workspace.
          Sign in to save your own learning journey.
        </p>
        <Link className="text-link" href="/app/dashboard">
          Open my learning dashboard →
        </Link>
      </section>
    </main>
  );
}
