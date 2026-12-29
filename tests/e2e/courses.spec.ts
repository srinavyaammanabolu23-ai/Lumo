import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  programmingCourses,
  guidedHref,
  courseHref,
} from "../../src/modules/curriculum/courses";
import { gameModes, gameHref } from "../../src/modules/games/content";
async function accessible(page: Page) {
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
}
test("browser-only JavaScript examples produce their stated results in the browser", async ({
  page,
}) => {
  for (const lesson of programmingCourses
    .find((course) => course.slug === "javascript")!
    .lessons.filter((lesson) => lesson.execution === "browser")) {
    await page.goto("/preview/programming/javascript");
    const output = await page.evaluate((code) => {
      const values: string[] = [];
      const original = console.log;
      try {
        console.log = (value: unknown) => {
          values.push(String(value));
        };
        new Function(code)();
      } finally {
        console.log = original;
      }
      return values.join("\n");
    }, lesson.code);
    expect(output).toBe(lesson.output);
  }
});
test("Learn opens the Programming Languages hierarchy and every subject's topics", async ({
  page,
}, info) => {
  await page.goto("/preview/dashboard");
  await page
    .getByRole("navigation", { name: "Preview navigation" })
    .getByRole("link", { name: "Learn", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Programming Languages", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Python Programming", exact: true }),
  ).toHaveCount(0);
  await page
    .getByRole("link", { name: "Programming Languages", exact: false })
    .click();
  await expect(
    page.locator('.programming-course-card[data-course-status="available"]'),
  ).toHaveCount(8);
  await accessible(page);
  await page.screenshot({
    path: `test-results/programming-subjects-${info.project.name}.png`,
    fullPage: true,
  });
  for (const course of programmingCourses) {
    await page.goto(courseHref(course.slug));
    await expect(
      page.getByRole("heading", { name: course.title, exact: true }),
    ).toBeVisible();
    await expect(page.locator(".ref-topic-list .ref-topic-row")).toHaveCount(
      course.lessons.length,
    );
    for (const stage of ["Foundations", "Intermediate", "Advanced", "Projects"])
      await expect(
        page.getByRole("heading", { name: stage, exact: true }),
      ).toBeVisible();
    await page.getByRole("button", { name: "Overview", exact: true }).click();
    await expect(
      page.getByText("Your learning flow", { exact: true }),
    ).toBeVisible();
    await page
      .getByRole("link", { name: "Start the first topic", exact: false })
      .click();
    await expect(
      page.getByRole("heading", { name: "Overview", exact: true }),
    ).toBeVisible();
  }
  await page.goto("/explore/data-databases");
  await page
    .getByRole("link", { name: "View SQL topics", exact: false })
    .click();
  await expect(
    page.getByRole("heading", { name: "SQL", exact: true }),
  ).toBeVisible();
});
test("a full topic in every subject completes games, MCQs, coding review, notes and summary", async ({
  page,
}) => {
  test.setTimeout(300000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const course of programmingCourses) {
    for (const lesson of [course.lessons[0]!, course.lessons.at(-1)!]) {
      await page.goto(guidedHref(course.slug, lesson.slug));
      await page.getByRole("button", { name: "Continue to games" }).click();
      for (const [term, meaning] of lesson.terms)
        await page
          .locator(".match-grid")
          .getByLabel(term, { exact: true })
          .selectOption(meaning);
      await page.getByRole("button", { name: "Check matches" }).click();
      for (const step of lesson.steps)
        await page
          .locator(".step-pool")
          .getByRole("button", { name: step, exact: false })
          .click();
      await page.getByRole("button", { name: "Check sequence" }).click();
      await page
        .locator(".prediction-game")
        .getByRole("radio", { name: lesson.prediction.answer, exact: true })
        .check();
      await page
        .locator(".prediction-game")
        .getByRole("button", { name: "Check answer" })
        .click();
      await page
        .getByRole("button", { name: "Continue to quick notes" })
        .click();
      await page
        .getByRole("textbox", { name: "My notes", exact: false })
        .fill(`${course.title}: my concept explanation`);
      await page.getByRole("button", { name: "Continue to MCQs" }).click();
      for (const [i, question] of lesson.quiz.entries()) {
        const card = page.locator(".question-card").nth(i);
        await card
          .getByRole("radio", { name: question.answer, exact: true })
          .check();
        await card.getByRole("button", { name: "Check answer" }).click();
      }
      await page
        .getByRole("button", { name: "Continue to coding questions" })
        .click();
      await page
        .getByLabel(`Your ${course.title} answer`, { exact: true })
        .first()
        .fill(lesson.coding[0]!.solution);
      await page
        .getByRole("button", { name: "View worked solution 1" })
        .click();
      await page
        .getByRole("button", { name: "Mark question 1 reviewed" })
        .click();
      await page.getByRole("button", { name: "Skip question 2" }).click();
      await page.getByRole("button", { name: "Continue to summary" }).click();
      await page.reload();
      await expect(
        page.getByRole("heading", { name: "Summary & my notes", exact: true }),
      ).toBeVisible();
      await expect(
        page.getByRole("textbox", { name: "My notes", exact: false }),
      ).toHaveValue(`${course.title}: my concept explanation`);
      await expect(page.locator('[data-badge="games"]')).toContainText(
        "✓ Earned",
      );
      await accessible(page);
      await page
        .getByRole("link", {
          name: `Back to ${course.title} topics`,
          exact: true,
        })
        .click();
      await expect(
        page.getByRole("heading", { name: course.title, exact: true }),
      ).toBeVisible();
    }
  }
  expect(errors).toEqual([]);
});
test("all subjects expose authored lessons and direct games with invalid routes rejected", async ({
  page,
  request,
}) => {
  test.setTimeout(900000);
  for (const course of programmingCourses) {
    for (const lesson of course.lessons) {
      expect(
        (await page.goto(guidedHref(course.slug, lesson.slug)))?.status(),
      ).toBe(200);
      await expect(
        page.getByRole("heading", { name: lesson.title, exact: true }),
      ).toBeVisible();
      await expect(page.locator(".concept-story li")).toHaveCount(3);
      for (const mode of gameModes)
        expect(
          (
            await request.get(gameHref(lesson.slug, mode.id, course.slug))
          ).status(),
        ).toBe(200);
    }
    await page.goto(gameHref(course.lessons[0]!.slug, "predict", course.slug));
    await page
      .getByRole("radio", {
        name: course.lessons[0]!.prediction.answer,
        exact: true,
      })
      .check();
    await page.getByRole("button", { name: "Check answer" }).click();
    await expect(page.locator(".success-celebration")).toBeVisible();
    await accessible(page);
  }
  for (const route of [
    "/preview/programming/missing",
    "/preview/learn/java/missing",
    "/preview/games/missing/variables/match",
  ])
    expect((await page.goto(route))?.status()).toBe(404);
});
test("subject selectors preserve independent games and badges and new pages reflow", async ({
  page,
}) => {
  // This case audits five routes at multiple widths and with enlarged text.
  test.setTimeout(120000);
  await page.goto("/preview/games");
  await page
    .getByLabel("Choose a subject", { exact: true })
    .selectOption("java");
  await page
    .getByLabel("Choose a topic", { exact: true })
    .selectOption("variables");
  await page.getByRole("link", { name: "Play Predict the Result" }).click();
  await page.getByRole("radio", { name: "15", exact: true }).check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await page
    .getByRole("link", { name: "Back to learning:", exact: false })
    .click();
  await expect(
    page.getByRole("heading", { name: "Overview", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Continue to games" }).click();
  await page.goto("/preview/badges");
  await expect(page.locator(".badge-keepsake")).toHaveCount(1);
  await page
    .getByLabel("Your collection", { exact: true })
    .selectOption("python");
  await expect(page.locator(".badge-keepsake")).toHaveCount(0);
  await page
    .getByLabel("Your collection", { exact: true })
    .selectOption("java");
  await expect(page.locator('[data-badge="overview"]')).toContainText("Java");
  await expect(page.locator('[data-badge="games"]')).toHaveCount(0);
  for (const route of [
    "/preview/programming",
    "/preview/programming/sql",
    "/preview/games",
    "/preview/badges",
    "/preview/learn/expressjs/introduction",
  ]) {
    await page.goto(route);
    await accessible(page);
    for (const width of [320, 375, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    await page.setViewportSize({ width: 640, height: 900 });
    await page.addStyleTag({ content: "html { font-size: 200%; }" });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});
