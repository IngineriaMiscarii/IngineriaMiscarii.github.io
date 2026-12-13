import type { Animal } from './animalData';
import { AnimalIllustration } from './AnimalIllustration';
export function AnimalCard({ animal, selected, onSelect }: { animal: Animal; selected: boolean; onSelect: () => void }) {
  return <button className="adaptations-animal-card" aria-pressed={selected} aria-controls="animal-detail" onClick={onSelect}><AnimalIllustration animal={animal} decorative/><strong>{animal.name}</strong><span>Descoperă adaptarea ↗</span></button>;
}
