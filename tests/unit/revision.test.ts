import { describe, expect, it } from "vitest";
import {
  questionsForMinutes,
  quickTestResult,
  variableQuestions,
} from "../../src/modules/reference/revision-content";
describe("quick revision practice", () => {
  it.each([5, 10] as const)(
    "provides %i distinct questions with the correct answers preserved",
    (minutes) => {
      const questions = questionsForMinutes(minutes);
      expect(questions).toHaveLength(minutes);
      expect(new Set(questions.map((item) => item.id)).size).toBe(minutes);
      for (const item of questions)
        expect(item.options[item.correct]).toBe(
          variableQuestions.find((source) => source.id === item.id)!.options[0],
        );
      expect(new Set(questions.map((item) => item.correct)).size).toBe(3);
    },
  );
  it("distinguishes wrong and unanswered questions in the review", () => {
    const questions = questionsForMinutes(5);
    expect(quickTestResult(questions, { purpose: 0, update: 0 })).toEqual({
      correct: 1,
      unanswered: 3,
      total: 5,
    });
  });
  it("counts an untouched ten-minute session as unanswered, not correct", () => {
    expect(quickTestResult(questionsForMinutes(10), {})).toEqual({
      correct: 0,
      unanswered: 10,
      total: 10,
    });
  });
});
