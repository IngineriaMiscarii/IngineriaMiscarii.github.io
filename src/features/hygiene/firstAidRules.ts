import {
  aidItems,
  safetyActions,
  type AidItemId,
  type InjuryCase,
} from "./injuryData";
export type AidFeedback = {
  id: string;
  status: "safe" | "missing" | "conditional" | "unsafe";
  text: string;
};
export function evaluateFirstAid(
  injury: InjuryCase,
  selected: readonly string[],
  actions: readonly string[],
  trainedAdult: boolean,
) {
  const feedback: AidFeedback[] = [];
  const chosen = new Set(selected);
  const done = new Set(actions);
  safetyActions.forEach((a) => {
    if (!done.has(a.id))
      feedback.push({
        id: a.id,
        status: "missing",
        text: `De bifat: ${a.label}.`,
      });
  });
  for (const id of chosen) {
    if (!aidItems.some((i) => i.id === id))
      feedback.push({
        id,
        status: "unsafe",
        text: "Obiect necunoscut: reia selecția folosind obiectele din joc.",
      });
  }
  injury.rules.forEach((rule) => {
    const picked = chosen.has(rule.itemId);
    const name = aidItems.find((i) => i.id === rule.itemId)!.label;
    if (!picked && rule.classification === "required")
      feedback.push({
        id: rule.itemId,
        status: "missing",
        text: `Lipsește: ${name}. ${rule.explanation}`,
      });
    if (picked) {
      const status =
        rule.classification === "not-recommended"
          ? "unsafe"
          : rule.needsTrainedAdult && !trainedAdult
            ? "conditional"
            : "safe";
      feedback.push({
        id: rule.itemId,
        status,
        text: `${name}: ${rule.explanation}${status === "conditional" ? " Condiția adultului instruit nu este îndeplinită." : ""}`,
      });
    }
  });
  return { success: feedback.every((f) => f.status === "safe"), feedback };
}
export function immediateItemFeedback(
  injury: InjuryCase,
  id: AidItemId,
  trained: boolean,
) {
  const r = injury.rules.find((r) => r.itemId === id)!;
  return `${r.classification === "not-recommended" ? "⚠ Alegere nepotrivită." : r.needsTrainedAdult && !trained ? "ⓘ Condiție necesară: adult instruit." : "ⓘ"} ${r.explanation}`;
}
