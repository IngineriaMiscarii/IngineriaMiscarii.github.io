import { expect, test } from "@playwright/test";
import {
  animalsIn,
  locomotions,
} from "../../src/features/adaptations/animalData";
import {
  environments,
  environmentIds,
} from "../../src/features/adaptations/environmentData";
for (const id of environmentIds) {
  test(`P4 ${id}: intrare, atlas și două runde complete`, async ({
    page,
    isMobile,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    if (isMobile) await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/#/");
    await page.getByRole("link", { name: "Intră în modulul Adaptări" }).click();
    await expect(
      page.getByRole("heading", { name: "Mișcarea în natură" }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: new RegExp(environments[id].name) })
      .click();
    if (!isMobile)
      await page
        .getByRole("button", { name: "Sari peste tranziție" })
        .press("Enter");
    await expect(page).toHaveURL(new RegExp(id + "$"));
    await page.reload();
    const catalog = animalsIn(id);
    for (const animal of catalog) {
      await page
        .getByRole("button", {
          name: animal.name + " Descoperă adaptarea ↗",
          exact: true,
        })
        .click();
      await expect(
        page.getByRole("heading", { name: animal.name, exact: true }),
      ).toBeVisible();
    }
    await page.getByRole("link", { name: /^Începe jocul/ }).click();
    await page.reload();
    const seen = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const name = await page.locator(".adaptations-specimen h2").innerText();
      seen.add(name);
      const animal = catalog.find((a) => a.name === name)!;
      const group = page.getByRole("group", { name: "Cum se deplasează?" });
      const move = group.getByRole("button", {
        name: locomotions[animal.locomotion],
        exact: true,
      });
      if (i === 0) {
        await group
          .getByRole("button")
          .filter({ hasNotText: locomotions[animal.locomotion] })
          .first()
          .click();
        await expect(group.getByText(/Mai încearcă/)).toBeVisible();
      }
      if (!isMobile && i === 0)
        await move.dragTo(group.locator(".adaptations-drop"));
      else await move.press("Enter");
      await page
        .getByRole("button", { name: animal.adaptation, exact: true })
        .click();
      await page
        .getByRole("button", {
          name:
            i === 9
              ? "Vezi rezultatul"
              : i === 4
                ? "Începe runda a doua"
                : "Următorul animal",
        })
        .click();
    }
    expect(seen.size).toBe(10);
    await expect(
      page.getByText("19/20 asocieri corecte din prima încercare."),
    ).toBeVisible();
    await page.getByRole("link", { name: "Continuă explorarea" }).click();
    await page.reload();
    await expect(page.getByText("1/3 medii completate")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(errors).toEqual([]);
  });
}
