import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { environmentIds, environments } from './environmentData';
import './adaptations.css';
export function AdaptationsLayout({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return <div className="adaptations-page">
    <nav className="adaptations-breadcrumb" aria-label="Fir de navigare"><Link to="/">Acasă</Link><span>/</span><Link to="/adaptari">Adaptări</Link></nav>
    <header><p className="eyebrow">Misiunea 04 · Adaptări</p><h1>{title}</h1><p className="adaptations-lead">{intro}</p></header>
    <nav className="adaptations-nav" aria-label="Medii de explorat"><NavLink to="/adaptari" end>Descoperă</NavLink>{environmentIds.map(id => <NavLink key={id} to={`/adaptari/${id}`}>{environments[id].name}</NavLink>)}</nav>
    {children}
    <p className="adaptations-note">Clasificăm după mișcarea exemplificată, nu după singurul mediu în care trăiește animalul. Desenele sunt modele simplificate, fără scară comună. Peisajele nu reprezintă un habitat real comun tuturor animalelor.</p>
  </div>;
}
