import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { lessons } from "../../src/modules/curriculum/content";
import { conceptExamples } from "../../src/modules/curriculum/concept-examples";
async function accessible(page: Page) {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(result.violations).toEqual([]);
}
test("labelled owner preview completes the full authored lesson", async ({
  page,
}, info) => {
  // This full lesson also runs six accessibility audits and captures each stage.
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const lesson = lessons.find((item) => item.slug === "variables")!;
  await page.goto("/preview/learn/python/variables");
  await expect(
    page.getByRole("heading", { name: "Overview", exact: true }),
  ).toBeVisible();
  if (info.project.name === "mobile")
    await page.locator(".guided-sidebar summary").click();
  await expect(
    page
      .getByRole("button", { name: /Coding questions/, exact: false })
      .first(),
  ).toBeDisabled();
  if (info.project.name === "mobile")
    await page.locator(".guided-sidebar summary").click();
  await accessible(page);
  await page.screenshot({
    path: `test-results/new-lesson-${info.project.name}.png`,
    fullPage: true,
  });
  await page.locator(".guided-content").screenshot({
    path: `test-results/guided-overview-${info.project.name}.png`,
  });
  await page.getByRole("button", { name: "Continue to games" }).click();
  await expect(
    page.getByRole("button", { name: "Continue to quick notes" }),
  ).toBeDisabled();
  const match = page.locator(".match-grid");
  // Wrong match does not unlock the next stage.
  for (const [term] of lesson.terms)
    await match
      .getByLabel(term, { exact: true })
      .selectOption(lesson.terms[0]![1]);
  await page.getByRole("button", { name: "Check matches" }).click();
  await expect(
    page.getByText("Some pairs need another look.", { exact: false }),
  ).toBeVisible();
  for (const [term, meaning] of lesson.terms)
    await match.getByLabel(term, { exact: true }).selectOption(meaning);
  await page.getByRole("button", { name: "Check matches" }).click();
  for (const step of lesson.steps)
    await page
      .locator(".step-pool")
      .getByRole("button", { name: step, exact: false })
      .click();
  await page.getByRole("button", { name: "Check sequence" }).click();
  const prediction = page.locator(".prediction-game");
  await prediction
    .getByRole("radio", { name: lesson.prediction.answer, exact: true })
    .check();
  await prediction.getByRole("button", { name: "Check answer" }).click();
  await accessible(page);
  await page.screenshot({
    path: `test-results/new-games-${info.project.name}.png`,
    fullPage: true,
  });
  await page
    .locator(".question-card")
    .first()
    .screenshot({ path: `test-results/guided-games-${info.project.name}.png` });
  await page.getByRole("button", { name: "Continue to quick notes" }).click();
  await page
    .getByRole("textbox", { name: "My notes", exact: false })
    .fill("Assignment gives a value a name.");
  await page.getByRole("button", { name: "Continue to MCQs" }).click();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "MCQ practice", exact: true }),
  ).toBeVisible();
  for (const [index, question] of lesson.quiz.entries()) {
    const card = page.locator(".question-card").nth(index);
    await card
      .getByRole("radio", { name: question.answer, exact: true })
      .check();
    await card.getByRole("button", { name: "Check answer" }).click();
  }
  await page
    .getByRole("button", { name: "Continue to coding questions" })
    .click();
  await page
    .getByLabel("Your Python answer", { exact: true })
    .first()
    .fill("age = 18\nprint(age)");
  await page.getByRole("button", { name: "View worked solution 1" }).click();
  await page.getByRole("button", { name: "Mark question 1 reviewed" }).click();
  await page.getByRole("button", { name: "Skip question 2" }).click();
  await accessible(page);
  await page
    .locator(".coding-card")
    .first()
    .screenshot({
      path: `test-results/guided-coding-${info.project.name}.png`,
    });
  await page.getByRole("button", { name: "Continue to summary" }).click();
  await expect(
    page.getByText("Coding question 2: skipped", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "My notes", exact: false }),
  ).toHaveValue("Assignment gives a value a name.");
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Summary & my notes", exact: true }),
  ).toBeVisible();
  await accessible(page);
  await page.screenshot({
    path: `test-results/new-summary-${info.project.name}.png`,
    fullPage: true,
  });
  await page.locator(".guided-content").screenshot({
    path: `test-results/guided-summary-${info.project.name}.png`,
  });
  await page.getByRole("button", { name: "Reset this lesson" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await accessible(page);
  await page.getByRole("button", { name: "Reset lesson and notes" }).click();
  await expect(
    page.getByRole("heading", { name: "Overview", exact: true }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("all topic routes, narrow reflow, invalid topics and storage recovery", async ({
  page,
}) => {
  for (const lesson of lessons) {
    const response = await page.goto(`/preview/learn/python/${lesson.slug}`);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: lesson.title, exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: conceptExamples[lesson.slug]!.title,
        exact: true,
      }),
    ).toBeVisible();
    await expect(page.locator(".concept-story li")).toHaveCount(3);
  }
  for (const route of [
    "/explore",
    "/explore/programming-languages/python",
    "/explore/programming-languages/python/for-loops",
  ]) {
    await page.goto(route);
    for (const width of [320, 375, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    }
    await page.setViewportSize({ width: 640, height: 900 });
    await page.addStyleTag({ content: "html { font-size: 200%; }" });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  expect(
    (
      await page.goto("/explore/programming-languages/python/missing-topic")
    )?.status(),
  ).toBe(404);
  await page.goto("/preview/learn/python/variables");
  await page.evaluate(() =>
    localStorage.setItem("lumo.lesson.python.preview-variables.v1", "corrupt"),
  );
  await page.reload();
  await expect(
    page.getByText(
      "An unreadable lesson record was replaced with a fresh start.",
    ),
  ).toBeVisible();
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Blocked");
      },
    });
  });
  await page.reload();
  await expect(
    page.getByText("Session only — changes won’t survive a reload"),
  ).toBeVisible();
  await page.getByRole("button", { name: "Continue to games" }).click();
  await expect(
    page.getByRole("heading", { name: "Play games", exact: true }),
  ).toBeVisible();
});
async function reachByTab(
  page: Page,
  target: import("@playwright/test").Locator,
) {
  for (let i = 0; i < 100; i++) {
    if (await target.evaluate((element) => element === document.activeElement))
      return;
    await page.keyboard.press("Tab");
  }
  throw new Error("Control could not be reached by keyboard");
}
test("guided lesson can be completed with the keyboard", async ({ page }) => {
  const lesson = lessons.find((item) => item.slug === "variables")!;
  const activate = async (name: string) => {
    await reachByTab(page, page.getByRole("button", { name, exact: false }));
    await page.keyboard.press("Enter");
  };
  await page.goto("/preview/learn/python/variables");
  await activate("Continue to games");
  for (const [term, meaning] of lesson.terms) {
    const select = page.getByRole("combobox", { name: term, exact: true });
    await reachByTab(page, select);
    await page.keyboard.press("Home");
    const index = [...lesson.terms]
      .reverse()
      .findIndex((pair) => pair[1] === meaning);
    for (let i = 0; i <= index; i++) await page.keyboard.press("ArrowDown");
    await expect(select).toHaveValue(meaning);
  }
  await activate("Check matches");
  for (const step of lesson.steps) await activate(step);
  await activate("Check sequence");
  async function answerWithKeyboard(
    card: import("@playwright/test").Locator,
    answer: string,
  ) {
    await reachByTab(page, card.getByRole("radio").first());
    const correct = card.getByRole("radio", { name: answer, exact: true });
    await page.keyboard.press("Space");
    for (let i = 0; i < 5 && !(await correct.isChecked()); i++)
      await page.keyboard.press("ArrowDown");
    await expect(correct).toBeChecked();
    await reachByTab(
      page,
      card.getByRole("button", { name: "Check answer", exact: true }),
    );
    await page.keyboard.press("Enter");
  }
  await answerWithKeyboard(
    page.locator(".prediction-game"),
    lesson.prediction.answer,
  );
  await activate("Continue to quick notes");
  await reachByTab(
    page,
    page.getByRole("textbox", { name: "My notes", exact: false }),
  );
  await page.keyboard.insertText("A name refers to a value.");
  await activate("Continue to MCQs");
  for (const [index, question] of lesson.quiz.entries())
    await answerWithKeyboard(
      page.locator(".question-card").nth(index),
      question.answer,
    );
  await activate("Continue to coding questions");
  await reachByTab(
    page,
    page.getByLabel("Your Python answer", { exact: true }).first(),
  );
  await page.keyboard.insertText("age = 18\nprint(age)");
  await activate("View worked solution 1");
  await activate("Mark question 1 reviewed");
  await activate("Skip question 2");
  await activate("Continue to summary");
  await expect(
    page.getByRole("heading", { name: "Summary & my notes", exact: true }),
  ).toBeVisible();
  await activate("Reset this lesson");
  await expect(
    page.getByRole("button", { name: "Keep learning", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Reset this lesson", exact: true }),
  ).toBeFocused();
});
