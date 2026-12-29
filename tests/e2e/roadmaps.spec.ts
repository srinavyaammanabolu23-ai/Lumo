import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  subjectRoadmaps,
  roadmapHref,
} from "../../src/modules/catalog/roadmaps";

test("languages and DevOps tools have distinct paths and honest roadmap availability", async ({
  page,
}) => {
  await page.goto("/preview/courses");
  await page
    .getByRole("link", { name: "Programming Languages", exact: false })
    .click();
  await expect(page.locator('[data-course-status="available"]')).toHaveCount(8);
  await expect(page.locator('[data-course-status="planned"]')).toHaveCount(3);
  for (const title of ["Rust", "Kotlin", "Swift"]) {
    await expect(
      page.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
  }
  await expect(
    page.getByRole("heading", { name: "Docker", exact: true }),
  ).toHaveCount(0);
  await page.goto("/preview/courses");
  await page
    .getByRole("link", { name: "DevOps & Deployment", exact: false })
    .click();
  await expect(page.locator('[data-course-status="planned"]')).toHaveCount(2);
  await page
    .getByRole("link", { name: "View Docker roadmap", exact: false })
    .click();
  await expect(
    page.getByRole("heading", { name: "Docker", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "← DevOps & Deployment", exact: true })
    .click();
  await page
    .getByRole("link", { name: "View Jenkins roadmap", exact: false })
    .click();
  await expect(
    page.getByText("CI/CD automation server", { exact: true }),
  ).toBeVisible();
  for (const track of ["programming-languages", "devops-deployment"]) {
    for (const subject of subjectRoadmaps.filter(
      (item) =>
        (track === "programming-languages") ===
        (item.category === "Programming Languages"),
    )) {
      await page.goto(`/explore/${track}`);
      await page
        .getByRole("link", {
          name: `View ${subject.title} roadmap`,
          exact: false,
        })
        .click();
      await expect(page).toHaveURL(
        (url) =>
          url.pathname === "/login" &&
          url.searchParams.get("next") === `/app/roadmap/${subject.slug}`,
      );
      await expect(
        page.getByRole("heading", { name: "Welcome back to LUMO" }),
      ).toBeVisible();
    }
  }
  await page.goto("/explore");
  await page
    .getByRole("link", { name: "DevOps & Deployment", exact: false })
    .click();
  await expect(
    page.getByRole("heading", { name: "DevOps & Deployment", exact: true }),
  ).toBeVisible();
});

test("every new introduction and roadmap is accessible, responsive and excludes unavailable activity links", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const route of [
    "/preview/devops",
    ...subjectRoadmaps.map((subject) => roadmapHref(subject.slug)),
  ]) {
    await page.goto(route);
    await expect(
      page.getByText(/Planned course/, { exact: false }).first(),
    ).toBeVisible();
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze()
      ).violations,
    ).toEqual([]);
    if (route.includes("/roadmap/")) {
      await expect(page.locator(".roadmap-topic-list > li")).toHaveCount(8);
      await expect(
        page.getByText(/Lessons, games and assignments for/),
      ).toBeVisible();
      await expect(
        page.locator('a[href^="/preview/learn/"], a[href^="/preview/games/"]'),
      ).toHaveCount(0);
      await expect(page.locator("#resources a").first()).toHaveAttribute(
        "href",
        /^https:\/\//,
      );
    }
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
  const response = await page.goto("/preview/roadmap/not-a-subject");
  expect(response?.status()).toBe(404);
  expect(errors).toEqual([]);
  await page.goto("/preview/devops");
  await page.screenshot({
    path: `test-results/devops-${info.project.name}.png`,
    fullPage: true,
  });
});
