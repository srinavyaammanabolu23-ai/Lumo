import { afterEach, describe, expect, it, vi } from "vitest";
import { lessons } from "../../src/modules/curriculum/content";
import {
  availableStage,
  createLessonStore,
  freshProgress,
  parseProgress,
} from "../../src/modules/curriculum/progress";
describe("guided curriculum", () => {
  it("has unique navigable topics and a complete small lesson for each", () => {
    expect(new Set(lessons.map((lesson) => lesson.slug)).size).toBe(
      lessons.length,
    );
    for (const lesson of lessons) {
      expect(lesson.slug).toMatch(/^[a-z-]+$/);
      expect(lesson.terms).toHaveLength(3);
      expect(new Set(lesson.terms.map(([term]) => term)).size).toBe(3);
      expect(new Set(lesson.terms.map(([, meaning]) => meaning)).size).toBe(3);
      expect(new Set(lesson.steps).size).toBe(3);
      expect(lesson.quiz).toHaveLength(2);
      expect(lesson.coding).toHaveLength(2);
      for (const question of [lesson.prediction, ...lesson.quiz]) {
        expect(question.options).toContain(question.answer);
        expect(new Set(question.options).size).toBe(question.options.length);
      }
    }
  });
  it("requires the explanation, all games, MCQs and coding review or skip in order", () => {
    const record = freshProgress();
    expect(availableStage(record)).toBe(0);
    record.overview = true;
    expect(availableStage(record)).toBe(1);
    record.games = [true, true, false];
    expect(availableStage(record)).toBe(1);
    record.games[2] = true;
    expect(availableStage(record)).toBe(3);
    record.quiz = [true, true];
    expect(availableStage(record)).toBe(4);
    record.coding = ["reviewed", "skipped"];
    expect(availableStage(record)).toBe(5);
  });
  it("rejects corrupt, oversized and unsupported records", () => {
    for (const raw of ["corrupt", "null", '{"version":9}', "x".repeat(64001)])
      expect(() => parseProgress(raw)).toThrow();
  });
  it("does not unlock downstream stages with missing prerequisites", () => {
    const restored = parseProgress(
      JSON.stringify({
        ...freshProgress(),
        stage: 5,
        games: [true, true, true],
        quiz: [true, true],
        coding: ["reviewed", "skipped"],
      }),
    );
    expect(restored.stage).toBe(0);
    expect(restored.games).toEqual([false, false, false]);
  });
  it("bounds notes and code, excludes unknown fields and clamps stage", () => {
    const restored = parseProgress(
      JSON.stringify({
        ...freshProgress(),
        overview: true,
        stage: 90,
        notes: "n".repeat(4500),
        drafts: ["c".repeat(3500), 42],
        secret: "discard",
      }),
    );
    expect(restored.notes).toHaveLength(4000);
    expect(restored.drafts[0]).toHaveLength(3000);
    expect(restored.drafts[1]).toBe("");
    expect(restored).not.toHaveProperty("secret");
    expect(restored.stage).toBe(1);
  });
  it("cannot restore self-review of an empty code answer", () => {
    const restored = parseProgress(
      JSON.stringify({
        ...freshProgress(),
        overview: true,
        games: [true, true, true],
        quiz: [true, true],
        coding: ["reviewed", "skipped"],
        stage: 5,
      }),
    );
    expect(restored.coding).toEqual(["pending", "skipped"]);
    expect(restored.stage).toBe(4);
  });
  it("round-trips an actual completed lesson and personal notes", () => {
    const record = {
      ...freshProgress(),
      overview: true,
      games: [true, true, true],
      quiz: [true, true],
      drafts: ['print("Hi")', ""],
      coding: ["reviewed", "skipped"] as const,
      notes: "A variable refers to a value.",
      stage: 5,
    };
    expect(parseProgress(JSON.stringify(record))).toEqual(record);
  });
  it("round-trips maximum-sized text even when JSON escaping expands it", () => {
    const record = {
      ...freshProgress(),
      notes: "\u0001".repeat(4000),
      drafts: ["\u0001".repeat(3000), "\u0001".repeat(3000)],
    };
    expect(parseProgress(JSON.stringify(record))).toEqual(record);
  });
  afterEach(() => vi.unstubAllGlobals());
  it("keeps readable notes when storage writes are blocked", () => {
    vi.stubGlobal("localStorage", {
      getItem: () =>
        JSON.stringify({ ...freshProgress(), notes: "Keep this note" }),
      setItem: () => {
        throw new Error("Quota");
      },
    });
    const store = createLessonStore("variables");
    store.hydrate();
    expect(store.getSnapshot().status).toBe("session");
    expect(store.getSnapshot().record.notes).toBe("Keep this note");
  });
  it("reset removes only the current topic's storage", () => {
    const memory = new Map([
      ["unrelated", "keep"],
      ["lumo.lesson.python.strings.v1", "keep"],
    ]);
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value),
      removeItem: (key: string) => memory.delete(key),
    });
    const store = createLessonStore("variables");
    store.hydrate();
    store.update((record) => ({ ...record, notes: "A note" }));
    store.reset();
    expect(memory.has("lumo.lesson.python.variables.v1")).toBe(false);
    expect(memory.get("unrelated")).toBe("keep");
    expect(memory.get("lumo.lesson.python.strings.v1")).toBe("keep");
    expect(store.getSnapshot().record).toEqual(freshProgress());
  });
});
