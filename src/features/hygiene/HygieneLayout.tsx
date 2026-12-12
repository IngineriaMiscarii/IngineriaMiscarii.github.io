import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
export function HygieneLayout({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="hygiene-page">
      <nav className="hygiene-breadcrumb" aria-label="Fir de navigare">
        <Link to="/">Acasă</Link>
        <span>/</span>
        <Link to="/igiena">Igienă</Link>
      </nav>
      <header>
        <p className="eyebrow">Misiunea 03 · Protejează-ți mișcarea</p>
        <h1>{title}</h1>
        <p className="hygiene-lead">{intro}</p>
      </header>
      <nav className="hygiene-nav" aria-label="Activități Igienă">
        <NavLink to="/igiena" end>
          Descoperă
        </NavLink>
        <NavLink to="/igiena/rucsac">Simulare rucsac</NavLink>
        <NavLink to="/igiena/coloana">Coloana vertebrală</NavLink>
        <NavLink to="/igiena/traumatisme">Traumatisme</NavLink>
        <NavLink to="/igiena/trusa">Prim ajutor</NavLink>
      </nav>
      {children}
      <p className="hygiene-education">
        Model educațional, fără diagnostic sau tratament personalizat. Dacă ai o
        problemă reală, vorbește cu un adult și cere evaluare medicală.
      </p>
    </div>
  );
}
