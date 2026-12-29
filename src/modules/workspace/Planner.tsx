"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "@/modules/account/AppLink";
import { useLearningSummary } from "./LearningPanels";
import {
  createPlannerStore,
  dueTasks,
  type PlannedTask,
} from "./planner-store";
function usePlanner() {
  const [store] = useState(createPlannerStore);
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  useEffect(() => store.hydrate(), [store]);
  return { store, ...snapshot };
}
export function NotificationPreference() {
  const { store, record, status } = usePlanner();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  return (
    <>
      <label>
        Learning Reminders (Off by default)
        <input
          type="checkbox"
          role="switch"
          checked={record.enabled}
          disabled={pending || (status !== "saved" && !record.enabled)}
          onChange={async (e) => {
            if (!e.target.checked) {
              store.update((r) => ({ ...r, enabled: false }));
              setMessage(
                "Browser notifications are off. Your calendar tasks are retained.",
              );
              return;
            }
            if (!("Notification" in window)) {
              setMessage(
                "Browser notifications are unavailable here. Due tasks are still shown inside LUMO.",
              );
              return;
            }
            setPending(true);
            try {
              const permission = await Notification.requestPermission();
              if (permission === "granted") {
                store.update((r) => ({ ...r, enabled: true }));
                setMessage("Browser reminders enabled while LUMO is open.");
              } else {
                store.update((r) => ({ ...r, enabled: false }));
                setMessage(
                  "Permission was not granted. Due tasks remain visible in LUMO; change your browser permissions to enable notifications.",
                );
              }
            } catch {
              setMessage(
                "Browser notifications could not be enabled. Your tasks remain available.",
              );
            } finally {
              setPending(false);
            }
          }}
        />
      </label>
      <p className="ref-caption" role="status">
        {status === "session"
          ? "Reminders require working browser storage. You can still plan tasks for this session."
          : message ||
            "Notifications need browser permission. In-app reminders work while LUMO is open; closed-app delivery will be connected before launch."}
      </p>
    </>
  );
}
function localDay(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function CalendarPlanner() {
  const { store, record, status, recovered } = usePlanner();
  const learning = useLearningSummary();
  const [agenda, setAgenda] = useState("Upcoming");
  const [agendaLimit, setAgendaLimit] = useState(5);
  const [learningTab, setLearningTab] = useState("In progress");
  const [view, setView] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [selected, setSelected] = useState(() => localDay(new Date()));
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("18:00");
  const [reminder, setReminder] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [deleting, setDeleting] = useState<PlannedTask | null>(null);
  const first = new Date(Date.UTC(view.year, view.month, 1));
  const days = new Date(Date.UTC(view.year, view.month + 1, 0)).getUTCDate();
  const selectedTasks = record.tasks.filter((task) => task.date === selected);
  const today = localDay(new Date());
  const agendaTasks = record.tasks
    .filter((task) =>
      agenda === "Completed"
        ? task.done
        : !task.done &&
          (agenda === "Earlier" ? task.date < today : task.date >= today),
    )
    .sort((a, b) =>
      agenda === "Earlier"
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date),
    );
  const learningTopics = learning.topics.filter((topic) =>
    learningTab === "Finished"
      ? topic.finished
      : topic.started && !topic.finished,
  );
  const nextTopic =
    learning.last &&
    learning.topics.find(
      (topic) =>
        topic.course === learning.last!.course &&
        !topic.finished &&
        topic.chapter > learning.last!.chapter,
    );
  function openDay(date: string) {
    const [year, month] = date.split("-").map(Number);
    setView({ year: year!, month: month! - 1 });
    setSelected(date);
    setEditing(null);
    setTitle("");
    setMessage("");
    requestAnimationFrame(() =>
      document.getElementById("selected-day")?.focus(),
    );
  }
  function move(delta: number) {
    const date = new Date(Date.UTC(view.year, view.month + delta, 1));
    setView({ year: date.getUTCFullYear(), month: date.getUTCMonth() });
    setSelected(date.toISOString().slice(0, 10));
    setEditing(null);
    setMessage("");
  }
  return (
    <>
      <h1>Calendar</h1>
      {status === "loading" ? (
        <p role="status">Opening your planner…</p>
      ) : (
        <>
          <div className="planner-overview">
            <section aria-label="Your agenda">
              <h2>Your agenda</h2>
              <div className="ref-tabs">
                {["Upcoming", "Earlier", "Completed"].map((name) => (
                  <button
                    key={name}
                    aria-pressed={agenda === name}
                    onClick={() => {
                      setAgenda(name);
                      setAgendaLimit(5);
                    }}
                  >
                    {name}
                  </button>
                ))}
              </div>
              {!agendaTasks.length && (
                <p>No {agenda.toLowerCase()} tasks yet.</p>
              )}
              <ul className="planner-agenda">
                {agendaTasks.slice(0, agendaLimit).map((task) => (
                  <li key={task.id}>
                    <button
                      className="text-button"
                      onClick={() => openDay(task.date)}
                    >
                      {task.done ? "✓ " : ""}
                      {task.title}
                      <time dateTime={task.date}>
                        {task.date}
                        {!task.done && task.date < today
                          ? " · Still to do"
                          : ""}
                      </time>
                    </button>
                  </li>
                ))}
              </ul>
              {agendaTasks.length > agendaLimit && (
                <button
                  className="text-button"
                  onClick={() => setAgendaLimit((value) => value + 5)}
                >
                  Show more tasks
                </button>
              )}
            </section>
            <section aria-label="Your learning">
              <h2>Your learning</h2>
              <div className="ref-tabs">
                {["In progress", "Finished"].map((name) => (
                  <button
                    key={name}
                    aria-pressed={learningTab === name}
                    onClick={() => setLearningTab(name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <p className="ref-caption">
                Saved topic progress, across all dates.
              </p>
              {learning.status === "loading" ? (
                <p role="status">Reading your learning progress…</p>
              ) : learning.status === "session" ? (
                <p role="status">
                  Saved learning is unavailable because browser storage is
                  blocked.
                </p>
              ) : (
                <>
                  {!learningTopics.length && (
                    <p>No {learningTab.toLowerCase()} topics yet.</p>
                  )}
                  <ul className="learning-recap">
                    {learningTopics.slice(0, 4).map((topic) => (
                      <li key={`${topic.course}-${topic.topic}`}>
                        <Link href={topic.href}>
                          {topic.subject} · {topic.title}
                        </Link>
                        <small>
                          {topic.finished ? "Topic path finished" : topic.stage}
                        </small>
                      </li>
                    ))}
                  </ul>
                  {learningTopics.length > 4 && (
                    <Link href="/preview/progress">
                      See all {learningTopics.length} topics →
                    </Link>
                  )}
                </>
              )}
              {nextTopic && (
                <div>
                  <h3>Up next in {nextTopic.subject}</h3>
                  <p>{nextTopic.title}</p>
                  <button
                    className="text-button"
                    onClick={() => {
                      setTitle(
                        `Learn ${nextTopic.subject}: ${nextTopic.title}`.slice(
                          0,
                          120,
                        ),
                      );
                      setEditing(null);
                      document.getElementById("task-title")?.focus();
                    }}
                  >
                    Plan this topic →
                  </button>
                </div>
              )}
              {!learning.last && (
                <Link href="/preview/programming">Find your first topic →</Link>
              )}
            </section>
          </div>
          <section className="ref-card planner-month">
            <div className="ref-heading-line">
              <button
                className="text-button"
                aria-label="Previous month"
                onClick={() => move(-1)}
              >
                ‹
              </button>
              <h2>
                {first.toLocaleDateString("en", {
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </h2>
              <button
                className="text-button"
                aria-label="Next month"
                onClick={() => move(1)}
              >
                ›
              </button>
              <button
                className="text-button"
                onClick={() => {
                  const now = new Date();
                  setView({ year: now.getFullYear(), month: now.getMonth() });
                  setSelected(localDay(now));
                }}
              >
                Today
              </button>
            </div>
            <div className="ref-calendar-grid application-calendar">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <strong key={day}>{day}</strong>
              ))}
              {Array.from({ length: first.getUTCDay() }, (_, i) => (
                <span key={`blank-${i}`} />
              ))}
              {Array.from({ length: days }, (_, i) => {
                const date = `${view.year}-${String(view.month + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
                return (
                  <button
                    key={date}
                    aria-label={`Select ${date}`}
                    aria-pressed={date === selected}
                    data-completed={
                      record.tasks.some(
                        (task) => task.date === date && task.done,
                      ) || undefined
                    }
                    onClick={() => {
                      setSelected(date);
                      setEditing(null);
                      setTitle("");
                      setMessage("");
                    }}
                  >
                    {i + 1}
                    {record.tasks.some(
                      (task) => task.date === date && !task.done,
                    ) && <span className="ref-activity-dot" />}
                  </button>
                );
              })}
            </div>
            <h2 id="selected-day" tabIndex={-1}>
              Tasks on <time dateTime={selected}>{selected}</time>
            </h2>
            {!selectedTasks.length && (
              <p>
                No tasks scheduled. Add something you want to learn or finish.
              </p>
            )}
            <ul className="application-task-list">
              {selectedTasks.map((task) => (
                <li key={task.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={(e) =>
                        store.update((r) => ({
                          ...r,
                          tasks: r.tasks.map((t) =>
                            t.id === task.id
                              ? { ...t, done: e.target.checked }
                              : t,
                          ),
                        }))
                      }
                    />
                    <span className={task.done ? "task-complete" : ""}>
                      {task.title}
                    </span>
                  </label>
                  <p>
                    {task.remindAt !== null
                      ? `Reminder: ${new Date(task.remindAt).toLocaleTimeString("en", { hour: "2-digit", minute: "2-digit" })}${task.notified ? " · Delivered in LUMO" : ""}`
                      : "No reminder"}
                  </p>
                  <div className="application-actions">
                    <button
                      className="text-button"
                      onClick={() => {
                        setEditing(task.id);
                        setTitle(task.title);
                        setReminder(task.remindAt !== null);
                        if (task.remindAt !== null) {
                          const date = new Date(task.remindAt);
                          setTime(
                            `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`,
                          );
                        }
                        setMessage("");
                      }}
                    >
                      Edit {task.title}
                    </button>
                    <button
                      className="text-button"
                      onClick={() => setDeleting(task)}
                    >
                      Delete {task.title}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <form
            id="plan-task"
            className="ref-card application-task-form"
            onSubmit={(event) => {
              event.preventDefault();
              const clean = title.trim();
              if (!clean) {
                setMessage("Please enter a task title.");
                return;
              }
              const at = reminder
                ? new Date(`${selected}T${time}:00`).getTime()
                : null;
              if (at !== null && status !== "saved") {
                setMessage(
                  "Reminders require browser storage. Turn off the reminder to keep this task for the current session.",
                );
                return;
              }
              if (at !== null && (!Number.isFinite(at) || at <= Date.now())) {
                setMessage("Choose a reminder time in the future.");
                return;
              }
              if (!editing && record.tasks.length >= 100) {
                setMessage(
                  "You have reached 100 tasks. Remove an old task before adding another.",
                );
                return;
              }
              const task: PlannedTask = {
                id: editing ?? crypto.randomUUID(),
                title: clean,
                date: selected,
                remindAt: at,
                done: editing
                  ? (record.tasks.find((t) => t.id === editing)?.done ?? false)
                  : false,
                notified: false,
              };
              store.update((r) => ({
                ...r,
                tasks: editing
                  ? r.tasks.map((t) => (t.id === editing ? task : t))
                  : [...r.tasks, task],
              }));
              setTitle("");
              setEditing(null);
              setMessage(
                store.getSnapshot().status === "saved"
                  ? "Task saved. Reminder times use this device’s timezone."
                  : "Task kept for this session only. Browser storage is unavailable.",
              );
            }}
          >
            <h2>{editing ? "Edit planned task" : "Plan a task"}</h2>
            <p>Selected date: {selected}</p>
            <label htmlFor="task-title">Task title</label>
            <input
              id="task-title"
              required
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Review Java collections"
            />
            <label className="application-inline-label">
              <input
                type="checkbox"
                checked={reminder}
                disabled={status !== "saved" && !reminder}
                onChange={(e) => setReminder(e.target.checked)}
              />
              Remind me at a time
            </label>
            {reminder && (
              <>
                <label htmlFor="task-time">Reminder time</label>
                <input
                  id="task-time"
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </>
            )}
            <div className="application-actions">
              <button className="button">
                {editing ? "Save task changes" : "Add task"}
              </button>
              {editing && (
                <button
                  className="text-button"
                  type="button"
                  onClick={() => {
                    setEditing(null);
                    setTitle("");
                  }}
                >
                  Cancel editing
                </button>
              )}
            </div>
            <p role="status">{message}</p>
          </form>
          <section className="ref-card">
            <h2>Reminder delivery</h2>
            <NotificationPreference />
            <p className="ref-caption">
              {status === "saved"
                ? "Your study plan · Up to 100 tasks."
                : "Session only — tasks will be lost after a reload because storage is unavailable."}{" "}
              Reminders appear while the app is open. Background delivery is not
              available.
            </p>
            {recovered && (
              <p role="status">
                Unreadable planner data could not be loaded. New tasks can be
                saved as a fresh planner.
              </p>
            )}
          </section>
          {deleting && (
            <section className="ref-card" role="alert">
              <h2>Delete this planned task?</h2>
              <p>{deleting.title}</p>
              <div className="application-actions">
                <button
                  className="button"
                  onClick={() => {
                    store.update((r) => ({
                      ...r,
                      tasks: r.tasks.filter((task) => task.id !== deleting.id),
                    }));
                    if (editing === deleting.id) {
                      setEditing(null);
                      setTitle("");
                    }
                    setDeleting(null);
                  }}
                >
                  Confirm task deletion
                </button>
                <button
                  className="text-button"
                  onClick={() => setDeleting(null)}
                >
                  Cancel deletion
                </button>
              </div>
            </section>
          )}
        </>
      )}
    </>
  );
}
export function PlannerNotifications() {
  const { store, record, status } = usePlanner();
  const [alerts, setAlerts] = useState<PlannedTask[]>([]);
  const [warningDismissed, setWarningDismissed] = useState(false);
  useEffect(() => {
    if (status !== "saved") return;
    let stopped = false;
    async function check() {
      const deliver = () => {
        if (stopped) return;
        store.hydrate();
        if (store.getSnapshot().status !== "saved") return;
        const latest = store.getSnapshot().record;
        const due = dueTasks(latest, Date.now());
        if (!due.length) return;
        store.update((r) => ({
          ...r,
          tasks: r.tasks.map((task) =>
            due.some((t) => t.id === task.id)
              ? { ...task, notified: true }
              : task,
          ),
        }));
        // A persisted delivery marker is required to avoid repeated reminders
        // when reads work but storage writes fail (for example, quota exhaustion).
        if (store.getSnapshot().status !== "saved") return;
        setAlerts((current) =>
          [
            ...current,
            ...due.filter((t) => !current.some((a) => a.id === t.id)),
          ].slice(-10),
        );
        if (
          latest.enabled &&
          "Notification" in window &&
          Notification.permission === "granted"
        )
          for (const task of due) {
            try {
              new Notification("LUMO learning reminder", {
                body: task.title,
                tag: `lumo-task-${task.id}`,
              });
            } catch {
              /* In-app alerts remain available when native delivery is unsupported. */
            }
          }
      };
      if (navigator.locks) {
        try {
          await navigator.locks.request(
            "lumo-planner-reminders",
            { ifAvailable: true },
            (lock) => {
              if (lock) deliver();
            },
          );
        } catch {
          deliver();
        }
      } else deliver();
    }
    void check();
    const timer = setInterval(() => void check(), 15000);
    window.addEventListener("focus", check);
    window.addEventListener("lumo:planner-updated", check);
    return () => {
      stopped = true;
      clearInterval(timer);
      window.removeEventListener("focus", check);
      window.removeEventListener("lumo:planner-updated", check);
    };
  }, [store, status]);
  if (
    status === "session" &&
    !warningDismissed &&
    record.tasks.some((task) => !task.done && task.remindAt !== null)
  )
    return (
      <aside
        className="application-reminders"
        aria-label="Reminder storage status"
      >
        <p role="status">
          Reminders are paused because LUMO could not save their delivery
          status. Free browser storage and reload to retry.
        </p>
        <Link href="/preview/calendar">Open calendar →</Link>
        <button
          className="text-button"
          onClick={() => setWarningDismissed(true)}
        >
          Dismiss storage warning
        </button>
      </aside>
    );
  return alerts.length ? (
    <aside className="application-reminders" aria-label="Learning reminders">
      <h2>Learning reminders</h2>
      <ul>
        {alerts.map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong>
            <button
              className="text-button"
              aria-label={`Dismiss reminder: ${task.title}`}
              onClick={() =>
                setAlerts((current) => current.filter((t) => t.id !== task.id))
              }
            >
              Dismiss
            </button>
          </li>
        ))}
      </ul>
      <Link href="/preview/calendar">Open calendar →</Link>
    </aside>
  ) : null;
}
