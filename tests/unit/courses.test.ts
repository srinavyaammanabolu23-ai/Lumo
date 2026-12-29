import { afterEach, describe, expect, it, vi } from "vitest";
import {
  programmingCourses,
  getCourse,
  courseStage,
  courseStages,
} from "../../src/modules/curriculum/courses";
import { lessons } from "../../src/modules/curriculum/content";
import { conceptExamples } from "../../src/modules/curriculum/concept-examples";
import { createLessonStore } from "../../src/modules/curriculum/progress";
import { createGameStore } from "../../src/modules/games/progress";
describe("multi-subject curriculum", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("offers all requested subjects with honest categories and complete foundation paths", () => {
    expect(programmingCourses.map((course) => course.title)).toEqual([
      "Python",
      "C",
      "C++",
      "Java",
      "JavaScript",
      "Node.js",
      "Express.js",
      "SQL",
    ]);
    expect(getCourse("nodejs")?.kind).toBe("JavaScript runtime");
    expect(getCourse("expressjs")?.kind).toBe("Node.js web framework");
    expect(getCourse("sql")?.kind).toBe("Database query language");
    expect(
      programmingCourses.reduce(
        (total, course) => total + course.lessons.length,
        0,
      ),
    ).toBe(192);
    expect(programmingCourses.map((course) => course.lessons.length)).toEqual([
      32, 24, 28, 24, 24, 20, 20, 20,
    ]);
    expect(getCourse("missing")).toBeUndefined();
  });
  it("preserves the existing Python lessons and examples", () => {
    for (const [i, lesson] of lessons.entries()) {
      expect(getCourse("python")!.lessons[i]).toBe(lesson);
      expect(getCourse("python")!.examples[lesson.slug]).toBe(
        conceptExamples[lesson.slug],
      );
    }
    expect(lessons).toHaveLength(20);
  });
  it("progresses through all four stages and includes two project topics in every course", () => {
    for (const course of programmingCourses) {
      const stages = course.lessons.map((_, i) => courseStage(course, i));
      expect([...new Set(stages)]).toEqual(courseStages);
      expect(stages.filter((stage) => stage === "Projects")).toHaveLength(2);
    }
  });
  it("has three unambiguous games, two MCQs and two worked coding tasks per topic", () => {
    for (const course of programmingCourses) {
      expect(new Set(course.lessons.map((lesson) => lesson.slug)).size).toBe(
        course.lessons.length,
      );
      for (const lesson of course.lessons) {
        expect(lesson.terms).toHaveLength(3);
        expect(new Set(lesson.terms.map(([term]) => term)).size).toBe(3);
        expect(new Set(lesson.terms.map(([, meaning]) => meaning)).size).toBe(
          3,
        );
        expect(lesson.steps).toHaveLength(3);
        expect(new Set(lesson.steps).size).toBe(3);
        expect(lesson.quiz).toHaveLength(2);
        expect(lesson.coding).toHaveLength(2);
        for (const question of [lesson.prediction, ...lesson.quiz]) {
          expect(question.options).toContain(question.answer);
          expect(new Set(question.options).size).toBe(question.options.length);
          expect(question.explanation.trim().length).toBeGreaterThan(10);
        }
        for (const task of lesson.coding) {
          expect(task.solution.trim().length).toBeGreaterThan(0);
          expect(task.solution.length).toBeLessThanOrEqual(3000);
          expect(task.checks.length).toBeGreaterThan(0);
        }
      }
    }
  });
  it("provides a concrete explained example and own-words prompt for every topic", () => {
    for (const course of programmingCourses)
      for (const lesson of course.lessons) {
        const example = course.examples[lesson.slug]!;
        expect(example).toBeDefined();
        expect(example.steps).toHaveLength(3);
        for (const step of example.steps)
          expect(step.meaning.length).toBeGreaterThan(10);
        expect(example.ownWords.length).toBeGreaterThan(20);
        if (course.slug !== "python")
          expect(lesson.code).not.toMatch(/(?:^|\n)\s*print\(|\bdef [a-z]+\(/);
      }
  });
  it("isolates lesson and game records across subjects with matching topic names", () => {
    const memory = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value),
      removeItem: (key: string) => memory.delete(key),
    });
    const python = createLessonStore("preview-variables");
    const java = createLessonStore("preview-variables", "java");
    python.hydrate();
    java.hydrate();
    python.update((record) => ({ ...record, notes: "Python note" }));
    java.update((record) => ({
      ...record,
      notes: "Java note",
      overview: true,
    }));
    const pythonGame = createGameStore("variables");
    const javaGame = createGameStore("variables", "java");
    pythonGame.hydrate();
    javaGame.hydrate();
    javaGame.setPassed(0, true);
    expect(pythonGame.getSnapshot().record.completed).toEqual([
      false,
      false,
      false,
    ]);
    expect(javaGame.getSnapshot().record.completed).toEqual([
      true,
      false,
      false,
    ]);
    java.reset();
    expect(memory.has("lumo.lesson.java.preview-variables.v1")).toBe(false);
    expect(
      JSON.parse(memory.get("lumo.lesson.python.preview-variables.v1")!).notes,
    ).toBe("Python note");
    expect(memory.has("lumo.games.java.variables.v1")).toBe(true);
  });
});
