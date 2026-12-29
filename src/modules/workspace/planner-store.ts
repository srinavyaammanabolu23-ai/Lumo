import { learnerStorage } from "@/modules/account/storage";
export type PlannedTask = {
  id: string;
  title: string;
  date: string;
  remindAt: number | null;
  done: boolean;
  notified: boolean;
};
export type PlannerRecord = {
  version: 1;
  enabled: boolean;
  tasks: PlannedTask[];
};
export function freshPlanner(): PlannerRecord {
  return { version: 1, enabled: false, tasks: [] };
}
export function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}
export function parsePlanner(raw: string | null): PlannerRecord {
  if (!raw) return freshPlanner();
  if (raw.length > 50000) throw new Error("Planner record too large");
  const value: unknown = JSON.parse(raw);
  if (
    !value ||
    typeof value !== "object" ||
    !("version" in value) ||
    value.version !== 1 ||
    !("tasks" in value) ||
    !Array.isArray(value.tasks) ||
    value.tasks.length > 100
  )
    throw new Error("Invalid planner");
  const tasks = value.tasks.map((task: unknown): PlannedTask => {
    if (!task || typeof task !== "object") throw new Error("Invalid task");
    const t = task as Record<string, unknown>;
    if (
      typeof t.id !== "string" ||
      !t.id.trim() ||
      t.id.length > 80 ||
      typeof t.title !== "string" ||
      !t.title.trim() ||
      t.title.length > 120 ||
      typeof t.date !== "string" ||
      !validDate(t.date) ||
      !(
        t.remindAt === null ||
        (typeof t.remindAt === "number" &&
          Number.isFinite(t.remindAt) &&
          t.remindAt >= 0 &&
          t.remindAt <= 8640000000000000)
      )
    )
      throw new Error("Invalid task fields");
    return {
      id: t.id,
      title: t.title.trim(),
      date: t.date,
      remindAt: t.remindAt,
      done: t.done === true,
      notified: t.notified === true,
    };
  });
  if (new Set(tasks.map((t) => t.id)).size !== tasks.length)
    throw new Error("Duplicate task IDs");
  return {
    version: 1,
    enabled: "enabled" in value && value.enabled === true,
    tasks,
  };
}
export function dueTasks(record: PlannerRecord, now: number) {
  return record.tasks.filter(
    (task) =>
      !task.done &&
      !task.notified &&
      task.remindAt !== null &&
      task.remindAt <= now,
  );
}
const initial = {
  record: freshPlanner(),
  status: "loading" as "loading" | "saved" | "session",
  recovered: false,
};
export function createPlannerStore() {
  let snapshot = initial;
  const listeners = new Set<() => void>();
  function emit() {
    listeners.forEach((listener) => listener());
  }
  function refresh() {
    try {
      let record = freshPlanner();
      let recovered = snapshot.recovered;
      const raw = learnerStorage.getItem("lumo.planner.v1");
      try {
        record = parsePlanner(raw);
      } catch {
        recovered = true;
      }
      snapshot = { record, status: "saved", recovered };
    } catch {
      snapshot = { ...snapshot, status: "session" };
    }
    emit();
  }
  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      window.addEventListener("lumo:planner-updated", refresh);
      window.addEventListener("storage", refresh);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("lumo:planner-updated", refresh);
        window.removeEventListener("storage", refresh);
      };
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    hydrate: refresh,
    update(change: (record: PlannerRecord) => PlannerRecord) {
      const record = change(snapshot.record);
      let status: "saved" | "session" = "saved";
      try {
        learnerStorage.setItem("lumo.planner.v1", JSON.stringify(record));
      } catch {
        status = "session";
      }
      snapshot = { record, status, recovered: snapshot.recovered };
      emit();
      if (status === "saved")
        window.dispatchEvent(new Event("lumo:planner-updated"));
    },
  };
}
