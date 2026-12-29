import { describe, it, expect, afterEach, vi } from "vitest";
import {
  readLearningSummary,
  summarizeTopic,
} from "../../src/modules/workspace/learning-summary";
import { freshProgress } from "../../src/modules/curriculum/progress";
import {
  parsePlanner,
  freshPlanner,
  dueTasks,
  validDate,
  createPlannerStore,
} from "../../src/modules/workspace/planner-store";
import {
  questionsForSubject,
  revisionForSubject,
} from "../../src/modules/workspace/practice-content";
import { programmingCourses } from "../../src/modules/curriculum/courses";
describe("learning workspace", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("uses the actual last subject, chapter and paused step, without invented totals", () => {
    const data = new Map<string, string>();
    data.set(
      "lumo.workspace.last-topic.v1",
      JSON.stringify({ version: 1, course: "java", topic: "variables" }),
    );
    data.set(
      "lumo.lesson.java.preview-variables.v1",
      JSON.stringify({ ...freshProgress(), overview: true, stage: 1 }),
    );
    const summary = readLearningSummary({
      getItem: (key) => data.get(key) ?? null,
    });
    expect(summary.topics).toHaveLength(192);
    expect(summary.last).toMatchObject({
      subject: "Java",
      chapter: 2,
      total: 24,
      stage: "Play games",
      percent: 13,
      href: "/preview/learn/java/variables",
    });
    expect(summary.topics.filter((t) => t.started)).toHaveLength(1);
    expect(
      summary.last?.badges
        .filter((badge) => badge.earned)
        .map((badge) => badge.id),
    ).toEqual(["overview"]);
  });
  it("rejects a stored external destination and excludes corrupt activity", () => {
    const data = new Map([
      [
        "lumo.workspace.last-topic.v1",
        JSON.stringify({
          version: 1,
          course: "https://evil.example",
          topic: "variables",
        }),
      ],
      ["lumo.lesson.python.preview-variables.v1", "bad-json"],
    ]);
    const summary = readLearningSummary({
      getItem: (key) => data.get(key) ?? null,
    });
    expect(summary.last).toBeNull();
    expect(summary.recovered).toBe(1);
    expect(summary.topics.filter((t) => t.started)).toHaveLength(0);
  });
  it("reports unavailable storage instead of successful saved progress", () => {
    expect(
      readLearningSummary({
        getItem: () => {
          throw new Error("Blocked");
        },
      }),
    ).toMatchObject({ status: "session", last: null, topics: [] });
  });
  it("distinguishes finishing a path from reviewing coding exercises", () => {
    const result = summarizeTopic("python", 1, {
      ...freshProgress(),
      overview: true,
      stage: 5,
      games: [true, true, true],
      quiz: [true, true],
      coding: ["skipped", "skipped"],
    });
    expect(result).toMatchObject({
      finished: true,
      percent: 100,
      reviewed: 0,
      skipped: 2,
    });
    expect(result.badges.find((badge) => badge.id === "coding")?.earned).toBe(
      false,
    );
  });
  it("keeps guided and direct game completion separate", () => {
    const result = summarizeTopic("java", 1, freshProgress(), [
      true,
      false,
      true,
    ]);
    expect(result).toMatchObject({ games: 0, directGames: 2, finished: false });
    expect(result.badges.some((badge) => badge.earned)).toBe(false);
  });
  it("validates real calendar dates and bounded task fields", () => {
    expect(validDate("2028-02-29")).toBe(true);
    expect(validDate("2026-02-29")).toBe(false);
    expect(validDate("2026-13-01")).toBe(false);
    expect(() =>
      parsePlanner(
        JSON.stringify({
          version: 1,
          tasks: [{ id: "a", title: "", date: "2026-10-06", remindAt: null }],
        }),
      ),
    ).toThrow();
    expect(() => parsePlanner("x".repeat(50001))).toThrow();
    expect(parsePlanner(null)).toEqual(freshPlanner());
  });
  it("rejects duplicate task identities and unknown record versions", () => {
    const task = {
      id: "a",
      title: "Review",
      date: "2026-10-06",
      remindAt: null,
      done: false,
      notified: false,
    };
    expect(() =>
      parsePlanner(JSON.stringify({ version: 1, tasks: [task, task] })),
    ).toThrow();
    expect(() =>
      parsePlanner(JSON.stringify({ version: 2, tasks: [] })),
    ).toThrow();
  });
  it("delivers only due, unfinished, previously undelivered reminders", () => {
    const task = {
      id: "a",
      title: "Review",
      date: "2026-10-06",
      remindAt: 1000,
      done: false,
      notified: false,
    };
    const record = {
      version: 1 as const,
      enabled: true,
      tasks: [
        task,
        { ...task, id: "b", done: true },
        { ...task, id: "c", notified: true },
        { ...task, id: "d", remindAt: 3000 },
        { ...task, id: "e", remindAt: null },
      ],
    };
    expect(dueTasks(record, 2000).map((t) => t.id)).toEqual(["a"]);
  });
  it("recovers malformed planner data but preserves the storage failure distinction", () => {
    vi.stubGlobal("localStorage", { getItem: () => "broken" });
    const store = createPlannerStore();
    store.hydrate();
    expect(store.getSnapshot()).toMatchObject({
      status: "saved",
      recovered: true,
      record: freshPlanner(),
    });
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("blocked");
      },
    });
    store.hydrate();
    expect(store.getSnapshot().status).toBe("session");
  });
  it("supplies valid test choices and revision cards for every available subject", () => {
    for (const course of programmingCourses) {
      for (const duration of [5, 10] as const) {
        const questions = questionsForSubject(course.slug, "all", duration);
        expect(questions).toHaveLength(duration);
        expect(new Set(questions.map((q) => q.id)).size).toBe(duration);
        for (const q of questions) {
          expect(q.correct).toBeGreaterThanOrEqual(0);
          expect(q.correct).toBeLessThan(q.options.length);
        }
      }
      for (const lesson of course.lessons) {
        expect(revisionForSubject(course.slug, lesson.slug)).toHaveLength(5);
        expect(
          questionsForSubject(course.slug, lesson.slug, 5).length,
        ).toBeGreaterThan(0);
      }
    }
    expect(questionsForSubject("missing", "all", 5)).toEqual([]);
  });
});
