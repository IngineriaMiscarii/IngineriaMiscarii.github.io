import { Link, NavLink, Outlet } from 'react-router-dom';

export function AppShell() {
  return (
    <>
      <a className="skip-link" href="#main">Sari la conținut</a>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="BIO-MOTION, acasă">BIO-MOTION</Link>
        <nav aria-label="Navigare principală">
          <NavLink to="/">Acasă</NavLink>
          <NavLink to="/oase">Oase</NavLink>
          <NavLink to="/muschi">Mușchi</NavLink>
          <NavLink to="/igiena">Igienă</NavLink>
          <NavLink to="/adaptari">Adaptări</NavLink>
          <NavLink to="/ghid">Mini-ghid</NavLink>
          <NavLink to="/surse">Surse</NavLink>
        </nav>
      </header>
      <main id="main" className="page-container"><Outlet /></main>
      <footer className="site-footer">Instruire Asistată de Calculator · Biologie, clasa a VII-a</footer>
    </>
  );
}
