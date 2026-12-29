import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const results = [];
try {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3000/preview/settings");
  await page.getByLabel("Theme", { exact: true }).selectOption("dark");
  for (const route of [
    "dashboard",
    "courses",
    "games",
    "practice",
    "notes",
    "progress",
    "calendar",
    "calculator",
    "settings",
    "admin",
    "quick-test",
    "revision",
    "badges",
    "programming",
    "programming/python",
    "learn/java/variables",
    "games/python/variables/match",
    "../guest/variables",
    "../register",
    "../",
  ]) {
    const url = new URL(route, "http://127.0.0.1:3000/preview/").href;
    await page.goto(url);
    await page.locator("h1").first().waitFor();
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    results.push({
      url,
      violations: audit.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          html: n.html,
          summary: n.failureSummary,
        })),
      })),
      overflow: await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
    });
  }
  await writeFile(
    "test-results/theme-audit.json",
    JSON.stringify(results, null, 2),
  );
  console.log(
    JSON.stringify(
      results.filter((r) => r.violations.length || r.overflow),
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
