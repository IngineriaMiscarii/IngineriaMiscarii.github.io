import { Link, useParams } from 'react-router-dom';
import { NotFoundPage } from '../../pages/NotFoundPage';
import { AdaptationsLayout } from './AdaptationsLayout';
import { AnimalGallery } from './AnimalGallery';
import { EnvironmentScene } from './EnvironmentScene';
import { environments, isEnvironment } from './environmentData';
export function EnvironmentPage() {
  const { mediu } = useParams();
  if (!isEnvironment(mediu)) return <NotFoundPage/>;
  const environment = environments[mediu];
  return <AdaptationsLayout title={`Mediul ${environment.name.toLowerCase()}`} intro={environment.intro}>
    <section className="adaptations-environment-hero"><div><p className="eyebrow">Expediția {environment.name}</p><h2>{environment.subtitle}</h2><p>Explorează cele 10 fișe în ritmul tău. Când ești pregătit, intră în jocul de asociere.</p><Link className="primary-button" to={`/adaptari/${mediu}/joc`}>Începe jocul</Link></div><EnvironmentScene environment={mediu}/></section>
    <div className="adaptations-three-cards">{environment.challenges.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
    <AnimalGallery key={mediu} environment={mediu}/>
    <section className="adaptations-game-invite"><h2>Ai descoperit legăturile?</h2><p>Două runde de câte 5 animale · 20 de asocieri · reîncercări fără limită.</p><Link className="primary-button" to={`/adaptari/${mediu}/joc`}>Joacă în mediul {environment.name.toLowerCase()}</Link></section>
  </AdaptationsLayout>;
}
