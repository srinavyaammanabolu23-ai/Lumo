import { describe, expect, it } from "vitest";
import { conceptExamples } from "../../src/modules/curriculum/concept-examples";
import { lessons } from "../../src/modules/curriculum/content";
describe("everyday concept-example coverage", () => {
  it("provides an explanation-backed example for every authored concept", () => {
    expect(Object.keys(conceptExamples).sort()).toEqual(
      lessons.map((lesson) => lesson.slug).sort(),
    );
    for (const lesson of lessons) {
      const example = conceptExamples[lesson.slug]!;
      expect(example.steps.length).toBeGreaterThanOrEqual(3);
      expect(example.situation.trim().length).toBeGreaterThan(0);
      expect(example.takeaway.trim().length).toBeGreaterThan(0);
      expect(example.ownWords.trim().length).toBeGreaterThan(0);
      for (const step of example.steps) {
        expect(step.action.trim().length).toBeGreaterThan(0);
        expect(step.meaning.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
