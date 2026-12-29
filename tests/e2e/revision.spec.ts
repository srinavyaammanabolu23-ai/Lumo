import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("quick test scores answers, preserves skips and finishes at the time limit", async ({
  page,
}, info) => {
  await page.clock.install();
  await page.goto("/preview/quick-test");
  await expect(
    page.getByRole("heading", { name: "Quick Test Board" }),
  ).toBeVisible();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.getByRole("button", { name: "Start Quick Test" }).click();
  await page
    .getByRole("radio", { name: "Refer to a value using a name", exact: true })
    .check();
  await page.getByRole("button", { name: "Next question" }).click();
  await page
    .getByRole("radio", { name: "Only the name of the app", exact: true })
    .check();
  await page.getByRole("button", { name: "Previous question" }).click();
  await expect(
    page.getByRole("radio", {
      name: "Refer to a value using a name",
      exact: true,
    }),
  ).toBeChecked();
  await page.getByRole("button", { name: "Finish early & review" }).click();
  await expect(page.locator(".ref-test-score")).toHaveText(
    "1/5 correct · 3 unanswered",
  );
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.getByRole("button", { name: "Choose another session" }).click();
  await page
    .getByRole("radio", { name: "10 minutes · 10 questions", exact: true })
    .check();
  await page.getByRole("button", { name: "Start Quick Test" }).click();
  await expect(page.getByRole("timer")).toHaveText("10:00");
  await page.clock.fastForward(600001);
  await expect(
    page.getByRole("heading", { name: "Time is up — let’s review" }),
  ).toBeVisible();
  await expect(page.locator(".ref-test-score")).toHaveText(
    "0/10 correct · 10 unanswered",
  );
  await page.screenshot({
    path: `test-results/quick-test-review-${info.project.name}.png`,
    fullPage: true,
  });
});
test("revision cards support buttons, swipe and read-aloud fallback", async ({
  page,
}, info) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "speechSynthesis", {
      value: { getVoices: () => [], cancel: () => {} },
      configurable: true,
    });
  });
  await page.goto("/preview/revision");
  await expect(
    page.getByRole("heading", { name: "A name for a value", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Listen to this point", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText(
    "No local English voice",
  );
  await page.getByRole("button", { name: "Next point", exact: false }).click();
  await expect(
    page
      .getByRole("heading", { name: "Values can change", exact: true })
      .first(),
  ).toBeVisible();
  await page.locator(".ref-revision-card").dispatchEvent("touchstart", {
    touches: [{ identifier: 1, clientX: 120, clientY: 260 }],
  });
  await page.locator(".ref-revision-card").dispatchEvent("touchend", {
    changedTouches: [{ identifier: 1, clientX: 122, clientY: 170 }],
  });
  await expect(page.locator(".ref-revision-card h2")).toHaveText(
    "The value has a type",
  );
  await page
    .getByRole("button", { name: "Previous point", exact: true })
    .click();
  await expect(page.locator(".ref-revision-card h2")).toHaveText(
    "Values can change",
  );
  await page
    .getByText("Read all five points together", { exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Read before updating", exact: true }),
  ).toBeVisible();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  for (const width of [320, 375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await page.screenshot({
    path: `test-results/revision-notes-${info.project.name}.png`,
    fullPage: true,
  });
});
