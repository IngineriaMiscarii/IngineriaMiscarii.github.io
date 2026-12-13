import { animals, animalsIn, locomotions, type Animal, type LocomotionId } from './animalData';
import type { EnvironmentId } from './environmentData';
export type AssociationKind = 'movement' | 'adaptation';
export type Answer = { value: string; correct: boolean; initialCorrect: boolean; attempts: number };
export type Answers = Record<string, Partial<Record<AssociationKind, Answer>>>;
export function accepts(animal: Animal, kind: AssociationKind, value: string): boolean {
  return kind === 'movement' ? animal.correctLocomotionIds.some(id => id === value) : animal.correctAdaptationIds.includes(value);
}
export function recordAnswer(answers: Answers, animal: Animal, kind: AssociationKind, value: string): Answers {
  const previous = answers[animal.id]?.[kind];
  if (!value || previous?.correct) return answers;
  const correct = accepts(animal, kind, value);
  return { ...answers, [animal.id]: { ...answers[animal.id], [kind]: { value, correct, initialCorrect: previous?.initialCorrect ?? correct, attempts: (previous?.attempts ?? 0) + 1 } } };
}
export function score(answers: Answers, catalog: Animal[]) {
  return catalog.reduce((result, a) => {
    const pair = answers[a.id];
    return {
      animals: result.animals + Number(Boolean(pair?.movement?.correct && pair?.adaptation?.correct)),
      associations: result.associations + Number(Boolean(pair?.movement?.correct)) + Number(Boolean(pair?.adaptation?.correct)),
      initial: result.initial + Number(Boolean(pair?.movement?.initialCorrect)) + Number(Boolean(pair?.adaptation?.initialCorrect)),
    };
  }, { animals: 0, associations: 0, initial: 0 });
}
export function shuffle<T>(values: readonly T[], random = Math.random): T[] {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
  return copy;
}
export function makeRounds(environment: EnvironmentId) {
  const catalog = shuffle(animalsIn(environment));
  return [catalog.slice(0, 5), catalog.slice(5)];
}
// Distractors describe locomotion incompatible with this atlas example.
// Adaptation distractors come from other body plans, avoiding partially true comparisons.
const wrongMovements: Record<EnvironmentId, LocomotionId[]> = {
  terestru: ['jet', 'hover', 'pulse'], acvatic: ['gallop', 'hover', 'crawl'], aerian: ['crawl', 'slither', 'glide'],
};
export function optionsFor(animal: Animal, kind: AssociationKind) {
  if (kind === 'movement') return shuffle([
    { id: animal.locomotion, label: locomotions[animal.locomotion] },
    ...shuffle(wrongMovements[animal.environment]).slice(0, 2).map(id => ({ id, label: locomotions[id] })),
  ]);
  const distinctStructures: Record<EnvironmentId, string[]> = {
    terestru: ['ant', 'earthworm', 'horse', 'snail'],
    acvatic: ['jellyfish', 'seahorse', 'dolphin', 'octopus'],
    aerian: ['bat', 'butterfly', 'owl', 'bee'],
  };
  const candidates = distinctStructures[animal.environment].filter(id =>
    id !== animal.id && !(animal.id === 'squid' && id === 'octopus'));
  const ids = shuffle(candidates).slice(0, 2);
  return shuffle([animal, ...ids.map(id => animals.find(a => a.id === id)!)].map(a => ({ id: a.id, label: a.adaptation })));
}
