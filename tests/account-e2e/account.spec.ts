import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";
import { navigation } from "../../src/modules/reference/content";

async function signIn(page: Page, email: string, destination?: string) {
  await page.goto(
    destination
      ? `/register?next=${encodeURIComponent(destination)}`
      : "/register",
  );
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Continue with Email" }).click();
  await page.getByLabel("Email address", { exact: true }).fill(email);
  await page.getByRole("button", { name: "Send sign-in link" }).click();
  await expect(page.getByRole("status")).toContainText(
    "sign-in link will arrive",
  );
  const response = await page.request.get(
    "http://127.0.0.1:9099/emulator/v1/projects/demo-lumo/oobCodes",
  );
  expect(response.ok()).toBe(true);
  const codes = (await response.json()).oobCodes as {
    email: string;
    oobLink: string;
  }[];
  const code = codes.filter((c) => c.email === email).at(-1)!;
  expect(code).toBeTruthy();
  const providerLink = new URL(code.oobLink);
  const link = new URL("/login/email", "http://127.0.0.1:3200");
  if (destination) {
    // Assert the actual provider callback retained the selected topic.
    const continuation = new URL(providerLink.searchParams.get("continueUrl")!);
    expect(continuation.searchParams.get("next")).toBe(destination);
    link.searchParams.set("next", destination);
  }
  for (const [key, value] of providerLink.searchParams)
    link.searchParams.set(key, value);
  await page.goto(link.href);
  await page.getByLabel("Email address", { exact: true }).fill(email);
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Finish sign-in" }).click();
  return link.href;
}

test("verified accounts onboard, save privately, resume and never inherit another account or preview", async ({
  page,
}) => {
  test.setTimeout(240000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/app/dashboard");
  await expect(page).toHaveURL(/\/login(?:\?next=.*)?$/);
  // Old browser preview records must not be silently imported into a real account.
  await page.evaluate(() =>
    localStorage.setItem(
      "lumo.preview.notes.v1",
      JSON.stringify([
        {
          id: "old",
          title: "Old preview note",
          text: "Private local draft",
          date: "2026-10-11",
        },
      ]),
    ),
  );
  const email = `learner-a-${Date.now()}@example.test`;
  const usedLink = await signIn(page, email);
  await expect(page).toHaveURL(/\/onboarding$/);
  await page.getByLabel("What should we call you?").fill("Ari");
  await page
    .getByRole("button", { name: "Open my learning workspace" })
    .click();
  await expect(page).toHaveURL(/\/app\/dashboard$/);
  await expect(
    page.getByRole("heading", { name: "Hello, Ari!", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "LUMO home", exact: true }).click();
  await expect(page).toHaveURL(/\/app\/dashboard$/);
  await page.goto("/app/notes");
  await expect(page.getByText("Old preview note", { exact: true })).toHaveCount(
    0,
  );
  await expect(page.getByText("Loops Summary", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "+ New Note", exact: true }).click();
  await page.getByLabel("Title", { exact: true }).fill("Ari’s account note");
  await page
    .getByLabel("Your note", { exact: true })
    .fill("Variables remember changing values.");
  await page.getByRole("button", { name: "Save Note", exact: true }).click();
  await expect(
    page.getByText("Private account · Changes saved", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Ari’s account note", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("No cloud account", { exact: false }),
  ).toHaveCount(0);
  await expect(page.getByText("Personal note", { exact: true })).toBeVisible();
  const axe = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(axe.violations).toEqual([]);
  await page.screenshot({
    path: "verification-artifacts/account-notes.png",
    fullPage: true,
  });
  await page.goto("/app/learn/java/variables");
  await page.getByRole("button", { name: "Continue to games" }).click();
  await expect(
    page.getByText("Private account · Changes saved", { exact: true }),
  ).toBeVisible();
  await page.goto("/app/dashboard");
  await expect(page.locator(".ref-continue")).toContainText(
    "Java · Topic 2 of 24",
  );
  // Navigation must stay inside the private account and identify its own page.
  for (const [id, title] of navigation.filter(([id]) => id !== "admin")) {
    const nav = page.getByRole("navigation", {
      name: "Workspace navigation",
      exact: true,
    });
    await nav.getByRole("link", { name: title, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/app/${id}$`));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      nav.getByRole("link", { name: title, exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      page.getByText("Design preview · Demo data", { exact: false }),
    ).toHaveCount(0);
    await expect(
      nav.getByRole("link", { name: "Admin preview", exact: true }),
    ).toHaveCount(0);
  }
  await page.goto("/app/settings");
  await expect(
    page.getByText("Private account · Changes saved", { exact: true }),
  ).toBeVisible();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download my learning data" }).click();
  const download = await downloadPromise;
  const exported = JSON.parse(await readFile((await download.path())!, "utf8"));
  expect(exported.version).toBe(1);
  expect(exported.records["lumo.preview.notes.v1"]).toContain(
    "Ari’s account note",
  );
  expect(JSON.stringify(exported)).not.toContain("Old preview note");
  expect(exported.unsavedKeys).toEqual([]);
  // An account reload must not persist learning records into browser localStorage.
  expect(
    await page.evaluate(() => localStorage.getItem("lumo.preview.notes.v1")),
  ).toContain("Old preview note");
  await page.goto("/app/admin");
  await expect(
    page.getByRole("heading", { name: "This page isn’t here." }),
  ).toBeVisible();
  await page.goto("/app/dashboard");
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await expect(page).toHaveURL(/\/login(?:\?next=.*)?$/);
  await page.goto(usedLink);
  await page.getByLabel("Email address", { exact: true }).fill(email);
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Finish sign-in" }).click();
  await expect(page.getByRole("status")).toContainText("could not be used");
  await signIn(page, `learner-b-${Date.now()}@example.test`);
  await expect(page).toHaveURL(/\/onboarding$/);
  await page.getByLabel("What should we call you?").fill("Bea");
  await page
    .getByRole("button", { name: "Open my learning workspace" })
    .click();
  await expect(page).toHaveURL(/\/app\/dashboard$/);
  await expect(page.locator(".ref-continue")).toContainText(
    "No saved learning position",
  );
  await page.goto("/app/notes");
  await expect(
    page.getByText("Ari’s account note", { exact: true }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await expect(page).toHaveURL(/\/login(?:\?next=.*)?$/);
  await signIn(page, email);
  await expect(page).toHaveURL(/\/app\/dashboard$/);
  await expect(
    page.getByRole("heading", { name: "Welcome back, Ari!", exact: true }),
  ).toBeVisible();
  await page.goto("/app/notes");
  await expect(
    page.getByRole("button", { name: "Ari’s account note", exact: true }),
  ).toBeVisible();
  await page.goto("/app/learn/java/variables");
  await page
    .getByRole("button", { name: "Reset this lesson", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Reset lesson and notes", exact: true })
    .click();
  await expect(
    page.getByText("Private account · Changes saved", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Overview", exact: true }),
  ).toBeVisible();
  await page.goto("/app/notes");
  await expect(
    page.getByRole("button", { name: "Ari’s account note", exact: true }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("email sign-in and first-time setup return to the chosen topic", async ({
  page,
}) => {
  test.setTimeout(180000);
  const destination = "/app/learn/java/variables";
  await page.goto(destination);
  await expect(page).toHaveURL(/\/login\?next=/);
  expect(new URL(page.url()).searchParams.get("next")).toBe(destination);
  await signIn(page, `course-entry-${Date.now()}@example.test`, destination);
  await expect(page).toHaveURL(/\/onboarding\?next=/);
  expect(new URL(page.url()).searchParams.get("next")).toBe(destination);
  await page.getByLabel("What should we call you?").fill("Course learner");
  await page
    .getByRole("button", { name: "Open my learning workspace" })
    .click();
  await expect(page).toHaveURL(destination);
  await expect(
    page.getByRole("heading", { name: "Overview", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Private account · Changes saved", { exact: true }),
  ).toBeVisible();
});
