"use client";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import Link from "@/modules/account/AppLink";
import { Brand } from "@/components/ui";
import { usePathname } from "next/navigation";
import { pythonCourse } from "@/modules/curriculum/courses";
import {
  courseTopics,
  navigation,
  previewScreens,
  type PreviewScreen,
} from "./content";
import { Icon } from "./Icons";
import { LoopLesson } from "./LoopLesson";
import { calculate } from "./calculator";
import { createDemoNotesStore, type DemoNote } from "./demo-notes";
import { SuccessCelebration } from "@/components/SuccessCelebration";
import {
  ContinueLearning,
  LearningStats,
  LearningProgress,
  useLearningSummary,
} from "@/modules/workspace/LearningPanels";
import {
  CalendarPlanner,
  NotificationPreference,
} from "@/modules/workspace/Planner";
import { ThemePreference } from "@/modules/workspace/preferences";
import {
  ProfileGreeting,
  LearningPreferencesPreview,
} from "@/modules/marketing/ProfileGreeting";
import {
  PreviewInitial,
  usePreviewProfile,
  savePreviewProfile,
} from "@/modules/marketing/usePreviewProfile";
import {
  validName,
  cleanName,
  subjects,
  levels,
} from "@/modules/marketing/profile";
const previewLink = (screen: string) => `/preview/${screen}`;
export function PreviewFrame({
  screen,
  children,
  activeNavigation,
}: {
  screen: PreviewScreen;
  children: ReactNode;
  activeNavigation?: string;
}) {
  const active =
    activeNavigation ?? previewScreens.find((item) => item[0] === screen)?.[2];
  const realAccount = usePathname().startsWith("/app/");
  return (
    <>
      {!realAccount && (
        <div className="ref-preview-banner">
          <strong>Design preview · Demo data · No signed-in account</strong>
          <Link href="/guest">Enter Guest Mode</Link>
          <Link href="/preview/screens">All 18 screens</Link>
        </div>
      )}
      <div className="ref-app-shell">
        <header className="ref-app-header">
          <Link href="/preview/dashboard" aria-label="LUMO home">
            <Brand />
          </Link>
          <Link
            className="ref-avatar"
            href="/preview/settings"
            aria-label={realAccount ? "Your profile" : "Profile preview"}
          >
            <PreviewInitial />
          </Link>
        </header>
        <div className="ref-app-layout">
          <aside className="ref-shell-menu">
            <nav
              aria-label={
                realAccount ? "Workspace navigation" : "Preview navigation"
              }
            >
              {navigation
                .filter(([id]) => !realAccount || id !== "admin")
                .map(([id, title, kind]) => (
                  <Link
                    key={id}
                    aria-current={
                      (screen === "admin" ? "Admin preview" : active) === title
                        ? "page"
                        : undefined
                    }
                    href={previewLink(id)}
                  >
                    <Icon kind={kind} small />
                    {title}
                  </Link>
                ))}
            </nav>
          </aside>
          <main id="main-content" className="ref-app-main">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
function Stats({ values }: { values: [string, string, string][] }) {
  return (
    <div className="ref-stat-grid">
      {values.map(([value, label, tone]) => (
        <div key={label} className={`tone-${tone}`}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
function ContinueCard() {
  return <ContinueLearning />;
}
function Dashboard() {
  return (
    <>
      <div className="ref-heading-line">
        <div>
          <ProfileGreeting />
        </div>
        <span className="pill lavender">Your learning workspace</span>
      </div>
      <ContinueCard />
      <LearningPreferencesPreview />
      <h2>Your Progress</h2>
      <LearningStats />
      <h2>Recommended for You</h2>
      <div className="ref-recommendations">
        <Link className="ref-card" href="/preview/games">
          <Icon kind="check" tone="teal" small />
          <div>
            <strong>Practice through games</strong>
            <p>Choose any subject and concept</p>
          </div>
        </Link>
        <Link className="ref-card" href="/preview/practice">
          <Icon kind="notes" tone="pink" small />
          <div>
            <strong>Choose your practice</strong>
            <p>MCQs, quick tests and revision</p>
          </div>
        </Link>
      </div>
      <div className="ref-revision-entry ref-card">
        <Icon kind="bolt" tone="orange" />
        <div>
          <h2>A few minutes to refresh</h2>
          <p>
            Try a 5–10 minute Variables test, or review short key points before
            an interview.
          </p>
          <Link className="text-link" href="/preview/quick-test">
            Open Quick Test Board →
          </Link>
          <Link className="text-link" href="/preview/revision">
            Read revision notes →
          </Link>
        </div>
      </div>
      <div className="ref-dashboard-features">
        {[
          ["courses", "book", "Learn"],
          ["games", "play", "Games"],
          ["notes", "notes", "Notes"],
          ["progress", "chart", "Progress"],
        ].map(([id, icon, title]) => (
          <Link key={id} href={previewLink(id!)}>
            <Icon kind={icon!} />
            <strong>{title}</strong>
          </Link>
        ))}
      </div>
      <Link className="ref-card ref-badge-entry" href="/preview/badges">
        <Icon kind="trophy" tone="orange" />
        <div>
          <h2>Your badges & milestones</h2>
          <p>
            See what each badge means and how to earn it from your topic
            practice.
          </p>
          <span className="text-link">View badge collection →</span>
        </div>
      </Link>
    </>
  );
}
function Courses() {
  const [planned, setPlanned] = useState("");
  return (
    <>
      <h1>Choose a Learning Path</h1>
      <p>Select a course to get started.</p>
      <div className="ref-course-selection">
        {[
          ["chip", "violet", "Programming Languages"],
          ["globe", "blue", "Web Development"],
          ["chip", "violet", "Software Foundations"],
          ["globe", "teal", "DevOps & Deployment"],
        ].map(([kind, tone, title]) =>
          title === "Programming Languages" ||
          title === "DevOps & Deployment" ? (
            <Link
              href={
                title === "Programming Languages"
                  ? "/preview/programming"
                  : "/preview/devops"
              }
              className="ref-card ref-course-choice"
              key={title}
            >
              <Icon kind={kind!} tone={tone!} />
              <h2>{title}</h2>
              <span aria-hidden="true">›</span>
            </Link>
          ) : (
            <button
              className="ref-card ref-course-choice"
              key={title}
              onClick={() => setPlanned(title!)}
            >
              <Icon kind={kind!} tone={tone!} />
              <h2>{title}</h2>
              <span aria-hidden="true">›</span>
            </button>
          ),
        )}
      </div>
      <p role="status">
        {planned &&
          `${planned} is a planned learning path. Lessons for this track are not available yet.`}
      </p>
      <p className="ref-caption">
        Programming Languages includes Python, C, C++, Java, JavaScript,
        Node.js, Express.js and SQL with authored lessons. Rust, Kotlin and
        Swift have planned roadmaps in Programming Languages. Docker and Jenkins
        have introductions and planned roadmaps in DevOps &amp; Deployment. Web
        Development and Software Foundations remain planned paths.
      </p>
    </>
  );
}
function Course() {
  const [tab, setTab] = useState("Topics");
  return (
    <>
      <div className="ref-topic-title">
        <Icon kind="python" tone="blue" />
        <div>
          <h1>Python</h1>
          <p>Beginner to Advanced</p>
        </div>
      </div>
      <div className="ref-tabs" aria-label="Course sections">
        {["Topics", "Overview", "Resources"].map((name) => (
          <button
            key={name}
            aria-current={name === tab ? "page" : undefined}
            onClick={() => setTab(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {tab === "Topics" ? (
        <>
          <div className="ref-topic-list">
            {courseTopics.map(([title, description, slug], i) => (
              <Link
                className="ref-topic-row"
                key={title}
                href={
                  slug === "for-loops"
                    ? "/preview/topic"
                    : `/preview/learn/python/${slug}`
                }
              >
                <span className="ref-topic-number">{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span aria-hidden="true">{i < 2 ? "✓" : "›"}</span>
              </Link>
            ))}
          </div>
          <details className="ref-more-topics">
            <summary>All {pythonCourse.lessons.length} Python topics</summary>
            {pythonCourse.lessons.map((lesson) => (
              <Link
                className="ref-topic-row"
                key={lesson.slug}
                href={`/preview/learn/python/${lesson.slug}`}
              >
                {lesson.title}
                <span aria-hidden="true">›</span>
              </Link>
            ))}
          </details>
        </>
      ) : tab === "Overview" ? (
        <div className="ref-card">
          <h2>From your first statement to small programs</h2>
          <p>
            Learn one concept at a time with explanations, visual models, three
            games, practice and notes. Begin with variables, conditions and
            loops, then explore functions, collections, exceptions and
            libraries.
          </p>
          <Link className="button" href="/preview/topic">
            Open the loops topic →
          </Link>
        </div>
      ) : (
        <div className="ref-card">
          <h2>Course resources</h2>
          <p>
            Worked examples, concept summaries and your personal notes are
            grouped with each lesson.
          </p>
          <Link className="button" href="/preview/notes">
            Open notes →
          </Link>
        </div>
      )}
    </>
  );
}
function Feedback() {
  return (
    <section className="ref-card ref-feedback-page">
      <SuccessCelebration
        heading="h1"
        message="Great job! You found the mistake."
        announce={false}
      />
      <div className="ref-soft-note">
        <h2>Explanation</h2>
        <p>A for loop in Python must end with a colon (:).</p>
        <strong>Correct Code</strong>
        <pre className="ref-code">
          <code>{"for i in range(5):\n    print(i)"}</code>
        </pre>
      </div>
      <Link href="/preview/game" className="button ref-full-button">
        Next Question →
      </Link>
      <Link
        href="/preview/topic"
        className="button button-secondary ref-full-button"
      >
        View Full Explanation
      </Link>
    </section>
  );
}
function Completion() {
  return (
    <section className="ref-card ref-feedback-page">
      <SuccessCelebration
        heading="h1"
        title="Topic Completed!"
        message="You have completed Loops in Python."
        announce={false}
      />
      <Stats
        values={[
          ["80%", "Score · demo", "violet"],
          ["5", "Questions · demo", "blue"],
          ["03:20", "Time · demo", "violet"],
        ]}
      />
      <h2>What You Learned</h2>
      <ul className="ref-check-list">
        <li>For loop syntax</li>
        <li>Loop with range()</li>
        <li>Nested loops</li>
        <li>Break and continue</li>
      </ul>
      <Link href="/preview/recall" className="button ref-full-button">
        Go to Quick Recall →
      </Link>
      <Link
        href="/preview/course"
        className="button button-secondary ref-full-button"
      >
        Back to Course
      </Link>
      <p className="ref-caption">
        This completion screen uses illustrative results, not your learning
        record.
      </p>
    </section>
  );
}
function Notes() {
  const realAccount = usePathname().startsWith("/app/");
  const learning = useLearningSummary();
  const [store] = useState(createDemoNotesStore);
  const { notes, status } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  useEffect(() => {
    store.hydrate();
  }, [store]);
  const [tab, setTab] = useState("My Notes");
  const [editing, setEditing] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  function edit(note?: DemoNote) {
    setEditing(note?.id ?? "new");
    setTitle(note?.title ?? "");
    setText(note?.text ?? "");
  }
  return (
    <>
      <h1>Notes</h1>
      <div className="ref-tabs">
        {["My Notes", "Saved Concepts"].map((name) => (
          <button
            key={name}
            aria-current={tab === name ? "page" : undefined}
            onClick={() => setTab(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {tab === "My Notes" ? (
        <>
          <div className="ref-action-right">
            <button
              className="button button-small"
              disabled={notes.length >= 20 || status === "loading"}
              onClick={() => edit()}
            >
              + New Note
            </button>
          </div>
          {editing && (
            <form
              className="ref-card ref-note-editor"
              onSubmit={(event) => {
                event.preventDefault();
                const note = {
                  id: editing === "new" ? crypto.randomUUID() : editing,
                  title: title.trim().slice(0, 80),
                  text: text.slice(0, 4000),
                  date: new Date().toISOString().slice(0, 10),
                };
                store.update(
                  editing === "new"
                    ? [note, ...notes]
                    : notes.map((item) => (item.id === editing ? note : item)),
                );
                setEditing(null);
              }}
            >
              <h2>{editing === "new" ? "New note" : "Edit note"}</h2>
              <label htmlFor="note-title">Title</label>
              <input
                id="note-title"
                value={title}
                maxLength={80}
                required
                onChange={(event) => setTitle(event.target.value)}
              />
              <label htmlFor="note-text">Your note</label>
              <textarea
                id="note-text"
                rows={5}
                value={text}
                maxLength={4000}
                onChange={(event) => setText(event.target.value)}
              />
              <div className="ref-two-actions">
                <button className="button" disabled={!title.trim()}>
                  Save Note
                </button>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
          <div className="ref-notes-list">
            {notes.map((note, i) => (
              <article className="ref-card" key={note.id}>
                <Icon
                  kind="file"
                  tone={["orange", "teal", "pink", "blue"][i % 4]!}
                  small
                />
                <div>
                  <button className="ref-note-title" onClick={() => edit(note)}>
                    {note.title}
                  </button>
                  <p>{note.text}</p>
                  <span className="ref-tag">
                    {realAccount ? "Personal note" : "Python"}
                  </span>
                </div>
                <div className="ref-note-meta">
                  <button
                    className="text-button"
                    aria-label={`Delete ${note.title}`}
                    onClick={() => setDeleting(note.id)}
                  >
                    ×
                  </button>
                  <time dateTime={note.date}>{note.date}</time>
                </div>
              </article>
            ))}
          </div>
          {!notes.length && <p>No notes yet. Create one to try the editor.</p>}
          <p className="ref-caption" role="status">
            {realAccount
              ? "Up to 20 notes · Private account"
              : `${status} · Up to 20 demo notes · No cloud account`}
          </p>
          {deleting && (
            <div className="ref-card" role="alert">
              <p>
                {realAccount ? "Delete this note?" : "Delete this demo note?"}
              </p>
              <button
                className="button button-small"
                onClick={() => {
                  store.update(notes.filter((note) => note.id !== deleting));
                  setDeleting(null);
                }}
              >
                Delete Note
              </button>
              <button className="text-button" onClick={() => setDeleting(null)}>
                Cancel deletion
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="ref-card">
          <h2>Concepts with your personal notes</h2>
          {!learning.topics.some((topic) => topic.hasNotes) && (
            <p>
              No topic notes saved yet. Write a note inside any guided lesson to
              find it here.
            </p>
          )}
          {learning.topics
            .filter((topic) => topic.hasNotes)
            .map((topic) => (
              <p key={`${topic.course}-${topic.topic}`}>
                <Link href={topic.href}>
                  {topic.subject} · {topic.title} →
                </Link>
              </p>
            ))}
          <Link href="/preview/programming" className="button">
            Choose a topic →
          </Link>
        </div>
      )}
    </>
  );
}
function Calendar() {
  return <CalendarPlanner />;
}
function Calculator() {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const buttons = [
    "(",
    ")",
    "%",
    "C",
    "7",
    "8",
    "9",
    "÷",
    "4",
    "5",
    "6",
    "×",
    "1",
    "2",
    "3",
    "−",
    "0",
    ".",
    "=",
    "+",
  ];
  return (
    <>
      <h1>Calculator / Tools</h1>
      <div className="ref-tabs">
        <button aria-current="page">Calculator</button>
        <button disabled>Code Runner (future)</button>
      </div>
      <div className="ref-card ref-calculator">
        <output aria-live="polite" aria-label="Calculator display">
          {error || value || "0"}
        </output>
        <div className="ref-calculator-grid">
          {buttons.map((button) => (
            <button
              key={button}
              className={button === "=" ? "equals" : ""}
              onClick={() => {
                if (button === "C") {
                  setValue("");
                  setError("");
                } else if (button === "=") {
                  try {
                    setValue(String(calculate(value)));
                    setError("");
                  } catch (problem) {
                    setError(
                      problem instanceof Error
                        ? problem.message
                        : "Check the expression.",
                    );
                  }
                } else {
                  setError("");
                  setValue(
                    (
                      value +
                      (button === "×"
                        ? "*"
                        : button === "÷"
                          ? "/"
                          : button === "−"
                            ? "-"
                            : button)
                    ).slice(0, 80),
                  );
                }
              }}
            >
              {button}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
function Settings() {
  const profile = usePreviewProfile();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("Rahul");
  const [message, setMessage] = useState("");
  return (
    <>
      <h1>Profile & Settings</h1>
      <div className="ref-card">
        <div className="ref-heading-line">
          <span className="ref-avatar ref-avatar-large">
            {(profile?.name ?? name)[0] ?? "R"}
          </span>
          <div>
            <h2>{profile?.name ?? name}</h2>
            <p>
              {profile
                ? "Device-only preview profile · No verified email"
                : "rahul@example.com · demo profile"}
            </p>
          </div>
          <button
            className="button button-small button-secondary"
            onClick={() => {
              if (!editing) setName(profile?.name ?? name);
              setEditing(!editing);
            }}
          >
            Edit Profile
          </button>
        </div>
        {editing && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!validName(name)) {
                setMessage(
                  "Use a display name of 2–40 characters without markup or control characters.",
                );
                return;
              }
              if (
                !savePreviewProfile({
                  version: 1,
                  name: cleanName(name),
                  subject: profile?.subject ?? subjects[0],
                  level: profile?.level ?? levels[0],
                  seenDashboard: profile?.seenDashboard ?? true,
                })
              ) {
                setMessage("This browser cannot save your preview profile.");
                return;
              }
              setEditing(false);
              setMessage(
                "Demo profile updated for this preview session. Saved only on this device.",
              );
            }}
          >
            <label htmlFor="demo-name">Display name</label>
            <input
              id="demo-name"
              maxLength={40}
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <button className="button button-small">
              Save Preview Profile
            </button>
          </form>
        )}
        <details className="ref-settings-section">
          <summary>Account Information</summary>
          <p>
            This is a sample account layout. No Google/email identity is
            connected.
          </p>
        </details>
        <details open className="ref-settings-section">
          <summary>Learning Preferences</summary>
          <label>
            Language
            <select defaultValue="English">
              <option>English</option>
            </select>
          </label>
          <ThemePreference />
          <Link className="text-link" href="/onboarding">
            Edit preview learning preferences →
          </Link>
        </details>
        <section className="ref-settings-section">
          <h2>Notifications</h2>
          <NotificationPreference />
          <p className="ref-caption">
            Account and security emails will be configured with real
            authentication. No emails are sent from this preview.
          </p>
        </section>
        <details className="ref-settings-section">
          <summary>Privacy & Security</summary>
          <p>
            Demo notes and guest activity stay in this browser. The preview has
            no signed-in account or server-side profile.
          </p>
        </details>
        <button
          className="text-button"
          onClick={() =>
            setMessage("No account exists to delete in this design preview.")
          }
        >
          Delete Account
        </button>
        <p role="status">{message}</p>
      </div>
    </>
  );
}
function Admin() {
  const [section, setSection] = useState("");
  const [title, setTitle] = useState("Loops in Python");
  const [message, setMessage] = useState("");
  return (
    <>
      <h1>Admin Dashboard (V1)</h1>
      <h2>Content Management</h2>
      <div className="ref-admin-grid">
        {[
          ["Courses", "file", "blue", "Add / Edit / Publish"],
          ["Topics", "book", "violet", "Manage topics"],
          ["Lessons", "file", "teal", "Create lessons"],
          ["Activities", "play", "orange", "Add game questions"],
        ].map(([name, kind, tone, description]) => (
          <button
            className="ref-card"
            key={name}
            onClick={() => {
              setSection(name!);
              setMessage("");
            }}
          >
            <Icon kind={kind!} tone={tone!} />
            <div>
              <strong>{name}</strong>
              <p>{description}</p>
            </div>
          </button>
        ))}
      </div>
      {section && (
        <form
          className="ref-card ref-note-editor"
          onSubmit={(event) => {
            event.preventDefault();
            setMessage(`${section} change saved in this preview session only.`);
          }}
        >
          <h2>{section} editor · preview only</h2>
          <label htmlFor="admin-title">Content title</label>
          <input
            id="admin-title"
            maxLength={80}
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <div className="ref-two-actions">
            <button className="button">Save Preview</button>
            <button
              type="button"
              className="button button-secondary"
              onClick={(event) => {
                if (!event.currentTarget.form?.reportValidity()) return;
                setMessage(
                  "Published in the preview only. No live content was changed.",
                );
              }}
            >
              Publish Preview
            </button>
          </div>
          <p role="status">{message}</p>
        </form>
      )}
      <h2>Analytics</h2>
      <Stats
        values={[
          ["1,248", "Total Users · demo", "blue"],
          ["342", "Active Users · demo", "violet"],
          ["3,420", "Topics Completed · demo", "blue"],
          ["12,560", "Games Played · demo", "orange"],
        ]}
      />
      <p className="ref-caption">
        This is an illustrative authoring screen. It has no admin permissions or
        publishing backend.
      </p>
    </>
  );
}
export function Preview({ screen }: { screen: PreviewScreen }) {
  let content: ReactNode;
  switch (screen) {
    case "dashboard":
      content = <Dashboard />;
      break;
    case "courses":
      content = <Courses />;
      break;
    case "course":
      content = <Course />;
      break;
    case "topic":
      content = <LoopLesson mode="preview" />;
      break;
    case "game":
      content = <LoopLesson mode="preview" initialView="play" />;
      break;
    case "feedback":
      content = <Feedback />;
      break;
    case "completion":
      content = <Completion />;
      break;
    case "recall":
      content = <LoopLesson mode="preview" initialView="recall" />;
      break;
    case "notes":
      content = <Notes />;
      break;
    case "progress":
      content = <LearningProgress />;
      break;
    case "calendar":
      content = <Calendar />;
      break;
    case "calculator":
      content = <Calculator />;
      break;
    case "settings":
      content = <Settings />;
      break;
    case "admin":
      content = <Admin />;
      break;
    case "mobile":
      content = (
        <div className="ref-phone">
          <div className="ref-heading-line">
            <Brand />
            <span aria-hidden="true">☰</span>
          </div>
          <Dashboard />
        </div>
      );
      break;
  }
  return <PreviewFrame screen={screen}>{content}</PreviewFrame>;
}
