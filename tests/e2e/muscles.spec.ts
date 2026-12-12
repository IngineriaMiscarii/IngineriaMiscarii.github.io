import { test, expect } from "@playwright/test";
import { joints } from "../../src/features/muscles/jointData";
import { coordinationQuestion } from "../../src/features/muscles/muscleTypesData";
test("progresul rămâne în sesiune când scrierea în storage este blocată", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Storage blocked", "QuotaExceededError");
    };
  });
  await page.goto("/#/muschi");
  await page.getByRole("button", { name: "Neted", exact: true }).click();
  await page
    .getByRole("button", { name: "Excitabilitate", exact: true })
    .click();
  await page
    .getByRole("link", { name: "Simulează articulații", exact: true })
    .click();
  await page.getByRole("link", { name: "Descoperă", exact: true }).click();
  await expect(page.getByText(/^2\/8 obiective completate/)).toBeVisible();
});
test("P2 complet: opt obiective, feedback, rute și progres după refresh", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/#/muschi");
  await page
    .getByRole("button", { name: "Striat cardiac", exact: true })
    .click();
  await expect(page.getByText(/^↻ Mai încearcă/)).toBeVisible();
  await page.getByRole("button", { name: "Neted", exact: true }).click();
  await page
    .getByRole("button", { name: "Excitabilitate", exact: true })
    .click();
  await page
    .getByRole("link", { name: "Simulează articulații", exact: true })
    .click();
  for (const joint of joints) {
    await page.getByRole("button", { name: joint.title, exact: true }).click();
    await page
      .getByRole("button", { name: joint.options[joint.correct], exact: true })
      .click();
    for (const action of joint.actions)
      await page
        .getByRole("button", { name: action, exact: true })
        .press("Enter");
    await expect(
      page.getByText(
        "✓ Articulație completată. Poți continua să experimentezi.",
      ),
    ).toBeVisible();
  }
  await page.getByRole("spinbutton", { name: "Variația în grade" }).fill("90");
  await page.getByRole("button", { name: "Verifică variația" }).click();
  await expect(page.getByText(/^Laborator încheiat/)).toBeVisible();
  await page
    .getByRole("link", { name: "Coordonează mișcarea", exact: true })
    .click();
  for (let i = 0; i < 4; i++)
    await page.getByRole("button", { name: "Pasul următor" }).click();
  await page
    .getByRole("button", { name: coordinationQuestion.options[0], exact: true })
    .click();
  await expect(page.getByText(/^Circuit încheiat/)).toBeVisible();
  await page.getByRole("link", { name: "Vezi progresul modulului →" }).click();
  await page.reload();
  await expect(
    page.getByText("Felicitări! Ai terminat modulul Mușchi."),
  ).toBeVisible();
  expect(errors).toEqual([]);
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    ),
  ).toBe(true);
});
test("animația se oprește la pauză, reset și schimbarea rutei", async ({
  page,
}) => {
  await page.goto("/#/muschi/simulator");
  const slider = page.getByRole("slider");
  await page.getByRole("button", { name: "Redă lent" }).click();
  await expect
    .poll(async () => Number(await slider.inputValue()))
    .toBeGreaterThan(0);
  await page.getByRole("button", { name: "Pauză", exact: true }).click();
  const paused = await slider.inputValue();
  await page.waitForTimeout(150);
  await expect(slider).toHaveValue(paused);
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(slider).toHaveValue("0");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("1");
  await page.getByRole("button", { name: "Redă lent" }).click();
  await page.getByRole("button", { name: "Gleznă", exact: true }).click();
  await expect(slider).toHaveValue("0");
  await page
    .getByRole("link", { name: "Coordonează mișcarea", exact: true })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "De la comandă la mișcare",
      exact: true,
    }),
  ).toBeVisible();
});
test("mișcare redusă și layout la 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#/muschi/simulator");
  await expect(page.getByRole("button", { name: "Redă lent" })).toBeDisabled();
  for (const joint of joints) {
    await page.getByRole("button", { name: joint.title, exact: true }).click();
    await page
      .getByRole("button", { name: joint.actions[0], exact: true })
      .click();
    await expect(page.getByRole("slider")).toHaveValue(String(joint.max));
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    ).toBe(true);
  }
  await page
    .getByRole("link", { name: "Coordonează mișcarea", exact: true })
    .click();
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    ),
  ).toBe(true);
});
