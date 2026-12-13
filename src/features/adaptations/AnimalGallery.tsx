import { useRef, useState } from 'react';
import { animalsIn, locomotions } from './animalData';
import type { EnvironmentId } from './environmentData';
import { AnimalCard } from './AnimalCard';
import { AnimalIllustration } from './AnimalIllustration';
export function AnimalGallery({ environment }: { environment: EnvironmentId }) {
  const catalog = animalsIn(environment);
  const [selected, setSelected] = useState(catalog[0].id);
  const detail = useRef<HTMLElement>(null);
  const animal = catalog.find(a => a.id === selected)!;
  return <section aria-labelledby="atlas-title"><p className="eyebrow">Privește de aproape</p><h2 id="atlas-title">Atlasul celor 10 animale</h2><p>Alege orice card. Fișa de sub atlas arată mișcarea, structura și explicația.</p>
    <div className="adaptations-gallery">{catalog.map(a => <AnimalCard key={a.id} animal={a} selected={a.id === selected} onSelect={() => { setSelected(a.id); detail.current?.focus({ preventScroll: true }); detail.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' }); }}/>)}</div>
    <article ref={detail} id="animal-detail" className="adaptations-detail" tabIndex={-1} aria-labelledby="animal-name">
      <div><AnimalIllustration animal={animal}/><p className="adaptations-note">{animal.observation}</p></div>
      <div><p className="eyebrow">{animal.group}</p><h3 id="animal-name">{animal.name}</h3><dl><dt>Mișcarea exemplificată</dt><dd>{locomotions[animal.locomotion]}</dd><dt>Adaptarea-cheie</dt><dd>{animal.adaptation}</dd></dl><p>{animal.explanation}</p><a className="adaptations-source" href={animal.source.url} target="_blank" rel="noreferrer">Sursă: {animal.source.title} <span className="adaptations-note">(filă nouă)</span></a></div>
    </article>
  </section>;
}
