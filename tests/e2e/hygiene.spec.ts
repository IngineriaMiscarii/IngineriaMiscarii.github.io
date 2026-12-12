import { test, expect } from "@playwright/test";
import {
  backpackQuestion,
  spineForms,
  habits,
  specialistQuestion,
} from "../../src/features/hygiene/hygieneData";
import {
  injuries,
  structureOptions,
  conductQuestion,
  safetyActions,
  aidItems,
} from "../../src/features/hygiene/injuryData";
test("P3 complet: patru activități, trei cazuri și progres după refresh", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/#/igiena/rucsac");
  for (const name of ["Umărul stâng", "Umărul drept", "Ambii umeri"])
    await page.getByRole("button", { name, exact: true }).press("Enter");
  await page
    .getByRole("button", { name: backpackQuestion.options[0], exact: true })
    .click();
  await expect(
    page.getByText("Ai explorat distribuția sarcinii!"),
  ).toBeVisible();
  await page.getByRole("link", { name: "Coloana vertebrală", exact: true }).click();
  for (const [i, form] of spineForms.entries())
    await page
      .getByRole("combobox", {
        name: `Descriere pentru cardul ${String.fromCharCode(65 + i)}`,
      })
      .selectOption(form.id);
  for (const habit of habits)
    await page
      .getByRole("button", { name: habit.options[habit.correct], exact: true })
      .click();
  await page
    .getByRole("button", { name: specialistQuestion.options[1], exact: true })
    .click();
  await expect(
    page.getByText("Ai conectat observația cu alegerile de protecție!"),
  ).toBeVisible();
  await page.getByRole("link", { name: "Traumatisme", exact: true }).click();
  await expect(
    page.getByRole("heading", {
      name: "Accident pe terenul de sport",
      exact: true,
    }),
  ).toBeVisible();
  const seen = new Set<string>();
  for (let i = 0; i < 3; i++) {
    const title = await page.locator(".hygiene-case h2").innerText();
    const injury = injuries.find((injury) => injury.title === title)!;
    expect(seen.has(injury.id)).toBe(false);
    seen.add(injury.id);
    await page
      .getByRole("button", {
        name: structureOptions[injury.structure],
        exact: true,
      })
      .click();
    await page
      .getByRole("button", { name: conductQuestion.options[0], exact: true })
      .click();
    if (i < 2) {
      await page.getByRole("button", { name: "Caz nou", exact: true }).click();
      await expect(page.locator(".hygiene-case h2")).not.toHaveText(
        injury.title,
      );
    }
  }
  await expect(
    page.getByText("Ai explorat cele trei noțiuni și conduita de protecție!"),
  ).toBeVisible();
  await page.getByRole("link", { name: "Prim ajutor", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Trusa de prim ajutor", exact: true }),
  ).toBeVisible();
  for (let i = 0; i < 3; i++) {
    const title = await page.locator(".hygiene-case h2").innerText();
    const injury = injuries.find((injury) => injury.title === title)!;
    for (const a of safetyActions)
      await page.getByRole("checkbox", { name: a.label, exact: true }).check();
    for (const rule of injury.rules.filter(
      (r) => r.classification === "required",
    ))
      await page
        .getByRole("button", {
          name: aidItems.find((item) => item.id === rule.itemId)!.label,
          exact: true,
        })
        .click();
    await page
      .getByRole("button", { name: "Verifică alegerile", exact: true })
      .click();
    await expect(
      page.getByText(
        "Ai identificat cum să ceri ajutor și să protejezi colegul.",
      ),
    ).toBeVisible();
    if (i < 2) {
      await page.getByRole("button", { name: "Caz nou", exact: true }).click();
      await expect(page.locator(".hygiene-case h2")).not.toHaveText(
        injury.title,
      );
    }
  }
  await expect(
    page.getByText("Ai completat trusa pentru toate cele trei scenarii!"),
  ).toBeVisible();
  await page.getByRole("link", { name: "Descoperă", exact: true }).click();
  await page.reload();
  await expect(
    page.getByText("Felicitări! Ai completat modulul Igienă."),
  ).toBeVisible();
  expect(errors).toEqual([]);
  expect(await page.locator('a[href^="tel:"]').count()).toBe(0);
});
test("trusa cere condiția adultului instruit și explică alegerile nepotrivite", async ({
  page,
}) => {
  await page.goto("/#/igiena/trusa?caz=sprain");
  for (const a of safetyActions)
    await page.getByRole("checkbox", { name: a.label, exact: true }).check();
  await page
    .getByRole("button", { name: "Unguent încălzitor", exact: true })
    .click();
  await expect(page.getByText(/^⚠ Alegere nepotrivită/)).toBeVisible();
  await page
    .getByRole("button", { name: "✓ Unguent încălzitor", exact: true })
    .click();
  await page
    .getByRole("button", {
      name: "Compresă rece învelită în prosop",
      exact: true,
    })
    .click();
  await page.getByRole("button", { name: /^Fașă elastică/ }).click();
  await page.getByRole("button", { name: "Verifică alegerile" }).click();
  await expect(
    page.getByText("Revizuiește alegerile și încearcă din nou."),
  ).toBeVisible();
  await page.getByRole("checkbox", { name: /În această variantă/ }).check();
  await page.getByRole("button", { name: "Verifică alegerile" }).click();
  await expect(
    page.getByText(
      "Ai identificat cum să ceri ajutor și să protejezi colegul.",
    ),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reîncepe cazul" }).click();
  await expect(
    page.getByRole("checkbox", { name: safetyActions[0].label }),
  ).not.toBeChecked();
});
test("360px, mișcare redusă și progres în sesiune când storage este blocat", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Storage blocked", "QuotaExceededError");
    };
  });
  await page.goto("/#/igiena/rucsac");
  for (const name of ["Umărul stâng", "Umărul drept", "Ambii umeri"])
    await page.getByRole("button", { name, exact: true }).click();
  await page
    .getByRole("button", { name: backpackQuestion.options[0], exact: true })
    .click();
  await expect(
    page.getByText("Ai explorat distribuția sarcinii!"),
  ).toBeVisible();
  for (const name of ["Coloana vertebrală", "Traumatisme", "Prim ajutor", "Descoperă"]) {
    await page.getByRole("link", { name, exact: true }).click();
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    ).toBe(true);
  }
  await expect(page.getByText(/^1\/4 activități completate/)).toBeVisible();
});
