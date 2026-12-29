import { describe, expect, it } from "vitest";
import { runInNewContext } from "node:vm";
import { DatabaseSync } from "node:sqlite";
import { execFileSync } from "node:child_process";
import { getCourse } from "../../src/modules/curriculum/courses";
describe("authored example results", () => {
  it("parses server examples in their JavaScript or package-manifest format", () => {
    for (const course of [getCourse("nodejs")!, getCourse("expressjs")!])
      for (const lesson of course.lessons) {
        if (course.slug === "nodejs" && lesson.slug === "packages") {
          expect(JSON.parse(lesson.code.split("\n")[0]!).scripts.greet).toBe(
            "node greet.mjs",
          );
          continue;
        }
        expect(() =>
          execFileSync(process.execPath, ["--input-type=module", "--check"], {
            input: lesson.code,
            encoding: "utf8",
            timeout: 5000,
          }),
        ).not.toThrow();
      }
  }, 20000);
  for (const lesson of getCourse("nodejs")!
    .lessons.slice(8)
    .filter((lesson) => lesson.slug !== "project-service")) {
    it(`executes the bounded Node.js ${lesson.slug} example with its stated result`, () => {
      expect(
        execFileSync(
          process.execPath,
          ["--input-type=module", "--eval", lesson.code],
          { encoding: "utf8", timeout: 5000, stdio: ["pipe", "pipe", "pipe"] },
        ).trim(),
      ).toBe(lesson.output);
    });
  }
  for (const lesson of getCourse("javascript")!.lessons) {
    if (lesson.execution === "browser") continue;
    it(`executes the JavaScript ${lesson.slug} example with its stated result`, async () => {
      if (lesson.execution === "module") {
        expect(
          execFileSync(
            process.execPath,
            ["--input-type=module", "--eval", lesson.code],
            { encoding: "utf8", timeout: 5000 },
          ).trim(),
        ).toBe(lesson.output);
        return;
      }
      const output: string[] = [];
      const result: unknown = runInNewContext(
        lesson.code,
        {
          fetch,
          console: { log: (value: unknown) => output.push(String(value)) },
        },
        { timeout: 1000 },
      );
      await result;
      expect(output.join("\n")).toBe(lesson.output);
    });
  }
  for (const lesson of getCourse("python")!.lessons.slice(20)) {
    it.skipIf(!process.env.LUMO_TEST_PYTHON)(
      `executes the Python ${lesson.slug} example with its stated result`,
      () => {
        expect(
          execFileSync(process.env.LUMO_TEST_PYTHON!, ["-c", lesson.code], {
            encoding: "utf8",
            // Windows cold imports (notably asyncio) can exceed five seconds.
            timeout: 15000,
          }).trim(),
        ).toBe(lesson.output);
      },
      20000,
    );
  }
  for (const lesson of getCourse("sql")!.lessons) {
    it(`checks the portable SQL ${lesson.slug} example against an in-memory SQLite database`, () => {
      const database = new DatabaseSync(":memory:");
      try {
        if (lesson.slug === "constraints") {
          expect(() => database.exec(lesson.code)).toThrow(
            /UNIQUE constraint failed/,
          );
          return;
        }
        const statements = lesson.code
          .split(";")
          .map((statement) => statement.trim())
          .filter(Boolean);
        const query = statements.pop()!;
        if (statements.length) database.exec(`${statements.join(";")};`);
        const row = database.prepare(query).get();
        expect(Object.values(row!).map(String).join(" | ")).toBe(lesson.output);
      } finally {
        database.close();
      }
    });
  }
});
