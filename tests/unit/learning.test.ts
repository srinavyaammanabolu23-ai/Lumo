import { describe, expect, it, vi, afterEach } from "vitest";
import { evaluatePrediction } from "../../src/modules/activities/evaluate";
import { validateActivity } from "../../src/modules/activities/schema";
import {
  topicActivities,
  requiredActivities,
} from "../../src/modules/learning/content";
import {
  attempt,
  completed,
  createGuestStore,
  evidenceLabel,
  freshRecord,
  move,
  parseRecord,
  review,
  storageKey,
  support,
} from "../../src/modules/learning/record";

describe("content and evaluation", () => {
  it("round trips every activity as JSON, with five required and one optional", () => {
    expect(requiredActivities).toHaveLength(5);
    expect(topicActivities).toHaveLength(6);
    for (const activity of topicActivities)
      expect(validateActivity(JSON.parse(JSON.stringify(activity)))).toEqual(
        activity,
      );
  });
  it("preserves order and duplicate occurrences, and handles an empty collection", () => {
    const change = topicActivities[2]!;
    expect(evaluatePrediction(change, ["moon", "sun", "star"]).correct).toBe(
      false,
    );
    expect(
      evaluatePrediction(change, ["moon", "sun", "star", "sun"]).correct,
    ).toBe(false);
    expect(evaluatePrediction(change, change.expected).correct).toBe(true);
    expect(evaluatePrediction(topicActivities[4]!, []).correct).toBe(true);
    expect(evaluatePrediction(topicActivities[4]!, ["error"]).correct).toBe(
      false,
    );
  });
  it("works with a non-Python activity without changing the engine contract", () => {
    const fixture = validateActivity({
      ...topicActivities[1],
      id: "library-return",
      title: "Return library books",
      action: "Scan the book",
      tokens: [
        { id: "a", label: "Atlas", symbol: "A", tone: "blue" },
        { id: "b", label: "Biography", symbol: "B", tone: "sage" },
      ],
      collection: ["b", "a"],
      results: ["b", "a"],
      choices: ["a", "b"],
      expected: ["b", "a"],
    });
    expect(evaluatePrediction(fixture, ["b", "a"]).correct).toBe(true);
    expect(evaluatePrediction(fixture, ["a", "b"]).correct).toBe(false);
  });
  it.each([
    { expected: ["unknown"] },
    { collection: ["book"] },
    { version: 0 },
    { render: () => "unsafe" },
    { hints: ["one"] },
    { tokens: [] },
    { processed: 99 },
  ])("rejects malformed authored data: %j", (override) => {
    expect(() =>
      validateActivity({ ...topicActivities[0], ...override }),
    ).toThrow();
  });
  it("rejects unknown, oversized and malformed answers", () => {
    expect(() => evaluatePrediction(topicActivities[0]!, [])).toThrow();
    expect(() =>
      evaluatePrediction(topicActivities[1]!, ["unknown"]),
    ).toThrow();
    expect(() =>
      evaluatePrediction(topicActivities[1]!, Array(9).fill("tea")),
    ).toThrow();
  });
});
describe("learning evidence and gates", () => {
  it("retains supported success even after another wrong retry", () => {
    let record = support(freshRecord(), "next-item", 1);
    record = attempt(record, "next-item", ["mug"]);
    record = attempt(record, "next-item", ["plant"]);
    expect(
      evidenceLabel(
        "next-item",
        parseRecord(JSON.stringify(record)).evidence["next-item"],
      ),
    ).toBe("Correct with support or retry");
  });
  it("preserves an independent first correct response after explanation and retries", () => {
    let record = attempt(freshRecord(), "next-item", ["mug"]);
    record = review(support(record, "next-item"), "next-item");
    record = attempt(record, "next-item", ["book"]);
    expect(
      evidenceLabel(
        "next-item",
        parseRecord(JSON.stringify(record)).evidence["next-item"],
      ),
    ).toBe("Independent first response");
  });
  it("does not promote a wrong first response to independent on retry or reload", () => {
    let record = attempt(freshRecord(), "next-item", ["plant"]);
    record = parseRecord(JSON.stringify(record));
    record = attempt(record, "next-item", ["mug"]);
    expect(evidenceLabel("next-item", record.evidence["next-item"])).toBe(
      "Correct with support or retry",
    );
  });
  it.each(["hint", "explanation"])(
    "persists %s use before a response",
    (kind) => {
      let record = support(
        freshRecord(),
        "next-item",
        kind === "hint" ? 1 : undefined,
      );
      record = attempt(parseRecord(JSON.stringify(record)), "next-item", [
        "mug",
      ]);
      expect(record.evidence["next-item"]?.firstSupported).toBe(true);
      expect(evidenceLabel("next-item", record.evidence["next-item"])).toBe(
        "Correct with support or retry",
      );
    },
  );
  it("requires a response and explanation before marking reviewed", () => {
    expect(
      review(support(freshRecord(), "next-item"), "next-item").evidence[
        "next-item"
      ]?.reviewed,
    ).toBe(false);
    expect(move(freshRecord(), 7).stage).toBe(0);
  });
  it("allows completion with optional application skipped", () => {
    let record = { ...freshRecord(), learned: true };
    for (const a of requiredActivities)
      record = review(support(attempt(record, a.id, a.expected), a.id), a.id);
    expect(completed(record)).toBe(true);
    expect(move(record, 7).stage).toBe(7);
    expect(record.evidence["practice-removal"]).toBeUndefined();
  });
  it("keeps storage bounded during unlimited retries", () => {
    let record = freshRecord();
    for (let i = 0; i < 1000; i++)
      record = attempt(record, "next-item", ["book"]);
    expect(record.evidence["next-item"]?.attempts).toBe(1000);
    expect(JSON.stringify(record).length).toBeLessThan(1000);
  });
  it.each([
    "not json",
    "x".repeat(16001),
    JSON.stringify({ ...freshRecord(), version: 99 }),
    JSON.stringify({ ...freshRecord(), evidence: { injected: {} } }),
    JSON.stringify({ ...freshRecord(), stage: -1 }),
  ])("rejects corrupt or unsupported state", (raw) => {
    expect(() => parseRecord(raw)).toThrow();
  });
  it("re-evaluates raw answers instead of trusting an injected score", () => {
    const record = attempt(freshRecord(), "next-item", ["plant"]);
    const raw = JSON.stringify({ ...record, mastery: "confident", score: 100 });
    expect(
      evidenceLabel("next-item", parseRecord(raw).evidence["next-item"]),
    ).toBe("In progress");
    expect(parseRecord(raw)).not.toHaveProperty("score");
  });
});
describe("browser store", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("restores, saves and resets only LUMO's key", () => {
    const data = new Map([["unrelated", "keep"]]);
    const storage = {
      getItem: (k: string) => data.get(k) ?? null,
      setItem: (k: string, v: string) => {
        data.set(k, v);
      },
      removeItem: (k: string) => {
        data.delete(k);
      },
    };
    vi.stubGlobal("window", { localStorage: storage });
    const store = createGuestStore();
    store.hydrate();
    expect(store.getSnapshot().status).toBe("new");
    store.update((r) => ({ ...r, learned: true, stage: 1 }));
    expect(store.getSnapshot().status).toBe("saved");
    const restored = createGuestStore();
    restored.hydrate();
    expect(restored.getSnapshot().record.stage).toBe(1);
    store.reset();
    expect(data.has(storageKey)).toBe(false);
    expect(data.get("unrelated")).toBe("keep");
  });
  it("recovers corrupt state and continues when storage is blocked", () => {
    vi.stubGlobal("window", {
      localStorage: {
        getItem: () => "broken",
        setItem: () => {
          throw new Error("Quota");
        },
        removeItem: () => {
          throw new Error("Blocked");
        },
      },
    });
    const store = createGuestStore();
    store.hydrate();
    expect(store.getSnapshot().status).toBe("recovered");
    store.update((r) => ({ ...r, learned: true }));
    expect(store.getSnapshot().status).toBe("unavailable");
    expect(store.getSnapshot().record.learned).toBe(true);
    store.reset();
    expect(store.getSnapshot().status).toBe("unavailable");
    expect(store.getSnapshot().record.learned).toBe(false);
  });
});
