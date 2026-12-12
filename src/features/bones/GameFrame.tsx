import type { ReactNode } from "react";
import { Link } from "react-router-dom";
export function GameFrame({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="bones-game">
      <nav className="bones-breadcrumb" aria-label="Fir de navigare">
        <Link to="/oase">← Oase</Link>
        <span>/</span>
        <span>{title}</span>
      </nav>
      <header>
        <p className="eyebrow">Laboratorul de oase</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </header>
      <nav className="bones-game-nav" aria-label="Activități Oase">
        <Link to="/oase/schelet">01 Construiește</Link>
        <Link to="/oase/etichete">02 Etichetează</Link>
        <Link to="/oase/structura">03 Structura osului</Link>
      </nav>
      {children}
    </div>
  );
}
