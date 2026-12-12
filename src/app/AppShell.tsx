import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { modules } from './modules';

const navigation = [
  { to: '/', label: 'Acasă' },
  ...modules.map((module) => ({ to: module.route, label: module.title })),
  { to: '/ghid', label: 'Mini-ghid' },
  { to: '/surse', label: 'Surse' },
];

export function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main" onClick={(event) => { event.preventDefault(); document.getElementById('main')?.focus(); }}>Sari la conținut</a>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="BIO-MOTION, acasă" onClick={() => setMenuOpen(false)}>BIO-MOTION</Link>
        <button className="menu-toggle" type="button" aria-controls="main-menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span> Meniu
        </button>
        <nav id="main-menu" className={menuOpen ? 'is-open' : ''} aria-label="Navigare principală">
          {navigation.map((item) => <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMenuOpen(false)}>{item.label}</NavLink>)}
        </nav>
      </header>
      <main id="main" className="page-container" tabIndex={-1}><Outlet /></main>
      <footer className="site-footer"><span>BIO-MOTION · Biologie, clasa a VII-a</span><span><Link to="/ghid">Mini-ghid</Link><Link to="/surse">Surse și credite</Link></span></footer>
    </>
  );
}
