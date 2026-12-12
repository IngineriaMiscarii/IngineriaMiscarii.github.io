import { describe, expect, it } from "vitest";
import {
  evaluateMatch,
  initialMatch,
} from "../../src/features/bones/matchState";
import { bones } from "../../src/features/bones/boneData";
import { boneGeometry } from "../../src/features/bones/skeletonGeometry";
describe("Potrivirea oaselor", () => {
  it("are geometrie unică pentru toate cele 14 piese", () => {
    expect(bones).toHaveLength(14);
    expect(new Set(bones.map((b) => b.id)).size).toBe(14);
    expect(bones.map((b) => b.id)).toEqual(boneGeometry.map((b) => b.id));
  });
  it("fixează o piesă o singură dată și ignoră ținta ocupată", () => {
    const s = evaluateMatch(
      { ...initialMatch(), selected: "a" },
      "a",
      false,
      "rol",
      "indiciu",
    );
    expect(s.placed).toEqual(["a"]);
    expect(s.lives).toBe(3);
    expect(evaluateMatch({ ...s, selected: "b" }, "a", false, "", "")).toEqual({
      ...s,
      selected: "b",
    });
  });
  it("penalizează o singură dată, apoi blochează la zero", () => {
    let s = initialMatch();
    for (let i = 0; i < 3; i++)
      s = evaluateMatch({ ...s, selected: "a" }, "b", false, "", "indiciu");
    expect(s.lives).toBe(0);
    expect(
      evaluateMatch({ ...s, selected: "a" }, "a", false, "", "").placed,
    ).toEqual([]);
    expect(evaluateMatch(s, "b", false, "", "").lives).toBe(0);
  });
  it("anularea nu penalizează, exersarea nu consumă vieți", () => {
    expect(evaluateMatch(initialMatch(), "a", false, "", "").lives).toBe(3);
    expect(
      evaluateMatch({ ...initialMatch(), selected: "a" }, "b", true, "", "")
        .lives,
    ).toBe(3);
  });
});
