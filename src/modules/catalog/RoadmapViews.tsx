import Link from "@/modules/account/AppLink";
import { PreviewFrame } from "@/modules/reference/Preview";
import { Icon } from "@/modules/reference/Icons";
import { roadmapHref, subjectRoadmaps, type SubjectRoadmap } from "./roadmaps";

export function RoadmapCards({ subjects }: { subjects: SubjectRoadmap[] }) {
  return (
    <div className="programming-course-grid">
      {subjects.map((subject) => (
        <article
          data-course-status="planned"
          key={subject.slug}
          className={`ref-card programming-course-card game-color-${subject.tone}`}
        >
          <Icon
            kind={
              subject.category === "Programming Languages" ? "chip" : "globe"
            }
            tone={subject.tone}
          />
          <p className="eyebrow">{subject.kind}</p>
          <h2>{subject.title}</h2>
          <p>{subject.description}</p>
          <span className="badge-state">
            Planned course · Topic roadmap available
          </span>
          <p className="ref-caption">{subject.recommendedBefore}</p>
          <Link className="button" href={roadmapHref(subject.slug)}>
            View {subject.title} roadmap →
          </Link>
        </article>
      ))}
    </div>
  );
}
export function DevOpsPath() {
  return (
    <PreviewFrame screen="courses">
      <Link className="back-link" href="/preview/courses">
        ← All learning paths
      </Link>
      <section className="game-library-hero">
        <div>
          <p className="eyebrow">PACKAGE · TEST · DELIVER</p>
          <h1>DevOps &amp; Deployment</h1>
          <p>
            Learn how software is packaged, checked and delivered. Docker is a
            container platform; Jenkins is an automation server.
          </p>
          <span className="badge-state">
            Planned courses · Introductions and roadmaps available
          </span>
        </div>
        <Icon kind="globe" tone="blue" />
      </section>
      <RoadmapCards
        subjects={subjectRoadmaps.filter(
          (subject) => subject.category === "DevOps & Deployment",
        )}
      />
      <section className="ref-soft-note">
        <h2>From an app to a repeatable delivery process</h2>
        <ol>
          <li>
            <strong>Write the app:</strong> use a programming language such as
            Python, Java or JavaScript.
          </li>
          <li>
            <strong>Package it with Docker:</strong> prepare an image containing
            the app and its dependencies.
          </li>
          <li>
            <strong>Automate checks with Jenkins:</strong> configure a pipeline
            to build and test each change, then deliver it when release rules
            allow.
          </li>
        </ol>
        <p>
          Suggested learning order: programming basics → Git and command-line
          basics → Docker → Jenkins pipelines.
        </p>
      </section>
    </PreviewFrame>
  );
}
export function SubjectRoadmapPage({ subject }: { subject: SubjectRoadmap }) {
  const programming = subject.category === "Programming Languages";
  return (
    <PreviewFrame screen="course">
      <Link
        className="back-link"
        href={programming ? "/preview/programming" : "/preview/devops"}
      >
        ← {subject.category}
      </Link>
      <div className="ref-topic-title">
        <Icon kind={programming ? "chip" : "globe"} tone={subject.tone} />
        <div>
          <p className="eyebrow">{subject.kind}</p>
          <h1>{subject.title}</h1>
          <p>{subject.description}</p>
        </div>
      </div>
      <p className="badge-state">
        Planned course · Introduction and topic roadmap
      </p>
      <nav className="ref-tabs" aria-label="Roadmap sections">
        <a href="#overview">Overview</a>
        <a href="#topics">Topics</a>
        <a href="#resources">Resources</a>
      </nav>
      <section id="overview" className="ref-card ref-how">
        <h2>What is {subject.title} used for?</h2>
        <p>{subject.useCase}</p>
        <p>
          <strong>Before you start:</strong> {subject.recommendedBefore}
        </p>
        <h3>A practical example</h3>
        <p>{subject.example.situation}</p>
        <ol>
          {subject.example.steps.map(([action, meaning]) => (
            <li key={action}>
              <strong>{action}</strong>
              <p>{meaning}</p>
            </li>
          ))}
        </ol>
        <p>{subject.example.takeaway}</p>
      </section>
      <section id="topics" className="ref-how">
        <h2>Planned topic roadmap</h2>
        <p>
          These topics describe the planned course. Lessons, games and
          assignments for {subject.title} are not available yet.
        </p>
        <ol className="ref-topic-list programming-topic-list roadmap-topic-list">
          {subject.topics.map(([title, description], index) => (
            <li className="ref-topic-row" key={title}>
              <span className="ref-topic-number" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="ref-soft-note">
        <h2>The planned LUMO experience</h2>
        <p>
          Concept overview and explained examples → three games → notes → MCQ
          practice → two coding or configuration exercises → summary and
          personal notes.
        </p>
        <p>
          {programming
            ? "Programming exercises will use this language's own syntax."
            : "Docker and Jenkins exercises will use commands, Dockerfiles or pipeline configuration, as appropriate to the topic."}
        </p>
        <Link className="text-link" href="/preview/programming">
          Explore the eight available lesson previews →
        </Link>
      </section>
      <section id="resources" className="ref-card ref-how">
        <h2>Official resources</h2>
        <ul>
          {subject.sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} target="_blank" rel="noreferrer">
                {source.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PreviewFrame>
  );
}
