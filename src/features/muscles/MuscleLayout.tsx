import type { ReactNode } from "react";
import { NavLink, Link } from "react-router-dom";
export function MuscleLayout({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="muscles-page">
      <nav className="muscles-breadcrumb" aria-label="Fir de navigare">
        <Link to="/">Acasă</Link>
        <span>/</span>
        <Link to="/muschi">Mușchi</Link>
      </nav>
      <header>
        <p className="eyebrow">Misiunea 02 · Motorul corpului</p>
        <h1>{title}</h1>
        <p className="muscles-lead">{intro}</p>
      </header>
      <nav className="muscles-nav" aria-label="Activități Mușchi">
        <NavLink to="/muschi" end>
          Descoperă
        </NavLink>
        <NavLink to="/muschi/simulator">Simulează articulații</NavLink>
        <NavLink to="/muschi/coordonare">Coordonează mișcarea</NavLink>
      </nav>
      {children}
    </div>
  );
}
