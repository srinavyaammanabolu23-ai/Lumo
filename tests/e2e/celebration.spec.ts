import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("selection and correct-answer celebrations are distinct and respect reduced motion", async ({
  page,
}, info) => {
  await page.goto("/preview/recall");
  await page.getByRole("radio", { name: "1 2 3", exact: true }).check();
  await expect(page.locator(".selection-mark")).toHaveCount(1);
  await expect(page.locator(".success-celebration")).toHaveCount(0);
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "Not quite" }),
  ).toContainText("Not quite");
  await expect(page.locator(".success-celebration")).toHaveCount(0);
  await page.getByRole("radio", { name: "0 1 2 3", exact: true }).check();
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.locator(".success-celebration")).toBeVisible();
  await expect(page.locator(".success-check svg")).toBeVisible();
  await expect(page.locator(".success-spark")).toHaveCount(16);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await page
      .locator(".success-spark")
      .first()
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("none");
  await page.screenshot({
    path: `test-results/success-celebration-${info.project.name}.png`,
    fullPage: true,
  });
  for (const width of [320, 375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});
test("badge collection explains real local milestones and recovers corrupted progress", async ({
  page,
}, info) => {
  await page.goto("/preview/badges");
  await expect(
    page.getByRole("heading", { name: "Badges & milestones" }),
  ).toBeVisible();
  await expect(page.locator(".badge-keepsake")).toHaveCount(0);
  await expect(
    page.getByText("Your first little win is waiting"),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Explore a concept", exact: false })
    .click();
  await page
    .getByRole("button", { name: "Continue to games", exact: false })
    .click();
  await page.goto("/preview/badges");
  await expect(page.locator('[data-badge="overview"]')).toContainText(
    "Concept Explorer",
  );
  await expect(page.locator('[data-badge="games"]')).toHaveCount(0);
  await page.reload();
  await expect(page.locator(".badge-keepsake")).toHaveCount(1);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.screenshot({
    path: `test-results/badge-collection-${info.project.name}.png`,
    fullPage: true,
  });
  await page
    .getByLabel("Your collection", { exact: true })
    .selectOption("java");
  await expect(page.locator(".badge-keepsake")).toHaveCount(0);
  for (const width of [320, 375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await page
    .getByLabel("Your collection", { exact: true })
    .selectOption("python");
  await page.evaluate(() =>
    localStorage.setItem("lumo.lesson.python.preview-variables.v1", "corrupt"),
  );
  await page.reload();
  await expect(page.getByRole("status")).toContainText("could not be read");
  await expect(page.locator(".badge-keepsake")).toHaveCount(0);
});
