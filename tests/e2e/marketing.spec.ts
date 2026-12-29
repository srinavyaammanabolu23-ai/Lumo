import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("public showcase and account layouts work in both themes", async ({
  page,
}, info) => {
  test.setTimeout(240000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const subject of ["python", "java", "javascript", "sql"])
    expect(
      (await page.request.get(`/preview/programming/${subject}`)).status(),
    ).toBe(200);
  for (const theme of ["light", "dark"]) {
    await page.goto("/");
    await page.evaluate(
      (value) => localStorage.setItem("lumo.theme.v1", value),
      theme,
    );
    await page.reload();
    await expect(
      page.getByRole("heading", { name: "From concepts to confidence." }),
    ).toBeVisible();
    if (info.project.name === "desktop") {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.evaluate(() => {
        const story = document.getElementById("learning-story")!;
        const top = story.getBoundingClientRect().top + scrollY;
        window.scrollTo(0, top + (story.offsetHeight - innerHeight) * 0.52);
      });
      await expect(
        page.getByRole("heading", { name: "Check what clicked." }),
      ).toBeVisible();
      await page.screenshot({
        path: `verification-artifacts/2026-10-10/story-${info.project.name}-${theme}.png`,
      });
    }
    await page
      .getByRole("button", { name: "6. Remember", exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: "Leave with something that stays." }),
    ).toBeVisible();
    if (info.project.name === "mobile")
      await page.locator(".marketing-story-window").screenshot({
        path: `verification-artifacts/2026-10-10/story-${info.project.name}-${theme}.png`,
      });
    await page
      .getByRole("button", { name: "1. Understand", exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: "An idea you can picture." }),
    ).toBeVisible();
    for (const route of ["/", "/register", "/login", "/onboarding"]) {
      await page.goto(route);
      await expect(page).toHaveTitle(/LUMO/);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(results.violations).toEqual([]);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.screenshot({
        path: `verification-artifacts/2026-10-10/${route === "/" ? "showcase" : route.slice(1)}-${info.project.name}-${theme}.png`,
        fullPage: route !== "/",
      });
    }
  }
  expect(errors).toEqual([]);
});

test("guest entry distinguishes signup and login without bypassing authentication", async ({
  page,
}) => {
  await page.goto("/guest");
  await page
    .getByRole("link", { name: "Already have an account? Log in" })
    .click();
  await expect(page).toHaveURL(/\/login/);
  await expect(
    page.getByRole("heading", { name: "Welcome back to LUMO" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Create an account", exact: true })
    .click();
  await expect(page).toHaveURL(/\/register/);
  await expect(
    page.getByRole("heading", { name: "Create your LUMO account" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Continue with Google" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Continue with Email" }).click();
  await expect(page.getByLabel("Email address", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Send sign-in link" }),
  ).toBeDisabled();
  await expect(
    page.getByRole("link", { name: "Preview account setup" }),
  ).toHaveCount(0);
  await page.goto("/app/dashboard");
  await expect(page).toHaveURL(/\/login$/);
});

test("showcase has a readable no-script fallback", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 375, height: 812 },
  });
  const fallback = await context.newPage();
  await fallback.goto("http://127.0.0.1:3100/");
  await fallback
    .getByText("Read the complete learning journey", { exact: true })
    .click();
  await expect(
    fallback.getByText("Remember: Leave with something that stays.", {
      exact: true,
    }),
  ).toBeVisible();
  await context.close();
});
