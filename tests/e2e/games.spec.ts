import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { lessons } from "../../src/modules/curriculum/content";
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
test("games open without learning, support retry and replay, and preserve lesson progress", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const lesson = lessons.find((item) => item.slug === "variables")!;
  const lessonKey = "lumo.lesson.python.preview-variables.v1";
  await page.goto("/preview/learn/python/variables");
  await expect(
    page.getByRole("button", { name: "Continue to games" }),
  ).toBeEnabled();
  const original = await page.evaluate(
    (key) => localStorage.getItem(key),
    lessonKey,
  );
  await page.getByRole("link", { name: "Play topic games" }).click();
  await expect(
    page.getByRole("heading", { name: "Games, your way" }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("navigation", { name: "Preview navigation" })
      .getByRole("link", { name: "Games", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await accessible(page);
  await page.screenshot({
    path: `test-results/games-library-${info.project.name}.png`,
    fullPage: true,
  });
  await page.getByRole("link", { name: "Play Concept Match" }).click();
  for (const [term] of lesson.terms)
    await page
      .getByLabel(term, { exact: true })
      .selectOption(lesson.terms[0]![1]);
  await page.getByRole("button", { name: "Check matches" }).click();
  await expect(
    page.getByText("Some pairs need another look", { exact: false }),
  ).toBeVisible();
  await expect(page.locator(".success-celebration")).toHaveCount(0);
  for (const [term, meaning] of lesson.terms)
    await page.getByLabel(term, { exact: true }).selectOption(meaning);
  await page.getByRole("button", { name: "Check matches" }).click();
  await expect(page.locator(".success-celebration")).toBeVisible();
  await accessible(page);
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Check matches" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Play again" }).click();
  await expect(page.locator(".standalone-game-panel")).toBeFocused();
  await expect(
    page.getByLabel(lesson.terms[0]![0], { exact: true }),
  ).toHaveValue("");
  for (const [term, meaning] of lesson.terms)
    await page.getByLabel(term, { exact: true }).selectOption(meaning);
  await page.getByRole("button", { name: "Check matches" }).click();
  await page.getByRole("link", { name: "Try another game" }).click();
  for (const step of [...lesson.steps].reverse())
    await page
      .locator(".step-pool")
      .getByRole("button", { name: step, exact: false })
      .click();
  await page.getByRole("button", { name: "Check sequence" }).click();
  await expect(
    page.getByText("The order needs a small change", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear sequence" }).click();
  for (const step of lesson.steps)
    await page
      .locator(".step-pool")
      .getByRole("button", { name: step, exact: false })
      .click();
  await page.getByRole("button", { name: "Check sequence" }).click();
  await page.getByRole("link", { name: "Try another game" }).click();
  await page
    .getByRole("radio", {
      name: lesson.prediction.options.find(
        (choice) => choice !== lesson.prediction.answer,
      )!,
      exact: true,
    })
    .check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.getByText("Not quite yet", { exact: false })).toBeVisible();
  await page
    .getByRole("radio", { name: lesson.prediction.answer, exact: true })
    .check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.locator(".success-celebration")).toBeVisible();
  await accessible(page);
  await page.screenshot({
    path: `test-results/direct-game-${info.project.name}.png`,
    fullPage: true,
  });
  expect(
    await page.evaluate((key) => localStorage.getItem(key), lessonKey),
  ).toBe(original);
  await page
    .getByRole("link", { name: "Back to learning:", exact: false })
    .click();
  await expect(
    page.getByRole("heading", { name: "Overview", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Play topic games" }).click();
  await expect(
    page
      .locator(".game-library-card")
      .getByText("✓ Completed · replay welcome", { exact: true }),
  ).toHaveCount(3);
  await page
    .getByLabel("Choose a topic", { exact: true })
    .selectOption("strings");
  await expect(
    page
      .locator(".game-library-card")
      .getByText("Ready to play", { exact: true }),
  ).toHaveCount(3);
  expect(errors).toEqual([]);
});
test("all 60 topic games load directly and the library and activities reflow", async ({
  page,
}) => {
  // Allow the complete 60-route audit plus accessibility and reflow checks.
  test.setTimeout(240000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const lesson of lessons)
    for (const mode of gameModes) {
      expect((await page.goto(gameHref(lesson.slug, mode.id)))?.status()).toBe(
        200,
      );
      await expect(
        page.getByRole("heading", { name: mode.title, exact: true }),
      ).toBeVisible();
      await expect(
        page.locator(".standalone-game-panel .question-card"),
      ).toBeVisible();
    }
  for (const route of [
    "/preview/games",
    ...gameModes.map((mode) => gameHref("variables", mode.id)),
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
  for (const route of [
    "/preview/games/python/missing/match",
    "/preview/games/python/variables/missing",
  ])
    expect((await page.goto(route))?.status()).toBe(404);
  expect(errors).toEqual([]);
});
test("standalone game progress recovers corruption and blocked storage remains playable", async ({
  page,
}) => {
  await page.goto("/preview/games/python/variables/predict");
  await expect(
    page.getByText("Game progress saved in this browser.", { exact: true }),
  ).toBeVisible();
  await page.evaluate(() =>
    localStorage.setItem("lumo.games.python.variables.v1", "corrupt"),
  );
  await page.reload();
  await expect(
    page.getByRole("status").filter({ hasText: "fresh start" }),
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
    page.getByText("Session only — game progress will not survive a reload.", {
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("radio", { name: "6", exact: true }).check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.locator(".success-celebration")).toBeVisible();
  await page.getByRole("button", { name: "Play again" }).click();
  await expect(
    page.getByRole("radio", { name: "6", exact: true }),
  ).not.toBeChecked();
});
