import { it, expect } from "vitest";
import { stateKeys, validateState } from "../../src/modules/account/schema";
import { programmingCourses } from "../../src/modules/curriculum/courses";
it("accepts only authored topic keys and strips non-authoritative fields", () => {
  expect(stateKeys.length).toBe(388);
  const expected = programmingCourses.flatMap((c) =>
    c.lessons.flatMap((l) => [
      `lumo.lesson.${c.slug}.preview-${l.slug}.v1`,
      `lumo.games.${c.slug}.${l.slug}.v1`,
    ]),
  );
  expect(stateKeys.slice(4)).toEqual(expected);
  expect(() => validateState("admin", "{}")).toThrow("Unsupported");
  expect(() =>
    validateState("lumo.lesson.python.preview-imaginary.v1", "{}"),
  ).toThrow("Unsupported");
  const raw = validateState(
    "lumo.lesson.python.preview-variables.v1",
    JSON.stringify({ version: 1, overview: true, role: "admin", score: 999 }),
  );
  expect(raw).not.toContain("admin");
  expect(raw).not.toContain("999");
});
it("bounds notes and rejects invalid position, profile and oversized content", () => {
  expect(() =>
    validateState(
      "lumo.preview.notes.v1",
      JSON.stringify([
        { id: "x", title: "t", text: "x".repeat(4001), date: "2026-10-11" },
      ]),
    ),
  ).toThrow();
  expect(() =>
    validateState(
      "lumo.workspace.last-topic.v1",
      JSON.stringify({ version: 1, course: "python", topic: "invented" }),
    ),
  ).toThrow();
  expect(() => validateState("lumo.preview-profile.v1", "{}")).toThrow();
  expect(() => validateState("lumo.planner.v1", "x".repeat(65001))).toThrow();
});
