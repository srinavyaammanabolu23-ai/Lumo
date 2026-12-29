import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

// Captures the working application. The overview is a review artifact, not a product route.
const screens = [
  ["/", "Landing Page"],
  ["/guest", "Guest Demo"],
  ["/register", "Create Account"],
  ["/preview/dashboard", "Personalized Dashboard"],
  ["/preview/courses", "Course Selection"],
  ["/preview/course", "Course Page"],
  ["/preview/topic", "Topic Page"],
  ["/preview/game", "Interactive Game"],
  ["/preview/feedback", "Feedback"],
  ["/preview/completion", "Topic Completion"],
  ["/preview/recall", "Quick Recall"],
  ["/preview/notes", "Notes Page"],
  ["/preview/progress", "Progress & Analytics"],
  ["/preview/calendar", "Calendar View"],
  ["/preview/calculator", "Calculator / Tools"],
  ["/preview/settings", "Profile & Settings"],
  ["/preview/admin", "Admin Dashboard"],
  ["/preview/mobile", "Mobile View"],
];
await mkdir("test-results/screen-map", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const errors = [];
const cards = [];
try {
  const page = await browser.newPage({
    viewport: { width: 600, height: 940 },
    reducedMotion: "reduce",
  });
  page.on("pageerror", (error) => errors.push(error.message));
  for (const [index, [route, title]] of screens.entries()) {
    await page.goto(`http://127.0.0.1:3000${route}`);
    await page.locator("h1").first().waitFor();
    await page
      .locator("img")
      .evaluateAll((images) =>
        Promise.all(images.map((image) => image.decode())),
      );
    if (route === "/preview/topic") {
      await page
        .getByRole("button", { name: "Visualize", exact: true })
        .click();
      await page
        .getByRole("button", { name: "Run Visualization", exact: true })
        .click();
    }
    // Capture the actual page at a narrow viewport, including the demo label and navigation.
    await page.evaluate(() => scrollTo(0, 0));
    const bytes = await page.screenshot({
      path: `test-results/screen-map/${String(index + 1).padStart(2, "0")}.png`,
    });
    cards.push(
      `<a class="card" href="http://127.0.0.1:3000${route}"><h2>${index + 1}. ${title}</h2><img src="data:image/png;base64,${bytes.toString("base64")}" alt="Actual ${title} preview" /></a>`,
    );
  }
  if (errors.length) throw new Error(errors.join("\n"));
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>LUMO · All 18 screen previews</title><style>
  *{box-sizing:border-box}body{margin:0;padding:22px;font-family:Arial,sans-serif;color:#0c105d;background:linear-gradient(135deg,#f6eefe,#eff7ff 55%,#edfbfc)}header{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}h1{margin:0 0 6px;font-size:29px}header p{margin:0;color:#435782;font-size:15px}.badge{padding:12px 18px;background:#fff9;border:1px solid #dae4fc;border-radius:10px;font-size:14px}.grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}.card{display:block;background:#ffffffb8;border:1px solid #d3e2fd;border-radius:10px;padding:8px;text-decoration:none;color:inherit;overflow:hidden}.card h2{font-size:15px;min-height:19px;margin:2px 2px 9px}.card img{width:100%;display:block;border-radius:6px}footer{font-size:13px;color:#435782;line-height:1.5;padding-top:14px}
  </style><header><div><h1>LUMO · Complete Screen Map & User Flow</h1><p>Lavender · blush pink · sky blue · actual working application screens</p></div><span class="badge">Guest: code-free Variables guide<br>Account screens: labelled demo data</span></header><main class="grid">${cards.join("")}</main><footer>Click any screen to open its working local preview. This overview follows the supplied 18-screen reference. Google/email sign-in, account persistence and admin publishing are design previews. The guest guide is read-only; full-topic practice remains in labelled previews.</footer></html>`;
  await writeFile("test-results/lumo-screen-map-review.html", html);
  await page.setViewportSize({ width: 1920, height: 1600 });
  await page.setContent(html);
  await page
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode())),
    );
  await page.screenshot({
    path: "test-results/lumo-screen-map-review.png",
    fullPage: true,
  });
  console.log(
    "Captured all 18 working screens without page errors. Overview: test-results/lumo-screen-map-review.png and .html",
  );
} finally {
  await browser.close();
}
