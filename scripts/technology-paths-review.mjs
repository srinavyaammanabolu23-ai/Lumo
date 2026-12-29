import { chromium } from "@playwright/test";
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
    [
      "/preview/programming",
      "Programming Languages",
      "languages-with-roadmaps",
    ],
    ["/preview/devops", "DevOps & Deployment", "devops-path"],
    [
      "/preview/roadmap/docker",
      "Docker introduction & roadmap",
      "docker-roadmap",
    ],
    ["/preview/roadmap/swift", "Swift introduction & roadmap", "swift-roadmap"],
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
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("http://127.0.0.1:3000/preview/devops");
  await page.screenshot({
    path: "test-results/devops-path-mobile-preview.png",
    fullPage: true,
  });
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>LUMO technology paths</title><style>*{box-sizing:border-box}body{margin:0;padding:28px;font-family:Arial,sans-serif;background:linear-gradient(130deg,#f4eafd,#f0f8ff,#fff0f7);color:#10165e}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}article{background:#ffffffbd;padding:14px;border:1px solid #d7e3fc;border-radius:12px}h2{font-size:19px;margin:0 0 14px}img{width:100%;display:block;border-radius:8px}</style><h1>LUMO · Technology paths</h1><p>Rust, Kotlin and Swift: Programming Languages · Docker and Jenkins: DevOps &amp; Deployment</p><p>Five planned courses with introductions and topic roadmaps; eight existing lesson previews remain available.</p><main class="grid">${cards.join("")}</main></html>`;
  await writeFile("test-results/lumo-technology-paths-review.html", html);
  await page.setViewportSize({ width: 2000, height: 1200 });
  await page.setContent(html);
  await page
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode())),
    );
  await page.screenshot({
    path: "test-results/lumo-technology-paths-review.png",
    fullPage: true,
  });
  if (errors.length) throw new Error(errors.join("\n"));
  console.log(
    "Captured technology categories, Docker/Swift introductions and mobile DevOps without page errors.",
  );
} finally {
  await browser.close();
}
