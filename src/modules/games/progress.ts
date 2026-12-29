import { learnerStorage } from "@/modules/account/storage";
import { announceWorkspaceChange } from "../workspace/events";
export type GameProgress = { version: 1; completed: boolean[] };
export function freshGameProgress(): GameProgress {
  return { version: 1, completed: [false, false, false] };
}
export function parseGameProgress(raw: string | null): GameProgress {
  if (!raw) return freshGameProgress();
  if (raw.length > 1024) throw new Error("Game record too large");
  const value: unknown = JSON.parse(raw);
  if (
    !value ||
    typeof value !== "object" ||
    !("version" in value) ||
    value.version !== 1 ||
    !("completed" in value) ||
    !Array.isArray(value.completed) ||
    value.completed.length !== 3 ||
    value.completed.some((item) => typeof item !== "boolean")
  )
    throw new Error("Invalid game progress");
  return { version: 1, completed: [...value.completed] };
}
type Snapshot = {
  record: GameProgress;
  status: "loading" | "saved" | "session";
  recovered: boolean;
};
export function createGameStore(topic: string, course = "python") {
  const key = `lumo.games.${course}.${topic}.v1`;
  const initial: Snapshot = {
    record: freshGameProgress(),
    status: "loading",
    recovered: false,
  };
  let snapshot = initial;
  let hydrated = false;
  const listeners = new Set<() => void>();
  function publish(record: GameProgress, recovered = snapshot.recovered) {
    let status: Snapshot["status"] = "saved";
    try {
      learnerStorage.setItem(key, JSON.stringify(record));
    } catch {
      status = "session";
    }
    snapshot = { record, status, recovered };
    listeners.forEach((listener) => listener());
    announceWorkspaceChange();
  }
  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    hydrate() {
      if (hydrated) return;
      hydrated = true;
      let record = freshGameProgress();
      let recovered = false;
      try {
        const raw = learnerStorage.getItem(key);
        try {
          record = parseGameProgress(raw);
        } catch {
          recovered = true;
        }
      } catch {
        snapshot = { record, status: "session", recovered: false };
        listeners.forEach((listener) => listener());
        return;
      }
      publish(record, recovered);
    },
    setPassed(index: number, passed: boolean) {
      if (!hydrated || !Number.isInteger(index) || index < 0 || index > 2)
        return;
      publish({
        version: 1,
        completed: snapshot.record.completed.map((value, i) =>
          i === index ? passed : value,
        ),
      });
    },
  };
}
