import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function seed(page: Page) {
  await page.clock.setFixedTime(new Date("2026-10-09T06:30:00Z"));
  await page.addInitScript(() => {
    if (localStorage.getItem("presentation-seeded")) return;
    localStorage.setItem("presentation-seeded", "yes");
    const base = {
      version: 1,
      overview: true,
      stage: 1,
      games: [false, false, false],
      quiz: [false, false],
      notes: "",
      drafts: ["", ""],
      coding: ["pending", "pending"],
    };
    localStorage.setItem(
      "lumo.lesson.java.preview-variables.v1",
      JSON.stringify(base),
    );
    localStorage.setItem(
      "lumo.lesson.python.preview-variables.v1",
      JSON.stringify({
        ...base,
        stage: 5,
        games: [true, true, true],
        quiz: [true, true],
        drafts: ["first answer", "second answer"],
        coding: ["reviewed", "reviewed"],
      }),
    );
    localStorage.setItem(
      "lumo.workspace.last-topic.v1",
      JSON.stringify({ version: 1, course: "java", topic: "variables" }),
    );
    localStorage.setItem(
      "lumo.planner.v1",
      JSON.stringify({
        version: 1,
        enabled: false,
        tasks: [
          {
            id: "past",
            title: "Earlier study plan",
            date: "2026-10-05",
            done: false,
            remindAt: null,
            notified: false,
          },
          {
            id: "future",
            title: "Upcoming study plan",
            date: "2026-10-10",
            done: false,
            remindAt: null,
            notified: false,
          },
          {
            id: "done",
            title: "Finished study plan",
            date: "2026-10-01",
            done: true,
            remindAt: null,
            notified: false,
          },
        ],
      }),
    );
  });
}
test("earned patches and course bars reflect actual records across subjects", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/preview/badges");
  await expect(page.locator(".badge-keepsake")).toHaveCount(5);
  await expect(page.locator(".collection-count")).toHaveText("5 earned");
  await page.getByLabel("Your collection").selectOption("java");
  await expect(page.locator(".badge-keepsake")).toHaveCount(1);
  await expect(page.locator(".badge-keepsake")).toContainText(
    "Read the concept",
  );
  await page.getByLabel("Your collection").selectOption("python");
  await expect(page.locator('[data-badge="coding"]')).toContainText(
    "Self-reviewed both",
  );
  await page.evaluate(() => {
    const key = "lumo.lesson.python.preview-variables.v1";
    const record = JSON.parse(localStorage.getItem(key)!);
    record.coding = ["skipped", "skipped"];
    localStorage.setItem(key, JSON.stringify(record));
  });
  await page.reload();
  await expect(page.locator(".badge-keepsake")).toHaveCount(4);
  await expect(page.locator('[data-badge="coding"]')).toHaveCount(0);
  await page.goto("/preview/progress");
  const python = page.getByRole("progressbar", {
    name: "Python topic paths finished",
    exact: true,
  });
  await expect(python).toHaveAttribute("value", "1");
  await expect(python).toHaveAttribute("max", "32");
  await expect(
    page.locator(".application-course-progress").first(),
  ).toContainText("1/32 topics");
});
test("calendar separates previous plans, completed work and undated learning", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/preview/calendar");
  const agenda = page.getByRole("region", { name: "Your agenda", exact: true });
  const learning = page.getByRole("region", {
    name: "Your learning",
    exact: true,
  });
  await expect(agenda).toContainText("Upcoming study plan");
  await expect(agenda).not.toContainText("Earlier study plan");
  await agenda.getByRole("button", { name: "Earlier", exact: true }).click();
  await agenda.getByRole("button", { name: /Earlier study plan/ }).click();
  await expect(page.locator("#selected-day")).toContainText("2026-10-05");
  await expect(page.locator("#selected-day")).toBeFocused();
  await expect(page.locator(".application-task-list")).toContainText(
    "Earlier study plan",
  );
  await agenda.getByRole("button", { name: "Completed", exact: true }).click();
  await expect(agenda).toContainText("Finished study plan");
  await expect(learning).toContainText("Java · Variables");
  await learning.getByRole("button", { name: "Finished", exact: true }).click();
  await expect(learning).toContainText("Python · Variables");
  await expect(learning).toContainText("across all dates");
  await learning
    .getByRole("button", { name: "Plan this topic", exact: false })
    .click();
  await expect(page.getByLabel("Task title", { exact: true })).toHaveValue(
    /^Learn Java:/,
  );
  await page.getByRole("button", { name: "Add task", exact: true }).click();
  await expect(page.locator(".application-task-list li")).toHaveCount(2);
  await page.reload();
  await agenda.getByRole("button", { name: "Earlier", exact: true }).click();
  await expect(agenda).toContainText("Learn Java:");
});
test("career previews are optional, expandable and linked to learning resources", async ({
  page,
}) => {
  await page.goto("/preview/programming");
  await expect(
    page.getByRole("heading", { name: "Choose a direction", exact: true }),
  ).toHaveCount(0);
  await page
    .getByRole("link", { name: "Explore career paths", exact: false })
    .click();
  await expect(page).toHaveURL(/\/preview\/careers$/);
  await expect(page.locator(".career-path")).toHaveCount(6);
  await expect(page.locator(".career-path details[open]")).toHaveCount(0);
  const frontend = page.locator("#frontend");
  await frontend.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(
    frontend.getByRole("heading", { name: "Skills to build" }),
  ).toBeVisible();
  await expect(
    frontend.getByRole("link", { name: /MDN web curriculum/ }),
  ).toHaveAttribute(
    "href",
    "https://developer.mozilla.org/en-US/curriculum/core/",
  );
  await frontend
    .getByRole("link", { name: "JavaScript →", exact: true })
    .click();
  await expect(page).toHaveURL(/\/preview\/programming\/javascript$/);
});
test("pastel surfaces stay readable and reflow across the updated workspace", async ({
  page,
}, info) => {
  test.setTimeout(240000);
  await seed(page);
  for (const theme of ["light", "dark"]) {
    await page.goto("/preview/settings");
    await page.getByLabel("Theme", { exact: true }).selectOption(theme);
    for (const route of [
      "badges",
      "programming",
      "games",
      "practice",
      "quick-test",
      "progress",
      "calendar",
      "careers",
    ]) {
      await page.goto(`/preview/${route}`);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      if (route === "careers") await page.locator("#ai summary").click();
      if (route === "badges")
        await expect(page.locator(".badge-keepsake")).toHaveCount(5);
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze()
        ).violations,
      ).toEqual([]);
      for (const width of [320, 375, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
      }
      await page.setViewportSize(
        info.project.name === "mobile"
          ? { width: 375, height: 812 }
          : { width: 1280, height: 900 },
      );
      await page.screenshot({
        path: `test-results/polish-${route}-${theme}-${info.project.name}.png`,
        fullPage: true,
      });
    }
  }
});
