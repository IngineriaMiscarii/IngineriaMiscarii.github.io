import { Link } from 'react-router-dom';
import { modules } from '../app/modules';
import { useAdaptationProgress } from '../features/adaptations/useAdaptationProgress';
import heroImage from '../assets/brand/hero-home.png';

export function HomePage() {
  const { completed } = useAdaptationProgress();
  return (
    <div className="home-page">
      <section className="hero home-hero" aria-labelledby="welcome-title">
        <div className="home-hero-copy">
          <p className="eyebrow">Bun venit la BIO-MOTION</p>
          <h1 id="welcome-title">Mișcarea prinde viață!</h1>
          <p>Pregătit să descoperi cum se mișcă oamenii și animalele? Explorează oasele, mușchii, obiceiurile sănătoase și lumea vie în ritmul tău.</p>
          <div className="home-hero-actions">
            <Link className="primary-button" to="/oase">Începe cu oasele</Link>
            <a className="home-secondary-link" href="#misiuni" onClick={(event) => { event.preventDefault(); const section = document.getElementById('misiuni'); section?.focus({ preventScroll: true }); section?.scrollIntoView(); }}>Vezi toate misiunile <span aria-hidden="true">↓</span></a>
          </div>
          <p className="home-hero-note">Alegi tu ordinea. Poți reveni oricând.</p>
        </div>
        <img className="home-hero-art" src={heroImage} alt="Elev în mișcare, alături de ilustrații ale unui os, mușchi, articulație și animale în mișcare" width="1536" height="1024" />
      </section>
      <section className="home-missions" id="misiuni" tabIndex={-1} aria-labelledby="modules-heading">
        <div className="home-section-intro">
          <div>
            <p className="eyebrow">Patru misiuni · o singură aventură</p>
            <h2 id="modules-heading">Tu ce vrei să explorezi?</h2>
          </div>
          <p>Alege orice modul. Fiecare îți arată o altă piesă din povestea mișcării.</p>
        </div>
        <div className="module-grid home-module-grid">
          {modules.map((module, index) => (
            <article className={`module-card home-module-card module-${module.color}`} key={module.id}>
              <div className="home-card-top"><span className="module-number">MISIUNEA 0{index + 1}</span><span className="home-card-icon" aria-hidden="true">{module.icon}</span></div>
              <h3>{module.title}</h3>
              <p className="home-card-subtitle">{module.subtitle}</p>
              <p className="home-card-description">{module.description}</p>
              {module.id === 'adaptations' && <p>{completed.length}/3 medii completate</p>}
              <div className="home-card-footer"><span className="home-card-duration">◷ {module.duration}</span><Link className="module-link" to={module.route} aria-label={`Intră în modulul ${module.title}`}>Intră în modul <span aria-hidden="true">→</span></Link></div>
            </article>
          ))}
        </div>
      </section>
      <section className="home-how" aria-labelledby="how-heading">
        <div className="home-how-icon" aria-hidden="true">✦</div>
        <div><p className="eyebrow">Cum funcționează</p><h2 id="how-heading">Privește. Încearcă. Descoperă.</h2><p>În fiecare misiune explorezi un model, alegi un răspuns și primești o explicație. Greșelile fac parte din experiment.</p></div>
        <Link to="/ghid">Citește mini-ghidul <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  );
}
