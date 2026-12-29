import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("industry context opens on hover, keyboard focus and tap and closes accessibly", async ({
  page,
}) => {
  await page.goto("/preview/programming");
  const trigger = page.getByRole("button", {
    name: "Industry context for Python",
    exact: true,
  });
  const panel = page.getByRole("region", {
    name: "Python industry context",
    exact: true,
  });
  await trigger.hover();
  await expect(panel).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(panel).toBeHidden();
  await trigger.focus();
  await expect(panel).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(
    panel.getByRole("button", {
      name: "Close industry context for Python",
      exact: true,
    }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(panel.getByRole("link")).toBeFocused();
  await expect(panel.getByRole("link")).toHaveAttribute("href", /github.blog/);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(panel).toBeHidden();
  await trigger.click();
  await expect(panel).toBeVisible();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await panel
    .getByRole("button", {
      name: "Close industry context for Python",
      exact: true,
    })
    .click();
  await expect(panel).toBeHidden();
});

test("blocked storage reports theme status immediately and keeps the session preference across navigation", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error("Blocked");
    };
    Storage.prototype.setItem = () => {
      throw new Error("Blocked");
    };
  });
  await page.goto("/preview/settings");
  await expect(
    page.getByText("Theme applies for this session; storage is unavailable.", {
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Theme", { exact: true }).selectOption("dark");
  await page.getByRole("link", { name: "LUMO home", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Preview navigation" })
    .getByRole("link", { name: "Settings", exact: true })
    .click();
  await expect(page.getByLabel("Theme", { exact: true })).toHaveValue("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByLabel("Theme", { exact: true }).selectOption("system");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByLabel("Theme", { exact: true })).toHaveValue("system");
});

test("calendar dates stay circular without overlapping and the reminder checkbox stays next to its label", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-10-06T06:30:00Z"));
  await page.goto("/preview/calendar");
  for (const width of [320, 375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const first = await page
      .getByRole("button", { name: "Select 2026-10-01", exact: true })
      .boundingBox();
    const next = await page
      .getByRole("button", { name: "Select 2026-10-02", exact: true })
      .boundingBox();
    expect(first!.width).toBeCloseTo(first!.height, 1);
    expect(first!.x + first!.width).toBeLessThanOrEqual(next!.x);
    const input = await page.getByLabel("Remind me at a time").boundingBox();
    expect(input!.width).toBeLessThanOrEqual(32);
    const label = page.locator(".application-inline-label");
    const text = await label.evaluate((element) => {
      const node = [...element.childNodes].find(
        (child) =>
          child.nodeType === Node.TEXT_NODE && child.textContent?.trim(),
      );
      const range = document.createRange();
      range.selectNodeContents(node!);
      const box = range.getBoundingClientRect();
      return { x: box.x, y: box.y };
    });
    expect(text.x - input!.x - input!.width).toBeLessThanOrEqual(24);
    expect(text.x).toBeGreaterThan(input!.x);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});
