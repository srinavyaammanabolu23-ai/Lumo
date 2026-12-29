import { chromium, expect } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 1000 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const cards = [];
  for (const [route, title, file] of [
    ["/preview/courses", "1. Choose a learning path", "learning-paths"],
    ["/preview/programming", "2. Choose a subject", "programming-courses"],
    ["/preview/programming/java", "3. Choose a topic", "java-topics"],
    [
      "/preview/learn/python/project-report",
      "4. Learn, play and practice",
      "python-project-report",
    ],
  ]) {
    await page.goto(`http://127.0.0.1:3000${route}`);
    await page.locator("h1").waitFor();
    await page
      .locator("img")
      .evaluateAll((images) =>
        Promise.all(images.map((image) => image.decode())),
      );
    const bytes = await page.screenshot({
      path: `test-results/${file}-preview.png`,
      fullPage: true,
    });
    cards.push(
      `<article><h2>${title}</h2><a href="http://127.0.0.1:3000${route}"><img alt="${title}" src="data:image/png;base64,${bytes.toString("base64")}" /></a></article>`,
    );
  }
  await page.goto("http://127.0.0.1:3000/preview/games");
  await page
    .getByLabel("Choose a subject", { exact: true })
    .selectOption("expressjs");
  await page.getByRole("link", { name: "Play Predict the Result" }).click();
  await page.getByRole("radio", { name: "Welcome", exact: true }).check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.locator(".success-celebration")).toBeVisible();
  await page.screenshot({
    path: "test-results/express-direct-game-preview.png",
    fullPage: true,
  });
  await page.goto("http://127.0.0.1:3000/preview/programming");
  await page.setViewportSize({ width: 375, height: 812 });
  await page.screenshot({
    path: "test-results/programming-courses-mobile-preview.png",
    fullPage: true,
  });
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>LUMO · Programming Languages</title><style>*{box-sizing:border-box}body{margin:0;padding:28px;font-family:Arial,sans-serif;background:linear-gradient(130deg,#f4eafd,#f0f8ff,#fff0f7);color:#10165e}h1{font-size:28px;margin:0 0 10px}p{color:#435782}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}article{background:#ffffffbd;padding:14px;border:1px solid #d7e3fc;border-radius:12px}h2{font-size:19px;margin:0 0 14px}img{width:100%;display:block;border-radius:8px}</style><h1>LUMO · Programming Languages</h1><p>Python · C · C++ · Java · JavaScript · Node.js · Express.js · SQL</p><main class="grid">${cards.join("")}</main><p>Actual working previews · 192 topics · The same learning flow in every subject · Coding remains text/self-review.</p></html>`;
  await writeFile("test-results/lumo-multi-subject-review.html", html);
  await page.setViewportSize({ width: 2000, height: 1200 });
  await page.setContent(html);
  await page
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode())),
    );
  await page.screenshot({
    path: "test-results/lumo-multi-subject-review.png",
    fullPage: true,
  });
  if (errors.length) throw new Error(errors.join("\n"));
  console.log(
    "Captured the subject hierarchy, grouped Java topics, Python project, Express direct game and mobile subject cards without page errors.",
  );
} finally {
  await browser.close();
}
