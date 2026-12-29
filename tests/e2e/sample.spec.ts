import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const route = "/preview/legacy-loop";
async function noOverflow(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
}
async function accessibility(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
}
async function predict(page: Page, labels: string[]) {
  if (await page.locator(".activity-change").count()) {
    await page
      .getByRole("button", { name: "Insert after position 2", exact: true })
      .click();
    await page.getByRole("button", { name: "Add Sun", exact: true }).click();
  } else if (labels.length)
    for (const label of labels)
      await page
        .getByRole("button", { name: `Add ${label}`, exact: true })
        .click();
  else
    await page
      .getByRole("button", { name: "Predict no result", exact: true })
      .click();
  await page.getByRole("button", { name: "Reveal & inspect" }).click();
  while (await page.getByRole("button", { name: "Process next item" }).count())
    await page.getByRole("button", { name: "Process next item" }).click();
  if (await page.getByRole("button", { name: "Inspect empty result" }).count())
    await page.getByRole("button", { name: "Inspect empty result" }).click();
  await page.getByRole("button", { name: "Continue", exact: false }).click();
}
test("guest journey, meaningful retry, recall and optional skip", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator(".ref-feature-strip > div")).toHaveCount(4);
  await accessibility(page);
  await noOverflow(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: `test-results/home-${info.project.name}.png`,
    fullPage: true,
  });
  await page.screenshot({
    path: `test-results/review-home-${info.project.name}.png`,
  });
  // The original learning engine remains covered directly; public navigation now uses topic lessons.
  await page.goto(route);
  await expect(
    page.getByRole("heading", { name: "For each item, repeat an action" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Process next item" }).click();
  await expect(page.getByText("1 of 3 processed")).toBeVisible();
  await accessibility(page);
  await noOverflow(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: `test-results/concept-${info.project.name}.png`,
    fullPage: true,
  });
  await page.locator(".loop-model").screenshot({
    path: `test-results/review-concept-${info.project.name}.png`,
  });
  await page.getByRole("button", { name: "Try Next Item" }).click();
  await page.getByRole("button", { name: "Choose Plant", exact: true }).click();
  await page.getByRole("button", { name: "Reveal & inspect" }).click();
  await expect(page.getByText("Let’s trace it together.")).toBeVisible();
  await page.getByRole("button", { name: "Process next item" }).click();
  await page.getByRole("button", { name: "Process next item" }).click();
  await page.getByRole("button", { name: "Try again", exact: true }).click();
  await page.getByRole("button", { name: "Choose Mug", exact: true }).click();
  await page.getByRole("button", { name: "Reveal & inspect" }).click();
  await page.getByRole("button", { name: "Read the full explanation" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Build the result", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Saved in this browser", { exact: true }),
  ).toBeVisible();
  await predict(page, ["Tea", "Bread", "Apple"]);
  await noOverflow(page);
  await accessibility(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: `test-results/change-${info.project.name}.png`,
    fullPage: true,
  });
  await page.locator(".prediction-panel").screenshot({
    path: `test-results/review-change-${info.project.name}.png`,
  });
  await predict(page, ["Moon", "Sun", "Sun", "Star"]);
  await predict(page, ["Hello Nia", "Hello Ari"]);
  await predict(page, []);
  await expect(page.getByText("100% of sample reviewed")).toBeVisible();
  await page
    .getByRole("button", { name: "Skip optional practice and finish" })
    .click();
  await expect(
    page.getByText("Sample completed", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Correct with support or retry", { exact: true }),
  ).toHaveCount(1);
  await expect(
    page.getByText("Independent first response", { exact: true }),
  ).toHaveCount(4);
  await accessibility(page);
  await noOverflow(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: `test-results/reflection-${info.project.name}.png`,
    fullPage: true,
  });
  await page.locator(".summary-panel").screenshot({
    path: `test-results/review-reflection-${info.project.name}.png`,
  });
  await page.reload();
  await expect(
    page.getByText("Sample completed", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset sample", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await accessibility(page);
  await page
    .getByRole("button", { name: "Reset progress", exact: true })
    .click();
  await expect(page.getByText("0% of sample reviewed")).toBeVisible();
  await page.getByRole("button", { name: "Process next item" }).click();
  await page.getByRole("button", { name: "Reset sample", exact: true }).click();
  await page
    .getByRole("button", { name: "Reset progress", exact: true })
    .click();
  await expect(page.getByText("0 of 3 processed")).toBeVisible();
  expect(errors).toEqual([]);
});
test("hints survive reload; corrupt and unavailable storage recover", async ({
  page,
}) => {
  await page.goto(route);
  await page.getByRole("button", { name: "Try Next Item" }).click();
  await page
    .getByRole("button", { name: "A little hint", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Another hint", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Choose Mug", exact: true }).click();
  await page.getByRole("button", { name: "Reveal & inspect" }).click();
  const evidence = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("lumo.guest.python-for-each.v1")!)
        .evidence["next-item"],
  );
  expect(evidence.firstSupported).toBe(true);
  await page.evaluate(() =>
    localStorage.setItem("lumo.guest.python-for-each.v1", "corrupt"),
  );
  await page.reload();
  await expect(
    page.getByText("Your previous progress couldn’t be restored"),
  ).toBeVisible();
  await page.getByRole("button", { name: "Try Next Item" }).click();
  await expect(
    page.getByText("Saved in this browser", { exact: true }),
  ).toBeVisible();
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage blocked");
      },
    });
  });
  await page.reload();
  await expect(
    page.getByText("Progress isn’t being saved", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Try Next Item" }).click();
  await expect(
    page.getByRole("heading", { name: "What comes next?" }),
  ).toBeVisible();
});
test("catalogue, keyboard entry, reflow and reduced motion", async ({
  page,
}, info) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await page.goto("/explore");
  await accessibility(page);
  await noOverflow(page);
  await page.screenshot({
    path: `test-results/explore-${info.project.name}.png`,
    fullPage: true,
  });
  await page.screenshot({
    path: `test-results/review-explore-${info.project.name}.png`,
  });
  await page.getByRole("link", { name: /Programming Languages/ }).click();
  await page.getByRole("link", { name: /View Python topics/ }).click();

  await accessibility(page);
  await page.screenshot({
    path: `test-results/course-${info.project.name}.png`,
    fullPage: true,
  });
  await page.screenshot({
    path: `test-results/review-course-${info.project.name}.png`,
  });
  await page.locator(".ref-topic-row.unlocked").click();
  const step = page.getByRole("link", { name: "Summary", exact: true });
  await step.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", {
      name: "Explain a variable in your own words",
      exact: true,
    }),
  ).toBeVisible();
  for (const width of [320, 375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await noOverflow(page);
  }
  await page.setViewportSize({ width: 640, height: 900 });
  await page.addStyleTag({ content: "html { font-size: 200%; }" });
  await noOverflow(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});
