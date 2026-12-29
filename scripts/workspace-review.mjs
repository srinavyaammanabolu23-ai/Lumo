import { chromium, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
try {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    reducedMotion: "reduce",
    baseURL: "http://127.0.0.1:3000",
  });
  const page = await context.newPage();
  await page.goto("/preview/learn/java/variables");
  await page.getByRole("button", { name: "Continue to games" }).click();
  await page.getByRole("link", { name: "LUMO home", exact: true }).click();
  await expect(page.locator(".ref-continue")).toContainText(
    "Paused at: Play games",
  );
  await page.screenshot({
    path: "test-results/workspace-home-light.png",
    fullPage: true,
  });
  await page.goto("/preview/programming");
  await page.getByLabel("Industry context for Python", { exact: true }).hover();
  console.log(
    "Industry information visible on hover:",
    await page.locator(".industry-popover").first().isVisible(),
  );
  await page.getByLabel("Industry context for Python", { exact: true }).click();
  await page.screenshot({
    path: "test-results/workspace-catalogue-light.png",
    fullPage: true,
  });
  await page.goto("/preview/settings");
  await page.getByLabel("Theme", { exact: true }).selectOption("dark");
  await page.goto("/preview/dashboard");
  await page.screenshot({
    path: "test-results/workspace-home-dark.png",
    fullPage: true,
  });
  await page.goto("/preview/calendar");
  await page
    .getByLabel("Task title", { exact: true })
    .fill("Review Java variables");
  await page.getByRole("button", { name: "Add task", exact: true }).click();
  await page.screenshot({
    path: "test-results/workspace-calendar-dark.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/preview/dashboard");
  await page.screenshot({
    path: "test-results/workspace-home-dark-mobile.png",
    fullPage: true,
  });
  console.log(
    "Captured light/dark desktop and mobile workspace views using an isolated browser session.",
  );
} finally {
  await browser.close();
}
