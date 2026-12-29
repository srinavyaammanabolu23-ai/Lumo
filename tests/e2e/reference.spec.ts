import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { previewScreens } from "../../src/modules/reference/content";
import { pythonCourse } from "../../src/modules/curriculum/courses";
async function access(page: Page) {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(result.violations).toEqual([]);
}
test("guest guide is code-free and reserves practice for full topics", async ({
  page,
}, info) => {
  await page.goto("/");
  await access(page);
  await page.getByRole("link", { name: "Try a Demo", exact: false }).click();
  await expect(
    page.getByRole("heading", { name: "Discover Variables in Python" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "One score label, a changing total",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.locator(".concept-story li")).toHaveCount(3);
  await expect(
    page.locator("pre, code, textarea, input[type=radio]"),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Your first learning notes" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Inside every topic" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Summary", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Explain a variable in your own words" }),
  ).toBeVisible();
  await page.getByText("See one possible explanation", { exact: true }).click();
  await expect(page.locator("#summary details p")).toContainText(
    "the score changes from 10 to 15",
  );
  await access(page);
  await page.screenshot({
    path: `test-results/reference-loop-preview-${info.project.name}.png`,
    fullPage: true,
  });
  await page.goto("/explore/programming-languages/python");
  await expect(page.locator(".ref-topic-row.unlocked")).toHaveCount(1);
  await expect(page.locator(".ref-topic-row.locked")).toHaveCount(
    pythonCourse.lessons.length - 1,
  );
  await page.locator(".ref-topic-row.unlocked").click();
  await expect(page).toHaveURL(/guest\/variables/);
  for (const route of ["/guest/loops", "/demo/python/for-loops"]) {
    await page.goto(route);
    await expect(page).toHaveURL(/guest\/variables/);
    await expect(page.locator("pre, code")).toHaveCount(0);
  }
  await page.goto("/explore/programming-languages/python/for-loops");
  await expect(
    page.getByRole("heading", { name: "This topic is locked in Guest Mode" }),
  ).toBeVisible();
  await expect(page.locator("pre, code, .guided-content")).toHaveCount(0);
});
test("full loop owner preview completes games, recall and saved notes", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/preview/topic");
  await page.getByRole("button", { name: "See the visualization" }).click();
  await page
    .getByRole("button", { name: "Run Visualization", exact: true })
    .click();
  await expect(
    page.getByText("Iteration 1: i is 0.", { exact: false }),
  ).toBeVisible();
  await access(page);
  await page.screenshot({
    path: `test-results/reference-loop-preview-${info.project.name}.png`,
    fullPage: true,
  });
  await page.getByRole("button", { name: "Play the 3 loop games" }).click();
  await page
    .getByRole("radio", { name: "Wrong indentation", exact: true })
    .check();
  await page
    .getByRole("button", { name: "Submit Answer", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Let’s trace it together." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Try Again" }).click();
  await page.getByRole("radio", { name: "Missing colon", exact: true }).check();
  await page
    .getByRole("button", { name: "Submit Answer", exact: true })
    .click();
  await page.getByRole("button", { name: "Next Question" }).click();
  await page.getByRole("radio", { name: "1", exact: true }).check();
  await page
    .getByRole("button", { name: "Submit Answer", exact: true })
    .click();
  await page.getByRole("button", { name: "Next Question" }).click();
  for (const number of ["0", "1", "2", "3", "4"])
    await page.getByRole("button", { name: number, exact: true }).click();
  await page
    .getByRole("button", { name: "Submit Answer", exact: true })
    .click();
  await page.getByRole("button", { name: "Next Question" }).click();
  await expect(
    page.locator(".ref-stat-grid").getByText("3/3", { exact: true }),
  ).toBeVisible();
  await expect(page.locator('[data-badge="games"]')).toContainText("✓ Earned");
  await page.getByRole("button", { name: "Go to Quick Recall" }).click();
  for (const answer of ["0 1 2 3", "No output"]) {
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Submit", exact: true }).click();
    await page
      .getByRole("button", {
        name: answer === "No output" ? "Back to Summary" : "Next Question",
      })
      .click();
  }
  await expect(
    page.locator(".ref-stat-grid").getByText("2/2", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Write your notes" }).click();
  await page
    .getByLabel("Your notes", { exact: true })
    .fill("The stop value is excluded.");
  await page.reload();
  await page.getByRole("button", { name: "Notes", exact: true }).click();
  await expect(page.getByLabel("Your notes", { exact: true })).toHaveValue(
    "The stop value is excluded.",
  );
  expect(errors).toEqual([]);
});
test("all account screens show demo labels, reflow and remain accessible", async ({
  page,
}, info) => {
  test.setTimeout(180000);
  for (const [screen] of previewScreens) {
    await page.goto(`/preview/${screen}`);
    await expect(
      page.getByText("Design preview · Demo data · No signed-in account", {
        exact: true,
      }),
    ).toBeVisible();
    await access(page);
    await page.screenshot({
      path: `test-results/reference-${screen}-${info.project.name}.png`,
      fullPage: true,
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await page.goto("/register");
  await access(page);
  await page.getByRole("button", { name: "Continue with Email" }).click();
  await expect(page.getByLabel("Email address", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Send sign-in link" }),
  ).toBeDisabled();
  await page.goto("/onboarding");
  await expect(page).toHaveURL(/\/login$/);
});
test("notes editor, calendar, calculator, profile and admin preview work", async ({
  page,
}) => {
  await page.goto("/preview/notes");
  await page.getByRole("button", { name: "+ New Note", exact: true }).click();
  await page.getByLabel("Title", { exact: true }).fill("A new loop note");
  await page
    .getByLabel("Your note", { exact: true })
    .fill("Loop body repeats once per item.");
  await page.getByRole("button", { name: "Save Note", exact: true }).click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "A new loop note", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Delete A new loop note", exact: true })
    .click();
  await page.getByRole("button", { name: "Delete Note", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "A new loop note", exact: true }),
  ).toHaveCount(0);
  await page.goto("/preview/calendar");
  await page.clock.setFixedTime(new Date("2026-10-06T06:30:00Z"));
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "October 2026" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next month", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "November 2026" }),
  ).toBeVisible();
  await page.goto("/preview/calculator");
  for (const key of ["(", "2", "+", "3", ")", "×", "4", "="])
    await page.getByRole("button", { name: key, exact: true }).click();
  await expect(
    page.getByLabel("Calculator display", { exact: true }),
  ).toHaveText("20");
  await page.goto("/preview/settings");
  await page.getByRole("button", { name: "Edit Profile", exact: true }).click();
  await page.getByLabel("Display name", { exact: true }).fill("Ari");
  await page.getByRole("button", { name: "Save Preview Profile" }).click();
  await expect(
    page.getByRole("heading", { name: "Ari", exact: true }),
  ).toBeVisible();
  await page.goto("/preview/admin");
  await page.getByRole("button", { name: /Topics Manage topics/ }).click();
  await page.getByLabel("Content title", { exact: true }).fill("Loops preview");
  await page
    .getByRole("button", { name: "Publish Preview", exact: true })
    .click();
  await expect(
    page.getByText("Published in the preview only.", { exact: false }),
  ).toBeVisible();
});
