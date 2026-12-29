import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const screens = [
    ["/guest", "Code-free Variables guest guide", "guest-guide"],
    ["/preview/quick-test", "5–10 minute Quick Test Board", "quick-test"],
    ["/preview/revision", "Swipeable revision notes", "revision"],
  ];
  const cards = [];
  for (const [route, title, file] of screens) {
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
  if (errors.length) throw new Error(errors.join("\n"));
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>LUMO · Guest and quick revision</title><style>*{box-sizing:border-box}body{margin:0;padding:28px;font-family:Arial,sans-serif;background:linear-gradient(130deg,#f4eafd,#f0f8ff,#fff0f7);color:#10165e}h1{font-size:28px;margin:0 0 10px}p{color:#435782}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}article{background:#ffffffbd;padding:14px;border:1px solid #d7e3fc;border-radius:12px}h2{font-size:19px;margin:0 0 14px}img{width:100%;display:block;border-radius:8px}</style><h1>LUMO · Guest guide & quick revision</h1><p>Guest: overview, notes and summary only · Full-topic roadmap · Labelled practice previews</p><main class="grid">${cards.join("")}</main><p>Actual working pages. Click a screen to open the local preview. Read-aloud uses an available local device voice.</p></html>`;
  await writeFile("test-results/lumo-quick-revision-review.html", html);
  await page.setViewportSize({ width: 1800, height: 1200 });
  await page.setContent(html);
  await page
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode())),
    );
  await page.screenshot({
    path: "test-results/lumo-quick-revision-review.png",
    fullPage: true,
  });
  console.log(
    "Captured code-free guest, quick-test and revision previews without page errors.",
  );
} finally {
  await browser.close();
}
