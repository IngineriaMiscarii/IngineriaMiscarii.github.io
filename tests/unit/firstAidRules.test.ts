import { describe, it, expect } from "vitest";
import { evaluateFirstAid } from "../../src/features/hygiene/firstAidRules";
import {
  injuries,
  aidItems,
  safetyActions,
} from "../../src/features/hygiene/injuryData";
import { shuffleCases } from "../../src/features/hygiene/useInjuryCases";
const actions = safetyActions.map((a) => a.id);
describe.each(injuries)("$title — reguli", (injury) => {
  const required = injury.rules
    .filter((r) => r.classification === "required")
    .map((r) => r.itemId);
  it("acceptă selecția minimă fără a impune obiecte condiționate", () => {
    expect(evaluateFirstAid(injury, required, actions, false).success).toBe(
      true,
    );
  });
  it("explică fiecare omisiune și cere toate acțiunile de siguranță", () => {
    const result = evaluateFirstAid(injury, [], [], false);
    expect(result.success).toBe(false);
    expect(result.feedback.filter((f) => f.status === "missing")).toHaveLength(
      4 + required.length,
    );
  });
  it("respinge orice selecție cu unguent încălzitor sau bandaj prea strâns", () => {
    for (const bad of ["warming-ointment", "over-tight-bandage"]) {
      const result = evaluateFirstAid(
        injury,
        [...required, bad],
        actions,
        true,
      );
      expect(result.success).toBe(false);
      expect(result.feedback.find((f) => f.id === bad)?.status).toBe("unsafe");
    }
  });
  it("acceptă suportul doar când condiția adultului instruit este confirmată", () => {
    expect(
      evaluateFirstAid(injury, [...required, "support"], actions, false)
        .success,
    ).toBe(false);
    expect(
      evaluateFirstAid(injury, [...required, "support"], actions, true).success,
    ).toBe(true);
  });
  it("acoperă exact șase obiecte unice și nu dublează rezultatele", () => {
    expect(new Set(injury.rules.map((r) => r.itemId)).size).toBe(6);
    expect(injury.rules.map((r) => r.itemId).sort()).toEqual(
      aidItems.map((i) => i.id).sort(),
    );
    expect(
      evaluateFirstAid(injury, [...required, ...required], actions, false),
    ).toEqual(evaluateFirstAid(injury, required, actions, false));
  });
});
it("telefonul este necesar în urgențe, dar nu obligatoriu pentru entorsa ușoară evaluată", () => {
  expect(
    evaluateFirstAid(injuries[0], ["wrapped-cold"], actions, false).success,
  ).toBe(true);
  for (const injury of injuries.slice(1))
    expect(
      evaluateFirstAid(injury, [], actions, true).feedback.find(
        (f) => f.id === "phone",
      )?.status,
    ).toBe("missing");
});
it("fașa este condiționată la entorsă și nepotrivită în scenariile urgente cu deformare", () => {
  expect(
    evaluateFirstAid(
      injuries[0],
      ["wrapped-cold", "elastic-bandage"],
      actions,
      false,
    ).success,
  ).toBe(false);
  expect(
    evaluateFirstAid(
      injuries[0],
      ["wrapped-cold", "elastic-bandage"],
      actions,
      true,
    ).success,
  ).toBe(true);
  for (const injury of injuries.slice(1))
    expect(
      evaluateFirstAid(injury, ["phone", "elastic-bandage"], actions, true)
        .success,
    ).toBe(false);
});
it("nu acceptă un obiect necunoscut", () => {
  expect(
    evaluateFirstAid(injuries[0], ["wrapped-cold", "unknown"], actions, true)
      .success,
  ).toBe(false);
});
it("amestecarea păstrează exact trei cazuri unice", () => {
  const deck = shuffleCases(() => 0.1);
  expect(new Set(deck.map((c) => c.id)).size).toBe(3);
  expect(deck.map((c) => c.id).sort()).toEqual(
    injuries.map((c) => c.id).sort(),
  );
});
