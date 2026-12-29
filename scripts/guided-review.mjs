import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
const screens = [
  [
    "explore",
    "01 / What LUMO offers",
    "A clear explanation of the six lesson stages.",
  ],
  [
    "topics",
    "02 / Choose a Python topic",
    "20 introductory topics, grouped into a learning path.",
  ],
  [
    "overview",
    "03 / Understand the concept",
    "Read the explanation and trace a worked example.",
  ],
  [
    "games",
    "04 / Play three games",
    "Match concepts, build a sequence and predict a result.",
  ],
  [
    "coding",
    "05 / Apply the idea",
    "After MCQs, try two coding prompts and review solutions.",
  ],
  [
    "summary",
    "06 / Reflect and keep notes",
    "Review your practice and write what you want to remember.",
  ],
];
const cards = await Promise.all(
  screens.map(async ([name, title, detail]) => {
    const bytes = await readFile(`test-results/guided-${name}-desktop.png`);
    return `<article><h2>${title}</h2><div class="screen"><img src="data:image/png;base64,${bytes.toString("base64")}" alt="${title}"></div><p>${detail}</p></article>`;
  }),
);
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>LUMO guided learning preview</title><style>
*{box-sizing:border-box}body{margin:0;padding:30px;font-family:"Segoe UI",Arial,sans-serif;color:#171952;background:linear-gradient(130deg,#efe5ff,#eef5ff 55%,#ffeef7)}header{margin-bottom:24px}h1{font-size:28px;margin:0 0 8px;letter-spacing:-1px}header p{margin:0;color:#52628b;font-size:14px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}article{background:#ffffffce;border:1px solid #dce4ff;border-radius:15px;padding:15px;overflow:hidden}h2{font-size:17px;margin:0 0 13px;letter-spacing:-.4px}.screen{height:430px;background:#f6f8ff;border:1px solid #e5e8fa;border-radius:8px;overflow:hidden}.screen img{display:block;width:100%;height:100%;object-fit:contain;object-position:top}article p{font-size:12px;color:#53618b;line-height:1.5;margin:12px 0 0}footer{font-size:12px;color:#59638c;margin-top:20px}
</style><header><h1>LUMO · Guided learning preview</h1><p>Explore → learning area → language → topic → explanation, games, notes, practice and summary</p></header><main class="grid">${cards.join("")}</main><footer>Actual working screens. Coding answers are text-only and self-reviewed. Notes and progress are saved in this browser when storage is available.</footer></html>`;
await writeFile("test-results/lumo-guided-review.html", html);
const browser = await chromium.launch(
  process.env.CI ? {} : { channel: "msedge" },
);
try {
  const page = await browser.newPage({
    viewport: { width: 1680, height: 1240 },
    deviceScaleFactor: 1,
  });
  await page.setContent(html);
  await page
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode())),
    );
  await page.screenshot({
    path: "test-results/lumo-guided-review.png",
    fullPage: true,
  });
  console.log(
    "Created the guided learning overview from actual browser captures.",
  );
} finally {
  await browser.close();
}
