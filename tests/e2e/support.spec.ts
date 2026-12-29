import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

function luminance(rgb: number[]) {
  const linear = rgb.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return linear[0]! * 0.2126 + linear[1]! * 0.7152 + linear[2]! * 0.0722;
}

test("support footer opens truthful pages in both themes without overflow", async ({
  page,
}) => {
  // Eight page audits and two full-page captures share this case's time budget.
  test.setTimeout(120000);
  await page.goto("/preview/dashboard");
  for (const theme of ["light", "dark"]) {
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    const footer = page.getByRole("contentinfo");
    await expect(footer).toContainText("Learn at your pace");
    for (const [label, title] of [
      ["Help & support", "Help & support"],
      ["Privacy", "Privacy at LUMO"],
      ["Terms", "Using LUMO"],
      ["Security", "Security & account status"],
    ] as const) {
      await footer.getByRole("link", { name: label, exact: true }).click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      if (label === "Help & support" || label === "Security")
        await expect(
          page.locator(
            '.information-page a[href="mailto:lumosupport01@gmail.com"]',
          ),
        ).toBeVisible();
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);
      const results = await new AxeBuilder({ page })
        .include(".information-page")
        .include(".site-footer")
        .analyze();
      expect(results.violations).toEqual([]);
      // Axe cannot establish contrast against this gradient reliably.
      const footerColors = await page.evaluate(() => {
        const surface = document.querySelector(".site-footer")!;
        return {
          background: getComputedStyle(surface).backgroundImage,
          foregrounds: Array.from(
            surface.querySelectorAll("a, .footer-status"),
            (element) => getComputedStyle(element).color,
          ),
        };
      });
      const stops = Array.from(
        footerColors.background.matchAll(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/g),
        (match) => match.slice(1).map(Number),
      );
      expect(stops.length).toBeGreaterThan(1);
      for (const foreground of footerColors.foregrounds) {
        const channels = foreground.match(/\d+/g)!.slice(0, 3).map(Number);
        for (const stop of stops) {
          const text = luminance(channels);
          const background = luminance(stop);
          expect(
            (Math.max(text, background) + 0.05) /
              (Math.min(text, background) + 0.05),
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
      if (label === "Help & support") {
        await page.screenshot({
          path: `verification-artifacts/2026-10-10/support-${test.info().project.name}-${theme}.png`,
          fullPage: true,
        });
        await page.locator(".site-footer").screenshot({
          path: `verification-artifacts/2026-10-10/footer-${test.info().project.name}-${theme}.png`,
        });
      }
    }
  }
});
