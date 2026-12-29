import { describe, expect, it } from "vitest";
import { calculate } from "../../src/modules/reference/calculator";
import {
  guestTopicSlug,
  previewScreens,
} from "../../src/modules/reference/content";
describe("reference preview", () => {
  it("keeps one guest concept and fifteen distinct account preview screens", () => {
    expect(guestTopicSlug).toBe("variables");
    expect(previewScreens).toHaveLength(15);
    expect(new Set(previewScreens.map(([id]) => id)).size).toBe(15);
  });
  it.each([
    ["2+3*4", 14],
    ["(2+3)*4", 20],
    ["-3+5", 2],
    ["50%", 0.5],
    [".5+.25", 0.75],
    ["12/4", 3],
  ])("calculates %s", (expression, answer) =>
    expect(calculate(String(expression))).toBe(answer),
  );
  it.each([
    "1/0",
    "(2+3",
    "2++",
    "1 2",
    "alert(1)",
    "Infinity",
    "1".repeat(81),
  ])("rejects invalid arithmetic %s", (expression) => {
    expect(() => calculate(expression)).toThrow();
  });
});
