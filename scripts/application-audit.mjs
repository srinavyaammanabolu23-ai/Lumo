import { chromium, expect } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const results = [];
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const name of [
    "Home",
    "Learn",
    "Games",
    "Practice",
    "Notes",
    "Progress",
    "Calendar",
    "Calculator",
    "Settings",
    "Admin preview",
    "Quick Test",
    "Revision notes",
    "Badges",
  ]) {
    await page.goto("http://127.0.0.1:3000/preview/dashboard");
    const entry = page
      .getByRole("navigation", { name: "Preview navigation" })
      .getByRole("link", { name, exact: true });
    const destination = await entry.getAttribute("href");
    await entry.click();
    await expect(page).toHaveURL(`http://127.0.0.1:3000${destination}`);
    results.push({
      name,
      url: page.url(),
      heading: await page.locator("h1").first().textContent(),
      selected: await page
        .locator('.ref-shell-menu [aria-current="page"]')
        .allTextContents(),
      buttons: await page.locator("button").count(),
      selects: await page.locator("select").count(),
    });
  }
  await page.getByRole("link", { name: "LUMO home", exact: true }).click();
  await expect(page).toHaveURL("http://127.0.0.1:3000/preview/dashboard");
  results.push({ name: "App logo destination", url: page.url() });
  await page.goto("http://127.0.0.1:3000/preview/programming/python");
  await page.getByRole("button", { name: "Overview", exact: true }).click();
  const actions = await page.locator(".ref-app-main a").evaluateAll((links) =>
    links
      .filter((link) =>
        /Start the first topic|Open the Games library/.test(link.textContent),
      )
      .map((link) => {
        const r = link.getBoundingClientRect();
        return {
          text: link.textContent,
          x: r.x,
          y: r.y,
          width: r.width,
          height: r.height,
        };
      }),
  );
  results.push({ name: "Course overview action bounds", actions });
  await page.screenshot({
    path: "test-results/application-audit-overview.png",
    fullPage: true,
  });
  await writeFile(
    "test-results/application-audit.json",
    JSON.stringify({ results, errors }, null, 2),
  );
  console.log(JSON.stringify({ results, errors }, null, 2));
} finally {
  await browser.close();
}
