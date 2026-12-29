import Link from "@/modules/account/AppLink";
import { PreviewFrame } from "@/modules/reference/Preview";
import { Icon } from "@/modules/reference/Icons";

const paths = [
  {
    id: "frontend",
    title: "Front-end developer",
    icon: "globe",
    glimpse: "Create the pages and interactions people see.",
    skills: [
      "HTML and CSS → responsive layouts",
      "JavaScript → accessible interactions",
      "React → reusable interfaces, after the basics",
    ],
    project:
      "Build an accessible study planner that works on phones and laptops.",
    courses: [["JavaScript", "javascript"]],
    next: "MDN web curriculum",
    url: "https://developer.mozilla.org/en-US/curriculum/core/",
  },
  {
    id: "backend",
    title: "Back-end developer",
    icon: "chip",
    glimpse: "Build the services, APIs and data behind an app.",
    skills: [
      "JavaScript → Node.js and Express, or Java/Python",
      "SQL → data modelling and queries",
      "HTTP, authentication, testing and deployment",
    ],
    project:
      "Build a task API with validation, a database and ownership checks.",
    courses: [
      ["Node.js", "nodejs"],
      ["Express.js", "expressjs"],
      ["SQL", "sql"],
    ],
    next: "MDN server-side learning",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side",
  },
  {
    id: "software",
    title: "Software developer",
    icon: "notes",
    glimpse: "Turn a problem into reliable, maintainable software.",
    skills: [
      "One language deeply: Java, Python or C++",
      "Data structures, algorithms and debugging",
      "Git, tests, design and working with a team",
    ],
    project:
      "Create a library or expense manager, with tests and a clear README.",
    courses: [
      ["Java", "java"],
      ["Python", "python"],
      ["C++", "cpp"],
    ],
    next: "GitHub Learn",
    url: "https://learn.github.com/",
  },
  {
    id: "data",
    title: "Data analyst",
    icon: "chart",
    glimpse: "Use data to explain what happened and what to investigate next.",
    skills: [
      "Spreadsheets and SQL → inspect and clean data",
      "Python, pandas and statistics → analyse patterns",
      "Charts and a BI tool → communicate findings",
    ],
    project:
      "Explore a public dataset and write a short, evidence-backed report.",
    courses: [
      ["SQL", "sql"],
      ["Python", "python"],
    ],
    next: "IBM SkillsBuild",
    url: "https://skillsbuild.org/",
  },
  {
    id: "ai",
    title: "AI engineer",
    icon: "bolt",
    glimpse: "Build and evaluate applications that use machine learning.",
    skills: [
      "Python, SQL, statistics and linear algebra",
      "ML fundamentals → PyTorch and Hugging Face",
      "Model APIs, retrieval, evaluation and responsible AI",
    ],
    project:
      "Build a document Q&A prototype and evaluate its answers against a small test set.",
    courses: [
      ["Python", "python"],
      ["SQL", "sql"],
    ],
    next: "Hugging Face learning hub",
    url: "https://huggingface.co/learn",
  },
  {
    id: "cloud",
    title: "Cloud & DevOps engineer",
    icon: "globe",
    glimpse: "Help applications run, ship and recover reliably.",
    skills: [
      "Linux, networking, Git and scripting",
      "AWS fundamentals → identity, storage and compute",
      "Docker, CI/CD, monitoring and cost awareness",
    ],
    project:
      "Deploy a small app with automated checks, logs and a rollback plan.",
    courses: [
      ["Python", "python"],
      ["JavaScript", "javascript"],
    ],
    next: "AWS Skill Builder",
    url: "https://aws.amazon.com/training/digital/",
  },
];
export function CareerTeaser() {
  return (
    <section className="career-teaser">
      <div>
        <h2>Curious about where these skills can take you?</h2>
        <p>Peek at web, data, AI and cloud paths whenever you feel ready.</p>
      </div>
      <Link className="text-link" href="/preview/careers">
        <svg
          aria-hidden="true"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        Explore career paths →
      </Link>
    </section>
  );
}
export function CareerPaths() {
  return (
    <PreviewFrame screen="courses" activeNavigation="Learn">
      <Link className="back-link" href="/preview/programming">
        ← Back to subjects
      </Link>
      <p className="eyebrow">A LITTLE INSPIRATION</p>
      <h1>Explore career paths</h1>
      <p>
        Browse what interests you. Nothing is chosen for you, and you can
        explore more than one path.
      </p>
      <div className="career-grid">
        {paths.map((path) => (
          <article className="career-path" id={path.id} key={path.id}>
            <Icon kind={path.icon} />
            <h2>{path.title}</h2>
            <p>{path.glimpse}</p>
            <details>
              <summary>Take a look at this path</summary>
              <h3>Skills to build</h3>
              <ol>
                {path.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ol>
              <h3>Try a project</h3>
              <p>{path.project}</p>
              <h3>Start with LUMO foundations</h3>
              <div className="application-actions">
                {path.courses.map(([label, slug]) => (
                  <Link key={slug} href={`/preview/programming/${slug}`}>
                    {label} →
                  </Link>
                ))}
              </div>
              <h3>Explore beyond LUMO</h3>
              <a href={path.url} target="_blank" rel="noopener noreferrer">
                {path.next} ↗{" "}
                <span className="ref-caption">(external, new tab)</span>
              </a>
            </details>
          </article>
        ))}
      </div>
      <section className="career-resources">
        <h2>From learning to real experience</h2>
        <p>
          Build one small project you can explain, keep its code and README in a
          portfolio, and practise discussing your decisions. Look for
          internships through your college and employers’ official career pages;
          read each role’s location and eligibility requirements.
        </p>
        <div className="application-actions">
          <a
            href="https://skillsbuild.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            IBM SkillsBuild ↗
          </a>
          <a
            href="https://aws.amazon.com/training/digital/"
            target="_blank"
            rel="noopener noreferrer"
          >
            AWS cloud training ↗
          </a>
          <a
            href="https://learn.github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Git & collaboration practice ↗
          </a>
          <a
            href="https://careers.microsoft.com/v2/global/en/universityinternship"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore Microsoft internships ↗
          </a>
        </div>
        <p className="ref-caption">
          External resources open in a new tab. Providers may require an account
          or offer paid options. These are learning starting points, not
          internship offers or job guarantees.
        </p>
      </section>
      <details className="career-resources">
        <summary>Why explore these fields?</summary>
        <p>
          The World Economic Forum’s 2025 employer survey projects growth in
          AI/ML, big-data and software-development roles through 2030. It
          describes global expectations, not current local vacancies. Choose a
          path around your interests and compare actual entry-level requirements
          where you want to work.
        </p>
        <a
          href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read the 2025 jobs outlook ↗ (external, new tab)
        </a>
      </details>
      <p className="ref-caption">
        Learning links reviewed 9 October 2026. These guides are not a live
        hiring ranking. Tools beyond the linked LUMO subjects are further-study
        suggestions, not courses currently available here.
      </p>
    </PreviewFrame>
  );
}
