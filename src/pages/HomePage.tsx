import { Link } from 'react-router-dom';
import { modules } from '../app/modules';

export function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <p className="eyebrow">Biologie · clasa a VII-a</p>
        <h1>Descoperă știința mișcării!</h1>
        <p>Explorează cum se mișcă organismele, cum lucrează împreună oasele și mușchii și cum se adaptează la mediul lor.</p>
        <Link className="primary-button" to="/oase">Începe explorarea</Link>
      </section>
      <section aria-labelledby="modules-heading">
        <h2 id="modules-heading">Alege o misiune</h2>
        <div className="module-grid">
          {modules.map((module, index) => (
            <article className={`module-card module-${module.color}`} key={module.id}>
              <span className="module-number">0{index + 1}</span>
              <h3>{module.title}</h3>
              <p>{module.subtitle}</p>
              <Link className="module-link" to={module.route}>Explorează modulul <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
