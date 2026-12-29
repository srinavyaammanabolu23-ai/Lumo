import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { navigation } from "../../src/modules/reference/content";
import { programmingCourses } from "../../src/modules/curriculum/courses";
import { questionsForSubject } from "../../src/modules/workspace/practice-content";

async function accessible(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    results.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    })),
  ).toEqual([]);
}
async function noOverflow(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
}
test("every workspace navigation entry has its own route and selected state, and the logo returns Home", async ({
  page,
}) => {
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/preview/dashboard");
  for (const [id, title] of navigation) {
    const nav = page.getByRole("navigation", { name: "Preview navigation" });
    await nav.getByRole("link", { name: title, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/preview/${id}$`));
    await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
    await expect(
      nav.getByRole("link", { name: title, exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await page.getByRole("link", { name: "LUMO home", exact: true }).click();
    await expect(page).toHaveURL(/preview\/dashboard$/);
  }
  await page.goto("/preview/quick-test");
  await page.getByRole("button", { name: "Start Quick Test" }).click();
  await expect(page.getByRole("timer")).toBeVisible();
  await page
    .getByRole("navigation", { name: "Preview navigation" })
    .getByRole("link", { name: "Practice", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Practice", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("radio")).toHaveCount(0);
  await page
    .getByRole("navigation", { name: "Preview navigation" })
    .getByRole("link", { name: "Quick Test", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Start Quick Test" }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("Home resumes the actual subject, chapter and stage and Progress and saved concepts reflect activity", async ({
  page,
}) => {
  await page.goto("/preview/dashboard");
  await expect(
    page.getByText("No saved learning position yet.", { exact: false }),
  ).toBeVisible();
  await page.goto("/preview/learn/java/variables");
  await page.getByRole("button", { name: "Continue to games" }).click();
  await page.getByRole("link", { name: "LUMO home", exact: true }).click();
  const card = page.locator(".ref-continue");
  await expect(card).toContainText("Java · Topic 2 of 24");
  await expect(card).toContainText("Paused at: Play games");
  await expect(card.getByRole("progressbar")).toHaveAttribute("value", "13");
  await card.getByRole("link", { name: "Continue", exact: false }).click();
  await expect(page).toHaveURL(/preview\/learn\/java\/variables$/);
  await expect(
    page.getByRole("heading", { name: "Play games", exact: true }),
  ).toBeVisible();
  await page.goto("/preview/progress");
  await page.getByRole("button", { name: "Topics", exact: true }).click();
  await expect(page.locator(".application-progress-row")).toHaveCount(1);
  await expect(page.locator(".application-progress-row")).toContainText("Java");
  await page.getByLabel("Show topics").selectOption("finished");
  await expect(page.locator(".application-progress-row")).toHaveCount(0);
  await page.goto("/preview/notes");
  await page
    .getByRole("button", { name: "Saved Concepts", exact: true })
    .click();
  await expect(
    page.getByText("No topic notes saved yet", { exact: false }),
  ).toBeVisible();
});
test("work areas filter the catalogue and overview actions have a gap at narrow widths", async ({
  page,
}) => {
  await page.goto("/preview/programming");
  await page.getByLabel("Filter by work area").selectOption("Frontend");
  await expect(page.locator('[data-course-status="available"]')).toHaveCount(1);
  await expect(page.locator('[data-course-status="available"]')).toContainText(
    "JavaScript",
  );
  await page.getByLabel("Filter by work area").selectOption("Database");
  await expect(page.locator('[data-course-status="available"]')).toContainText(
    "SQL",
  );
  await page.getByLabel("Filter by work area").selectOption("All areas");
  await page.getByLabel("Find a subject").fill("Python");
  const signal = page.getByLabel("Industry context for Python", {
    exact: true,
  });
  await signal.click();
  await expect(page.locator(".industry-popover")).toBeVisible();
  await expect(page.locator(".industry-popover")).toContainText("2025");
  await expect(page.locator(".industry-popover a")).toHaveAttribute(
    "href",
    /github.blog/,
  );
  await accessible(page);
  await page.goto("/preview/programming/python");
  await page.getByRole("button", { name: "Overview", exact: true }).click();
  for (const width of [320, 375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const first = await page
      .getByRole("link", { name: "Start the first topic" })
      .boundingBox();
    const second = await page
      .getByRole("link", { name: "Open the Games library" })
      .boundingBox();
    expect(first).not.toBeNull();
    expect(second).not.toBeNull();
    const horizontal = Math.max(
      first!.x - second!.x - second!.width,
      second!.x - first!.x - first!.width,
    );
    const vertical = Math.max(
      first!.y - second!.y - second!.height,
      second!.y - first!.y - first!.height,
    );
    expect(Math.max(horizontal, vertical)).toBeGreaterThanOrEqual(10);
    await noOverflow(page);
  }
});
test("calendar uses circular dates and supports persistent task creation, editing, completion and confirmed deletion", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-10-06T06:30:00Z"));
  await page.goto("/preview/calendar");
  const date = page.getByRole("button", {
    name: "Select 2026-10-06",
    exact: true,
  });
  await expect(date).toHaveAttribute("aria-pressed", "true");
  const size = await date.boundingBox();
  expect(size!.width).toBe(size!.height);
  expect(await date.evaluate((el) => getComputedStyle(el).borderRadius)).toBe(
    "50%",
  );
  await page
    .getByLabel("Task title", { exact: true })
    .fill("Review Java collections");
  await page.getByLabel("Remind me at a time").check();
  await page.getByLabel("Reminder time", { exact: true }).fill("00:01");
  await page.getByRole("button", { name: "Add task", exact: true }).click();
  await expect(
    page.getByText("Choose a reminder time in the future."),
  ).toBeVisible();
  await page.getByLabel("Reminder time", { exact: true }).fill("23:59");
  await page.getByRole("button", { name: "Add task", exact: true }).click();
  await expect(page.locator(".application-task-list li")).toHaveCount(1);
  await page.reload();
  await expect(page.locator(".application-task-list li")).toContainText(
    "Review Java collections",
  );
  await page
    .getByRole("button", { name: "Edit Review Java collections", exact: true })
    .click();
  await page
    .getByLabel("Task title", { exact: true })
    .fill("Finish Java notes");
  await page
    .getByRole("button", { name: "Save task changes", exact: true })
    .click();
  await page
    .getByRole("checkbox", { name: "Finish Java notes", exact: true })
    .check();
  await expect(page.locator(".task-complete")).toHaveText("Finish Java notes");
  await page
    .getByRole("button", { name: "Delete Finish Java notes", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Cancel deletion", exact: true })
    .click();
  await expect(page.locator(".application-task-list li")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Delete Finish Java notes", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm task deletion", exact: true })
    .click();
  await expect(page.locator(".application-task-list li")).toHaveCount(0);
  await page.getByRole("button", { name: "Next month", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "November 2026" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Today", exact: true }).click();
  await expect(date).toHaveAttribute("aria-pressed", "true");
  await accessible(page);
});
test("reminders show only due unfinished tasks once and denied permission is handled", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: class {
        static permission = "denied";
        static async requestPermission() {
          return "denied";
        }
      },
    });
    if (!localStorage.getItem("reminder-test-seeded")) {
      localStorage.setItem("reminder-test-seeded", "yes");
      const task = {
        id: "a",
        title: "Review due task",
        date: "2026-10-06",
        remindAt: 1,
        done: false,
        notified: false,
      };
      localStorage.setItem(
        "lumo.planner.v1",
        JSON.stringify({
          version: 1,
          enabled: false,
          tasks: [
            task,
            { ...task, id: "b", title: "Completed task", done: true },
            {
              ...task,
              id: "c",
              title: "Future task",
              remindAt: 8640000000000000,
            },
          ],
        }),
      );
    }
  });
  await page.goto("/preview/settings");
  await expect(
    page.getByRole("complementary", { name: "Learning reminders" }),
  ).toContainText("Review due task");
  await expect(
    page.getByRole("complementary", { name: "Learning reminders" }),
  ).not.toContainText("Completed task");
  await page
    .getByRole("button", {
      name: "Dismiss reminder: Review due task",
      exact: true,
    })
    .click();
  await page
    .getByRole("switch", { name: "Learning Reminders", exact: false })
    .click();
  await expect(
    page.getByText("Permission was not granted", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByRole("switch", { name: "Learning Reminders", exact: false }),
  ).not.toBeChecked();
  await page.reload();
  await expect(
    page.getByRole("complementary", { name: "Learning reminders" }),
  ).toHaveCount(0);
});
test("blocked storage produces useful fallback messages", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error("Blocked for test");
    };
    Storage.prototype.setItem = () => {
      throw new Error("Blocked for test");
    };
  });
  await page.goto("/preview/calendar");
  await expect(page.getByLabel("Remind me at a time")).toBeDisabled();
  await page.getByLabel("Task title", { exact: true }).fill("Session task");
  await page.getByRole("button", { name: "Add task", exact: true }).click();
  await expect(
    page.getByText("Task kept for this session only", { exact: false }),
  ).toBeVisible();
  await expect(page.locator(".application-task-list li")).toContainText(
    "Session task",
  );
  await page.goto("/preview/settings");
  await page.getByLabel("Theme", { exact: true }).selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(
    page.getByText("Theme applies for this session", { exact: false }),
  ).toBeVisible();
  await page.getByRole("link", { name: "LUMO home", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
test("calculator recovers from invalid input and every admin preview editor validates its title", async ({
  page,
}) => {
  await page.goto("/preview/calculator");
  for (const key of ["1", "÷", "0", "="])
    await page.getByRole("button", { name: key, exact: true }).click();
  await expect(
    page.getByLabel("Calculator display", { exact: true }),
  ).toHaveText("Cannot divide by zero.");
  await page.getByRole("button", { name: "C", exact: true }).click();
  for (const key of ["9", "−", "4", "="])
    await page.getByRole("button", { name: key, exact: true }).click();
  await expect(
    page.getByLabel("Calculator display", { exact: true }),
  ).toHaveText("5");
  await page.goto("/preview/admin");
  for (const category of ["Courses", "Topics", "Lessons", "Activities"]) {
    await page
      .locator(".ref-admin-grid")
      .getByRole("button", { name: new RegExp(`^${category}`) })
      .click();
    await page.getByLabel("Content title", { exact: true }).fill("");
    await page
      .getByRole("button", { name: "Publish Preview", exact: true })
      .click();
    await expect(
      page.getByText("Published in the preview only.", { exact: false }),
    ).toHaveCount(0);
    await page
      .getByLabel("Content title", { exact: true })
      .fill(`${category} audit sample`);
    await page
      .getByRole("button", { name: "Save Preview", exact: true })
      .click();
    await expect(
      page.getByText(`${category} change saved in this preview session only.`, {
        exact: true,
      }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Publish Preview", exact: true })
      .click();
    await expect(
      page.getByText("No live content was changed.", { exact: false }),
    ).toBeVisible();
  }
});
test("granted browser reminders deliver once across tabs and corrupted planner data recovers", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: class {
        static permission = "default";
        static async requestPermission() {
          this.permission = "granted";
          return "granted";
        }
        constructor() {
          localStorage.setItem(
            "native-reminder-count",
            String(
              Number(localStorage.getItem("native-reminder-count") || 0) + 1,
            ),
          );
        }
      },
    });
  });
  await page.goto("/preview/calendar");
  await page
    .getByRole("switch", { name: "Learning Reminders", exact: false })
    .click();
  await expect(
    page.getByRole("switch", { name: "Learning Reminders", exact: false }),
  ).toBeChecked();
  await page
    .getByLabel("Task title", { exact: true })
    .fill("Deliver this reminder");
  await page.getByRole("button", { name: "Add task", exact: true }).click();
  await page.evaluate(() => {
    const record = JSON.parse(localStorage.getItem("lumo.planner.v1")!);
    record.tasks[0].remindAt = Date.now() - 1;
    localStorage.setItem("lumo.planner.v1", JSON.stringify(record));
    window.dispatchEvent(new Event("focus"));
  });
  await expect(
    page.getByRole("complementary", { name: "Learning reminders" }),
  ).toContainText("Deliver this reminder");
  await expect
    .poll(() =>
      page.evaluate(() => localStorage.getItem("native-reminder-count")),
    )
    .toBe("1");
  const second = await page.context().newPage();
  await second.goto("/preview/calendar");
  await expect(
    second.getByRole("complementary", { name: "Learning reminders" }),
  ).toHaveCount(0);
  expect(
    await second.evaluate(() => localStorage.getItem("native-reminder-count")),
  ).toBe("1");
  await second.evaluate(() =>
    localStorage.setItem("lumo.planner.v1", "broken-json"),
  );
  await second.reload();
  await expect(
    second.getByText("Unreadable planner data could not be loaded", {
      exact: false,
    }),
  ).toBeVisible();
  await second.getByLabel("Task title", { exact: true }).fill("Fresh task");
  await second.getByRole("button", { name: "Add task", exact: true }).click();
  await expect(second.locator(".application-task-list li")).toContainText(
    "Fresh task",
  );
  await second.reload();
  await expect(second.locator(".application-task-list li")).toHaveCount(1);
  await second.close();
});
test("both themes persist and all sections remain accessible and reflow in dark mode", async ({
  page,
}, info) => {
  test.setTimeout(240000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/preview/settings");
  await page.getByLabel("Theme", { exact: true }).selectOption("dark");
  await page.reload();
  await expect(page.getByLabel("Theme", { exact: true })).toHaveValue("dark");
  const routes = [
    ...navigation.map(([id]) => `/preview/${id}`),
    "/preview/programming",
    "/preview/programming/python",
    "/preview/learn/java/variables",
    "/preview/games/python/variables/match",
    "/guest/variables",
    "/register",
    "/",
  ];
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("h1").first()).toBeVisible();
    await accessible(page);
    await noOverflow(page);
  }
  await page.goto("/preview/dashboard");
  await page.screenshot({
    path: `test-results/workspace-dark-${info.project.name}.png`,
    fullPage: true,
  });
  await page.setViewportSize({ width: 320, height: 900 });
  for (const route of [
    "/preview/calendar",
    "/preview/practice",
    "/preview/progress",
    "/preview/programming",
  ]) {
    await page.goto(route);
    await noOverflow(page);
  }
  await page.goto("/preview/settings");
  await page.emulateMedia({ colorScheme: "dark" });
  await page.getByLabel("Theme", { exact: true }).selectOption("system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByLabel("Theme", { exact: true }).selectOption("light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(errors).toEqual([]);
});
test("Practice, Quick Test, Revision and Badges selectors support every subject without starting unwanted sessions", async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.goto("/preview/practice");
  for (const course of programmingCourses) {
    await page
      .getByRole("combobox", { name: "Practice subject", exact: true })
      .selectOption(course.slug);
    const lesson = course.lessons[0]!;
    await page
      .getByRole("combobox", { name: "Practice topic", exact: true })
      .selectOption(lesson.slug);
    await expect(page.getByRole("radio")).toHaveCount(0);
    await page.getByRole("button", { name: "Start topic practice" }).click();
    for (const [i, question] of lesson.quiz.entries()) {
      const card = page.locator(".question-card").nth(i);
      if (i === 0) {
        await card
          .getByRole("radio", {
            name: question.options.find((x) => x !== question.answer)!,
            exact: true,
          })
          .check();
        await card.getByRole("button", { name: "Check answer" }).click();
        await card
          .getByText("Show a concept reminder", { exact: true })
          .click();
        await expect(card).toContainText(question.explanation);
      }
      await card
        .getByRole("radio", { name: question.answer, exact: true })
        .check();
      await card.getByRole("button", { name: "Check answer" }).click();
    }
    await expect(
      page.getByText("2/2 questions completed", { exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Restart these questions" }).click();
    await expect(
      page.getByText("0/2 questions completed", { exact: true }),
    ).toBeVisible();
    await page
      .getByRole("combobox", { name: "Practice topic", exact: true })
      .selectOption(course.lessons[1]!.slug);
  }
  await page.goto("/preview/quick-test");
  for (const course of programmingCourses) {
    await page
      .getByRole("combobox", { name: "Quick test subject", exact: true })
      .selectOption(course.slug);
    await page
      .getByRole("combobox", { name: "Quick test topic", exact: true })
      .selectOption("all");
    await expect(
      page.getByRole("radio", { name: "5 minutes · 5 questions", exact: true }),
    ).toBeVisible();
  }
  await page
    .getByRole("combobox", { name: "Quick test subject", exact: true })
    .selectOption("sql");
  await page.getByRole("button", { name: "Start Quick Test" }).click();
  const question = questionsForSubject("sql", "all", 5)[0]!;
  await page
    .getByRole("radio", {
      name: question.options[question.correct]!,
      exact: true,
    })
    .check();
  await page
    .getByRole("button", { name: "Finish early & review", exact: true })
    .click();
  await expect(page.getByText("1/5", { exact: true })).toBeVisible();
  await page.goto("/preview/revision");
  for (const course of programmingCourses) {
    await page
      .getByRole("combobox", { name: "Revision subject", exact: true })
      .selectOption(course.slug);
    await expect(
      page
        .getByRole("combobox", { name: "Revision topic", exact: true })
        .locator("option"),
    ).toHaveCount(course.lessons.length);
    await expect(page.getByText("Point 1 of 5", { exact: true })).toBeVisible();
  }
  await page.goto("/preview/badges");
  await expect(
    page.getByRole("heading", { name: "Your first little win is waiting" }),
  ).toBeVisible();
  await expect(page.locator(".collection-count")).toHaveText("0 earned");
});
