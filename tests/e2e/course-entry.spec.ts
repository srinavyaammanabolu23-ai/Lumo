import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { programmingCourses } from "../../src/modules/curriculum/courses";

test("visitors browse every syllabus and account entry preserves their topic", async ({
  page,
}, info) => {
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Main navigation", exact: true })
    .getByRole("link", { name: "Courses", exact: true })
    .click();
  await expect(page).toHaveURL(/\/explore\/programming-languages$/);
  for (const course of programmingCourses) {
    await page
      .getByRole("link", { name: `View ${course.title} topics →`, exact: true })
      .click();
    await expect(page).toHaveURL(
      `/explore/programming-languages/${course.slug}`,
    );
    await expect(
      page.getByRole("heading", { name: course.title, exact: true, level: 1 }),
    ).toBeVisible();
    await expect(page.locator(".ref-topic-row")).toHaveCount(
      course.lessons.length,
    );
    await expect(page.locator("pre, code, input[type=radio]")).toHaveCount(0);
    await page
      .getByRole("link", { name: "← Programming languages", exact: true })
      .click();
  }
  await page.goto("/");
  await page
    .locator(
      '.marketing-subjects a[href="/explore/programming-languages/java"]',
    )
    .click();
  await page.locator('.ref-topic-row[href*="%2Fvariables"]').click();
  const destination = "/app/learn/java/variables";
  await expect(page).toHaveURL(/\/register\?next=/);
  expect(new URL(page.url()).searchParams.get("next")).toBe(destination);
  await page.getByRole("link", { name: "Log in", exact: true }).click();
  await expect(page).toHaveURL(/\/login\?next=/);
  expect(new URL(page.url()).searchParams.get("next")).toBe(destination);
  await page
    .getByRole("link", { name: "Create an account", exact: true })
    .click();
  await expect(page).toHaveURL(/\/register\?next=/);
  expect(new URL(page.url()).searchParams.get("next")).toBe(destination);
  await page.goto("/onboarding?next=%2Fapp%2Flearn%2Fjava%2Fvariables");
  await expect(page).toHaveURL(/\/login\?next=/);
  expect(new URL(page.url()).searchParams.get("next")).toBe(destination);
  for (const theme of ["light", "dark"]) {
    await page.goto("/explore/programming-languages/java");
    await page.evaluate(
      (value) => localStorage.setItem("lumo.theme.v1", value),
      theme,
    );
    await page.reload();
    await expect(page).toHaveTitle(/LUMO/);
    const accessibility = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(accessibility.violations).toEqual([]);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: `verification-artifacts/2026-10-14/course-${info.project.name}-${theme}.png`,
    });
  }
  expect(errors).toEqual([]);
});
