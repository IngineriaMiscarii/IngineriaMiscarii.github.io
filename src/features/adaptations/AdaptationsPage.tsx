import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdaptationsLayout } from './AdaptationsLayout';
import { EnvironmentSelector } from './EnvironmentSelector';
import expedition from '../../assets/adaptations/expedition.webp';
import { EnvironmentTransition } from './EnvironmentTransition';
import { useAdaptationProgress } from './useAdaptationProgress';
import type { EnvironmentId } from './environmentData';
export function AdaptationsPage() {
  const [destination, setDestination] = useState<EnvironmentId>();
  const [confirm, setConfirm] = useState(false);
  const { completed, memoryOnly, reset } = useAdaptationProgress();
  return <AdaptationsLayout title="Mișcarea în natură" intro="30 de animale. Trei medii. O mulțime de moduri de a ajunge dintr-un loc în altul.">
    <section className="adaptations-expedition" aria-labelledby="expedition-title">
      <div className={`adaptations-landscape ${destination ? `travel-${destination}` : ''}`}><img src={expedition} alt="O rândunică în zbor, un iepure în salt și o țestoasă marină înotând." width="1254" height="1254"/></div>
      <div className="adaptations-expedition-copy"><p className="eyebrow">Pașaport de explorator</p><h2 id="expedition-title">Unde mergem astăzi?</h2><p>Alege un mediu, observă animalele și descoperă legătura dintre formă și mișcare.</p><EnvironmentSelector onChoose={setDestination} busy={Boolean(destination)} completed={completed}/></div>
      {destination && <EnvironmentTransition environment={destination}/>}
    </section>
    <section className="adaptations-passport"><div><h2>Aventura ta</h2><p><strong>{completed.length}/3 medii completate</strong> · aproximativ 30–45 min · fără cronometru</p><p>{memoryOnly ? 'Salvarea nu este disponibilă. Progresul rămâne doar în sesiunea deschisă.' : 'Progresul este salvat numai pe acest dispozitiv, dacă browserul permite.'}</p></div><div>{!confirm ? <button onClick={() => setConfirm(true)}>Resetează progresul P4</button> : <div className="adaptations-reset" role="group" aria-label="Confirmă resetarea"><p>Ștergi cele trei realizări din Adaptări?</p><button onClick={() => { reset(); setConfirm(false); }}>Da, șterge progresul P4</button><button onClick={() => setConfirm(false)}>Anulează</button></div>}</div></section>
    <div className="adaptations-three-cards"><article><span>01 · OBSERVĂ</span><h2>Deschide atlasul</h2><p>Privește desenul și caută structura care ajută animalul să se deplaseze.</p></article><article><span>02 · ASOCIAZĂ</span><h2>Leagă două idei</h2><p>Alege mișcarea și adaptarea pentru fiecare animal. Poți corecta orice răspuns.</p></article><article><span>03 · EXPLICĂ</span><h2>Gândește ca un biolog</h2><p>Structură → funcție → mediu. Ce face structura utilă în acel exemplu?</p></article></div>
    {completed.length === 3 && <section className="adaptations-result"><h2>Ai explorat mișcarea în toate cele trei medii!</h2><p>Animale diferite pot folosi aceeași mișcare. Structuri diferite pot rezolva aceeași provocare a mediului.</p><Link to="/">Înapoi acasă →</Link></section>}
    <aside className="adaptations-transfer"><p className="eyebrow">Provocare STEM · opțional</p><h2>O invenție inspirată de natură</h2><p>Imaginează un dispozitiv inspirat de aripile unei păsări sau de înotătoarele unui animal. Pe hârtie sau într-o discuție, explică: ce formă ai prelua, ce ar face și în ce mediu ar fi utilă?</p><details><summary>Un exemplu de pornire</summary><p>O paletă de înot lată poate împinge mai multă apă, asemenea unei înotătoare. Compară două forme într-un model; asemănarea nu garantează aceleași performanțe ca ale animalului.</p></details></aside>
  </AdaptationsLayout>;
}
