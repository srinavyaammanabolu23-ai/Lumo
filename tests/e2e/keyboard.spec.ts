import { test, expect, type Page } from "@playwright/test";

// Activate only by Tab/Enter; no pointer clicks or programmatic focus.
async function activate(page: Page, name: string) {
  const target = page.getByRole("button", {
    name: name.replace(/ →$/, ""),
    exact: true,
  });
  for (let count = 0; count < 80; count++) {
    if (
      await target.evaluate((element) => element === document.activeElement)
    ) {
      await page.keyboard.press("Enter");
      return;
    }
    await page.keyboard.press("Tab");
  }
  throw new Error(`Keyboard could not reach ${name}`);
}
test("complete the sample and optional application using the keyboard", async ({
  page,
}) => {
  await page.goto("/preview/legacy-loop");
  await expect(
    page.getByRole("button", { name: "Process next item" }),
  ).toBeVisible();
  await activate(page, "Process next item →");
  await activate(page, "Try Next Item →");
  await activate(page, "A little hint");
  await activate(page, "Another hint");
  await expect(
    page.getByText("Both hints shown", { exact: true }),
  ).toBeDisabled();
  await activate(page, "Choose Mug");
  await activate(page, "Reveal & inspect →");
  await activate(page, "Read the full explanation");
  await activate(page, "Continue →");
  for (const labels of [
    ["Tea", "Bread", "Apple"],
    ["Moon", "Sun", "Sun", "Star"],
    ["Hello Nia", "Hello Ari"],
    [],
    ["Dawn", "Dusk"],
  ]) {
    if (labels[0] === "Moon") {
      await activate(page, "Insert after position 2");
      await activate(page, "Add Sun");
    } else if (labels[0] === "Dawn") {
      await activate(page, "Remove Rain at position 2");
    } else if (labels.length)
      for (const label of labels) await activate(page, `Add ${label}`);
    else await activate(page, "Predict no result");
    await activate(page, "Reveal & inspect →");
    await activate(page, "Read the full explanation");
    await activate(page, "Continue →");
  }
  await expect(
    page.getByText("Sample completed", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Optional playlist activity: reviewed."),
  ).toBeVisible();
  await activate(page, "Reset sample");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Keep learning" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Reset sample" }),
  ).toBeFocused();
});
