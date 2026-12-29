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
  await page.goto("http://127.0.0.1:3000/preview/games");
  await expect(page.locator(".game-library-card")).toHaveCount(3);
  await expect(page.getByText("Ready to play", { exact: true })).toHaveCount(3);
  await page.screenshot({
    path: "test-results/games-library-preview.png",
    fullPage: true,
  });
  await page
    .locator(".ref-app-main")
    .screenshot({ path: "test-results/lumo-games-library-closeup.png" });
  await page.getByRole("link", { name: "Play Predict the Result" }).click();
  await page.getByRole("radio", { name: "6", exact: true }).check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.locator(".success-celebration")).toBeVisible();
  await page.screenshot({
    path: "test-results/direct-game-preview.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Play again" }).click();
  await expect(
    page.getByRole("radio", { name: "6", exact: true }),
  ).not.toBeChecked();
  await page.getByRole("link", { name: "Games library", exact: false }).click();
  await expect(
    page.getByText("✓ Completed · replay welcome", { exact: true }),
  ).toHaveCount(1);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.screenshot({
    path: "test-results/games-library-mobile-preview.png",
    fullPage: true,
  });
  if (errors.length) throw new Error(errors.join("\n"));
  console.log(
    "Captured Games library and direct play; replay preserved completion; no page errors.",
  );
} finally {
  await browser.close();
}
