import { isRecord } from "../activities/schema";
import { evaluatePrediction, validResponse } from "../activities/evaluate";
import { activityById, requiredActivities, topicVersion } from "./content";

export const storageKey = "lumo.guest.python-for-each.v1";
export type Evidence = {
  attempts: number;
  hints: number;
  explained: boolean;
  first: string[] | null;
  firstSupported: boolean;
  last: string[] | null;
  successful: string[] | null;
  reviewed: boolean;
};
export type GuestRecord = {
  version: 1;
  topicVersion: number;
  stage: number;
  learned: boolean;
  evidence: Record<string, Evidence>;
};
export const freshRecord = (): GuestRecord => ({
  version: 1,
  topicVersion,
  stage: 0,
  learned: false,
  evidence: {},
});
export const freshEvidence = (): Evidence => ({
  attempts: 0,
  hints: 0,
  explained: false,
  first: null,
  firstSupported: false,
  last: null,
  successful: null,
  reviewed: false,
});
export function evidenceLabel(id: string, evidence?: Evidence) {
  const activity = activityById(id);
  if (!activity || !evidence) return "Not yet reviewed";
  if (
    evidence.first &&
    !evidence.firstSupported &&
    evaluatePrediction(activity, evidence.first).correct
  )
    return "Independent first response";
  if (
    evidence.successful &&
    evaluatePrediction(activity, evidence.successful).correct
  )
    return "Correct with support or retry";
  return evidence.reviewed ? "Reviewed with explanation" : "In progress";
}
export function support(
  record: GuestRecord,
  id: string,
  hint?: number,
): GuestRecord {
  const previous = record.evidence[id] ?? freshEvidence();
  return {
    ...record,
    evidence: {
      ...record.evidence,
      [id]: {
        ...previous,
        hints:
          hint === undefined ? previous.hints : Math.max(previous.hints, hint),
        explained: previous.explained || hint === undefined,
      },
    },
  };
}
export function attempt(
  record: GuestRecord,
  id: string,
  response: string[],
): GuestRecord {
  const activity = activityById(id);
  if (!activity || !validResponse(activity, response))
    throw new Error("Invalid response");
  const previous = record.evidence[id] ?? freshEvidence();
  return {
    ...record,
    evidence: {
      ...record.evidence,
      [id]: {
        ...previous,
        attempts: Math.min(999999, previous.attempts + 1),
        first: previous.first ?? [...response],
        firstSupported:
          previous.first === null
            ? previous.hints > 0 || previous.explained
            : previous.firstSupported,
        last: [...response],
        successful: evaluatePrediction(activity, response).correct
          ? [...response]
          : previous.successful,
      },
    },
  };
}
export function review(record: GuestRecord, id: string): GuestRecord {
  const previous = record.evidence[id] ?? freshEvidence();
  if (!previous.explained || previous.last === null) return record;
  return {
    ...record,
    evidence: { ...record.evidence, [id]: { ...previous, reviewed: true } },
  };
}
export function completed(record: GuestRecord) {
  return (
    record.learned &&
    requiredActivities.every((a) => record.evidence[a.id]?.reviewed)
  );
}
export function furthestStage(record: GuestRecord) {
  if (!record.learned) return 0;
  const missing = requiredActivities.findIndex(
    (a) => !record.evidence[a.id]?.reviewed,
  );
  return missing < 0 ? 7 : missing + 1;
}
export function move(record: GuestRecord, stage: number) {
  return {
    ...record,
    stage: Math.max(0, Math.min(stage, furthestStage(record))),
  };
}
/** Local data is untrusted. Bound its size and reconstruct only known fields. */
export function parseRecord(raw: string): GuestRecord {
  if (raw.length > 16000) throw new Error("Oversized record");
  const value: unknown = JSON.parse(raw);
  if (
    !isRecord(value) ||
    value.version !== 1 ||
    value.topicVersion !== topicVersion ||
    typeof value.learned !== "boolean" ||
    !Number.isInteger(value.stage) ||
    Number(value.stage) < 0 ||
    Number(value.stage) > 7 ||
    !isRecord(value.evidence) ||
    Object.keys(value.evidence).length > 6
  )
    throw new Error("Unsupported record");
  const record = freshRecord();
  record.learned = value.learned;
  for (const [id, entry] of Object.entries(value.evidence)) {
    const activity = activityById(id);
    if (
      !activity ||
      !isRecord(entry) ||
      !Number.isInteger(entry.attempts) ||
      Number(entry.attempts) < 0 ||
      Number(entry.attempts) > 999999 ||
      !Number.isInteger(entry.hints) ||
      Number(entry.hints) < 0 ||
      Number(entry.hints) > 2 ||
      typeof entry.explained !== "boolean" ||
      typeof entry.firstSupported !== "boolean" ||
      typeof entry.reviewed !== "boolean" ||
      !(entry.first === null || validResponse(activity, entry.first)) ||
      !(entry.last === null || validResponse(activity, entry.last)) ||
      !(
        entry.successful === null ||
        (validResponse(activity, entry.successful) &&
          evaluatePrediction(activity, entry.successful).correct)
      )
    )
      throw new Error("Invalid evidence");
    if (
      (entry.attempts === 0) !== (entry.first === null) ||
      (entry.first === null) !== (entry.last === null) ||
      (entry.reviewed && (!entry.explained || entry.last === null)) ||
      (entry.first === null && entry.successful !== null)
    )
      throw new Error("Inconsistent evidence");
    record.evidence[id] = {
      attempts: Number(entry.attempts),
      hints: Number(entry.hints),
      explained: entry.explained,
      firstSupported: entry.firstSupported,
      first: entry.first as string[] | null,
      last: entry.last as string[] | null,
      successful: entry.successful as string[] | null,
      reviewed: entry.reviewed,
    };
  }
  record.stage = Math.min(Number(value.stage), furthestStage(record));
  return record;
}

export type StorageStatus =
  "loading" | "new" | "saved" | "unavailable" | "recovered";
export function createGuestStore() {
  let snapshot = { record: freshRecord(), status: "loading" as StorageStatus };
  const serverSnapshot = snapshot;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((listener) => listener());
  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => serverSnapshot,
    hydrate() {
      if (snapshot.status !== "loading") return;
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (!raw) snapshot = { record: freshRecord(), status: "new" };
        else {
          try {
            snapshot = { record: parseRecord(raw), status: "saved" };
          } catch {
            snapshot = { record: freshRecord(), status: "recovered" };
          }
        }
      } catch {
        snapshot = { record: freshRecord(), status: "unavailable" };
      }
      emit();
    },
    update(transform: (record: GuestRecord) => GuestRecord) {
      const record = transform(snapshot.record);
      let status: StorageStatus = "saved";
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(record));
      } catch {
        status = "unavailable";
      }
      snapshot = { record, status };
      emit();
    },
    reset() {
      let status: StorageStatus = "new";
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        status = "unavailable";
      }
      snapshot = { record: freshRecord(), status };
      emit();
    },
  };
}
