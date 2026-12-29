import { learnerStorage, isAccountPath } from "@/modules/account/storage";
import { announceWorkspaceChange } from "../workspace/events";
export type LessonProgress = {
  version: 1;
  overview: boolean;
  stage: number;
  games: boolean[];
  quiz: boolean[];
  notes: string;
  drafts: string[];
  coding: ("pending" | "reviewed" | "skipped")[];
};
export function freshProgress(): LessonProgress {
  return {
    version: 1,
    overview: false,
    stage: 0,
    games: [false, false, false],
    quiz: [false, false],
    notes: "",
    drafts: ["", ""],
    coding: ["pending", "pending"],
  };
}
export function availableStage(record: LessonProgress) {
  if (!record.overview) return 0;
  if (!record.games.every(Boolean)) return 1;
  if (!record.quiz.every(Boolean)) return 3;
  if (record.coding.some((result) => result === "pending")) return 4;
  return 5;
}
export function parseProgress(raw: string | null): LessonProgress {
  const clean = freshProgress();
  if (!raw) return clean;
  // JSON escaping can expand each bounded text character to six characters.
  if (raw.length > 64000) throw new Error("Record too large");
  const data: unknown = JSON.parse(raw);
  if (
    !data ||
    typeof data !== "object" ||
    !("version" in data) ||
    data.version !== 1
  )
    throw new Error("Invalid version");
  const value = data as Record<string, unknown>;
  clean.overview = value.overview === true;
  const flags = (items: unknown, count: number) =>
    Array.from(
      { length: count },
      (_, i) => Array.isArray(items) && items[i] === true,
    );
  clean.games = clean.overview ? flags(value.games, 3) : clean.games;
  clean.quiz = clean.games.every(Boolean) ? flags(value.quiz, 2) : clean.quiz;
  clean.notes =
    typeof value.notes === "string" ? value.notes.slice(0, 4000) : "";
  clean.drafts = Array.from({ length: 2 }, (_, i) =>
    Array.isArray(value.drafts) && typeof value.drafts[i] === "string"
      ? value.drafts[i].slice(0, 3000)
      : "",
  );
  if (clean.quiz.every(Boolean) && Array.isArray(value.coding)) {
    clean.coding = [0, 1].map((i) =>
      value.coding instanceof Array && value.coding[i] === "skipped"
        ? "skipped"
        : value.coding instanceof Array &&
            value.coding[i] === "reviewed" &&
            clean.drafts[i]?.trim()
          ? "reviewed"
          : "pending",
    );
  }
  clean.stage =
    typeof value.stage === "number" && Number.isInteger(value.stage)
      ? Math.max(0, Math.min(value.stage, availableStage(clean)))
      : 0;
  return clean;
}
type Snapshot = {
  record: LessonProgress;
  status: "loading" | "saved" | "session";
  recovered: boolean;
};
export function createLessonStore(slug: string, course = "python") {
  const key = `lumo.lesson.${course}.${slug}.v1`;
  const initial: Snapshot = {
    record: freshProgress(),
    status: "loading",
    recovered: false,
  };
  let snapshot = initial;
  let hydrated = false;
  const listeners = new Set<() => void>();
  function emit() {
    listeners.forEach((listener) => listener());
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
      let record = freshProgress();
      let recovered = false;
      try {
        const raw = learnerStorage.getItem(key);
        try {
          record = parseProgress(raw);
        } catch {
          recovered = true;
        }
        // Reading storage does not prove it can be written. Save before reporting success.
        learnerStorage.setItem(key, JSON.stringify(record));
        snapshot = { record, status: "saved", recovered };
      } catch {
        snapshot = {
          record,
          status: "session",
          recovered,
        };
      }
      emit();
      announceWorkspaceChange();
    },
    update(change: (record: LessonProgress) => LessonProgress) {
      const record = change(snapshot.record);
      let status: Snapshot["status"];
      try {
        learnerStorage.setItem(key, JSON.stringify(record));
        status = "saved";
      } catch {
        status = "session";
      }
      snapshot = { ...snapshot, record, status };
      emit();
      announceWorkspaceChange();
    },
    reset() {
      let status: Snapshot["status"] = "saved";
      try {
        // Keep the cloud document/revision so a reset cannot restart its counter
        // and make an older tab look current after the record is recreated.
        if (isAccountPath())
          learnerStorage.setItem(key, JSON.stringify(freshProgress()));
        else learnerStorage.removeItem(key);
      } catch {
        status = "session";
      }
      snapshot = { record: freshProgress(), status, recovered: false };
      emit();
      announceWorkspaceChange();
    },
  };
}
