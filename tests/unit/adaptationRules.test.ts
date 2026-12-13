import { expect, it } from "vitest";
import { animals } from "../../src/features/adaptations/animalData";
import { environmentIds } from "../../src/features/adaptations/environmentData";
import {
  accepts,
  makeRounds,
  optionsFor,
  recordAnswer,
  score,
} from "../../src/features/adaptations/adaptationRules";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AnimalIllustration } from "../../src/features/adaptations/AnimalIllustration";

it("acoperă toate cele 30 de fișe ilustrate în runde de câte cinci", () => {
  expect(new Set(animals.map((a) => a.id)).size).toBe(30);
  for (const animal of animals) {
    const svg = renderToStaticMarkup(
      createElement(AnimalIllustration, { animal }),
    );
    expect(svg).toContain("<path");
  }
  for (const id of environmentIds) {
    const rounds = makeRounds(id);
    expect(rounds.map((r) => r.length)).toEqual([5, 5]);
    expect(new Set(rounds.flat()).size).toBe(10);
    for (const animal of rounds.flat()) {
      expect(animal.environment).toBe(id);
      expect(animal.source.url).toMatch(/^https:/);
      for (const kind of ["movement", "adaptation"] as const) {
        const choices = optionsFor(animal, kind);
        expect(new Set(choices.map((c) => c.id)).size).toBe(3);
        expect(choices.filter((c) => accepts(animal, kind, c.id))).toHaveLength(
          1,
        );
      }
    }
  }
});

it("păstrează prima încercare la corectare și ignoră dublarea răspunsului corect", () => {
  const animal = animals[0];
  const wrong = recordAnswer({}, animal, "movement", "jet");
  const fixed = recordAnswer(wrong, animal, "movement", animal.locomotion);
  expect(recordAnswer(fixed, animal, "movement", animal.locomotion)).toBe(
    fixed,
  );
  const done = recordAnswer(fixed, animal, "adaptation", animal.id);
  expect(score(done, [animal])).toEqual({
    animals: 1,
    associations: 2,
    initial: 1,
  });
});
