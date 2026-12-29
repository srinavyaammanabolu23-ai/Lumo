import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

// Render a review document from actual browser captures, not invented screens.
const screens = [
  [
    "home",
    "01 / Home",
    "The supplied logo, pastel environment and a direct sample entry.",
  ],
  [
    "explore",
    "02 / Explore",
    "Five illustrated learning areas and a clear first experience.",
  ],
  [
    "course",
    "03 / Python course",
    "A compact course view with one available topic.",
  ],
  [
    "concept",
    "04 / Visual learning",
    "An operable collection → action → result model.",
  ],
  [
    "change",
    "05 / Interactive prediction",
    "Insert or remove tokens, then reveal and inspect.",
  ],
  [
    "reflection",
    "06 / Reflection",
    "Participation and independent responses stay separate.",
  ],
];
const cards = await Promise.all(
  screens.map(async ([name, title, description]) => {
    const bytes = await readFile(`test-results/review-${name}-desktop.png`);
    return `<article><h2>${title}</h2><div class="screen"><img src="data:image/png;base64,${bytes.toString("base64")}" alt="${title}" /></div><p>${description}</p></article>`;
  }),
);
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>LUMO · Revised visual preview</title><style>
*{box-sizing:border-box}body{margin:0;padding:30px;font-family:"Segoe UI",Arial,sans-serif;color:#171952;background:linear-gradient(130deg,#efe5ff,#eef5ff 55%,#ffeef7)}header{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}h1{font-size:28px;margin:0 0 7px;letter-spacing:-1px}header p{margin:0;color:#52628b;font-size:14px}.badge{background:#fff9;border:1px solid #dadffa;border-radius:10px;padding:11px 16px;font-size:13px;color:#5f43c1}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}article{background:#ffffffce;border:1px solid #dce4ff;border-radius:15px;padding:15px;overflow:hidden}h2{font-size:17px;margin:0 0 13px;letter-spacing:-.4px}.screen{height:395px;background:#f6f8ff;border:1px solid #e5e8fa;border-radius:8px;overflow:hidden;display:flex;align-items:flex-start;justify-content:center}.screen img{display:block;width:100%;height:100%;object-fit:contain;object-position:top}article p{font-size:12px;color:#53618b;line-height:1.5;margin:12px 0 0}footer{font-size:12px;color:#59638c;margin-top:20px}
</style><header><div><h1>LUMO · Revised visual preview</h1><p>Lavender, blush and sky blue · soft glass surfaces · actual working screens</p></div><span class="badge">Milestone 1 · visual review</span></header><main class="grid">${cards.join("")}</main><footer>Visual direction follows the supplied LUMO screen map. The logo uses the supplied image; a standalone brand asset remains pending. Future account, notes and analytics screens are outside this milestone.</footer></html>`;
await writeFile("test-results/lumo-visual-review.html", html);
const browser = await chromium.launch(
  process.env.CI ? {} : { channel: "msedge" },
);
try {
  const page = await browser.newPage({
    viewport: { width: 1680, height: 1200 },
    deviceScaleFactor: 1,
  });
  await page.setContent(html);
  await page
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode())),
    );
  await page.screenshot({
    path: "test-results/lumo-visual-review.png",
    fullPage: true,
  });
  console.log(
    "Created test-results/lumo-visual-review.png and .html from the browser captures.",
  );
} finally {
  await browser.close();
}
