import { expect, test } from "@playwright/test";
test("readable storage with failed writes keeps tasks in session and does not repeat undeliverable reminders", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-10-06T06:30:00Z"));
  await page.addInitScript(() => {
    Reflect.set(window, "quotaNotificationAttempts", 0);
    localStorage.setItem(
      "lumo.planner.v1",
      JSON.stringify({
        version: 1,
        enabled: true,
        tasks: [
          {
            id: "due",
            title: "Stored due task",
            date: "2026-10-06",
            remindAt: 1,
            done: false,
            notified: false,
          },
        ],
      }),
    );
    Storage.prototype.setItem = () => {
      throw new Error("Quota exhausted");
    };
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: class {
        static permission = "granted";
        constructor() {
          Reflect.set(
            window,
            "quotaNotificationAttempts",
            Reflect.get(window, "quotaNotificationAttempts") + 1,
          );
        }
      },
    });
  });
  await page.goto("/preview/calendar");
  await expect(page.locator(".application-task-list li")).toContainText(
    "Stored due task",
  );
  await expect(
    page.getByRole("complementary", { name: "Learning reminders" }),
  ).toHaveCount(0);
  await expect(
    page.getByText("Reminders are paused because LUMO could not save", {
      exact: false,
    }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Dismiss storage warning", exact: true })
    .click();
  await page
    .getByLabel("Task title", { exact: true })
    .fill("Quota session task");
  await page.getByLabel("Remind me at a time").check();
  await page.getByLabel("Reminder time", { exact: true }).fill("23:59");
  await page.getByRole("button", { name: "Next month", exact: true }).click();
  await page.getByRole("button", { name: "Add task", exact: true }).click();
  await expect(
    page.getByText("Task kept for this session only", { exact: false }),
  ).toBeVisible();
  await expect(page.getByLabel("Remind me at a time")).toBeEnabled();
  await page.getByLabel("Remind me at a time").uncheck();
  await expect(page.getByLabel("Remind me at a time")).toBeDisabled();
  await page
    .getByRole("switch", { name: "Learning Reminders", exact: false })
    .click();
  await expect(
    page.getByRole("switch", { name: "Learning Reminders", exact: false }),
  ).not.toBeChecked();
  expect(
    await page.evaluate(() => Reflect.get(window, "quotaNotificationAttempts")),
  ).toBe(0);
  await page
    .getByRole("navigation", { name: "Preview navigation" })
    .getByRole("link", { name: "Settings", exact: true })
    .click();
  await page.getByLabel("Theme", { exact: true }).selectOption("dark");
  await expect(
    page.getByText("Theme applies for this session", { exact: false }),
  ).toBeVisible();
  await page.getByRole("link", { name: "LUMO home", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Preview navigation" })
    .getByRole("link", { name: "Settings", exact: true })
    .click();
  await expect(page.getByLabel("Theme", { exact: true })).toHaveValue("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
