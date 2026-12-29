import { chromium, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 1000 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("http://127.0.0.1:3000/preview/recall");
  await page.getByRole("radio", { name: "0 1 2 3", exact: true }).check();
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.locator(".success-celebration")).toBeVisible();
  await page.screenshot({
    path: "test-results/celebration-preview.png",
    fullPage: true,
  });
  await page.locator(".success-celebration").screenshot({
    path: "test-results/lumo-celebration-closeup.png",
  });

  await page.goto("http://127.0.0.1:3000/preview/learn/python/variables");
  await page
    .getByRole("button", { name: "Continue to games", exact: false })
    .click();
  await page.goto("http://127.0.0.1:3000/preview/badges");
  await expect(page.locator('[data-badge="overview"]')).toContainText(
    "✓ Earned",
  );
  await expect(
    page.getByRole("link", { name: "Badges", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await page.screenshot({
    path: "test-results/badges-preview.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.screenshot({
    path: "test-results/badges-preview-mobile.png",
    fullPage: true,
  });
  if (errors.length) throw new Error(errors.join("\n"));
  console.log(
    "Captured correct-answer celebration and locally earned badge previews without page errors.",
  );
} finally {
  await browser.close();
}
