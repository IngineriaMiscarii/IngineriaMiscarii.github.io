import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { initialMatch, evaluateMatch } from "./matchState";
type Item = { id: string; label: string; role: string; hint: string };
function mix<T>(items: T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function MatchingActivity({
  items,
  renderPiece,
  renderScene,
  onWin,
  title,
  ideas,
}: {
  items: Item[];
  renderPiece?: (id: string) => ReactNode;
  renderScene: (placed: string[]) => ReactNode;
  onWin: () => void;
  title: string;
  ideas: string[];
}) {
  const [state, setState] = useState(initialMatch);
  const [order, setOrder] = useState(() => mix(items));
  const [practice, setPractice] = useState(false);
  const pointer = useRef<{ id: string; x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const [dragging, setDragging] = useState<string | null>(null);
  const won = state.placed.length === items.length;
  const stopped = won || (!practice && state.lives === 0);
  const chosen = items.find((i) => i.id === state.selected);
  function match(target: string, selected = state.selected) {
    if (stopped || !items.some((i) => i.id === target)) return;
    const item = items.find((i) => i.id === selected);
    if (!item) return;
    const next = evaluateMatch(
      { ...state, selected },
      target,
      practice,
      item.role,
      item.hint,
    );
    setState(next);
    if (
      next.placed.length === items.length &&
      state.placed.length !== items.length
    )
      onWin();
  }
  function restart() {
    setState(initialMatch());
    setOrder(mix(items));
  }
  return (
    <section
      className="bones-match"
      aria-label={title}
      onKeyDown={(e) => {
        if (e.key === "Escape") setState((s) => ({ ...s, selected: null }));
      }}
    >
      <div className="bones-hud">
        <span aria-label={`${state.lives} vieți`}>
          {practice
            ? "∞ Exersare"
            : `${"♥".repeat(state.lives)}${"♡".repeat(3 - state.lives)} · ${state.lives} vieți`}
        </span>
        <strong>
          {state.placed.length} / {items.length} potriviri
        </strong>
        <label>
          <input
            type="checkbox"
            checked={practice}
            disabled={state.placed.length > 0 || state.lives < 3}
            onChange={(e) => setPractice(e.target.checked)}
          />{" "}
          Exersare fără limită
        </label>
      </div>
      <progress
        max={items.length}
        value={state.placed.length}
        aria-label="Progresul activității"
      />
      <p>
        Alege o piesă, apoi apasă o destinație numerotată. Poți și trage piesa
        cu mouse-ul. Cu tastatura: Tab și Enter; Escape anulează selecția.
      </p>
      <fieldset
        className="bones-play-grid"
        disabled={stopped}
        aria-label="Tabla de joc"
      >
        <div
          className="bones-scene-panel"
          onClick={(event) => {
            const target = (event.target as Element)
              .closest("[data-bone-target]")
              ?.getAttribute("data-bone-target");
            if (target) match(target);
          }}
        >
          {renderScene(state.placed)}
          <p className="bones-caption">Model didactic simplificat</p>
        </div>
        <div className="bones-tray">
          <h2>Piesele tale</h2>
          <div className="bones-piece-grid">
            {order.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`bones-piece ${state.selected === item.id ? "is-selected" : ""}`}
                aria-pressed={state.selected === item.id}
                disabled={stopped || state.placed.includes(item.id)}
                onClick={() => {
                  if (dragged.current) {
                    dragged.current = false;
                    return;
                  }
                  setState((s) => ({ ...s, selected: item.id }));
                }}
                onPointerDown={(e) => {
                  if (e.pointerType === "mouse") {
                    dragged.current = false;
                    pointer.current = {
                      id: item.id,
                      x: e.clientX,
                      y: e.clientY,
                    };
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }
                }}
                onPointerMove={(e) => {
                  const p = pointer.current;
                  if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 8) {
                    dragged.current = true;
                    setDragging(item.label);
                  }
                }}
                onPointerUp={(e) => {
                  const p = pointer.current;
                  pointer.current = null;
                  setDragging(null);
                  if (!p) return;
                  if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 8) return;
                  const target = document
                    .elementFromPoint(e.clientX, e.clientY)
                    ?.closest("[data-bone-target]")
                    ?.getAttribute("data-bone-target");
                  if (target) match(target, p.id);
                }}
                onPointerCancel={() => {
                  pointer.current = null;
                  setDragging(null);
                }}
              >
                {renderPiece?.(item.id)}
                <span>
                  {state.placed.includes(item.id) ? "✓ " : ""}
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </fieldset>
      <div className="bones-feedback" role="status">
        {dragging && <strong>Mută piesa: {dragging}. </strong>}
        {state.feedback}
        {chosen && (
          <span>
            {" "}
            Selectat: <strong>{chosen.label}</strong>.
          </span>
        )}
      </div>
      <div className="bones-actions">
        <button
          onClick={() =>
            setState((s) => ({
              ...s,
              feedback: chosen
                ? `💡 ${chosen.hint}`
                : "Selectează mai întâi o piesă pentru a primi un indiciu.",
            }))
          }
          disabled={stopped}
        >
          Indiciu
        </button>
        <button onClick={restart}>
          {stopped ? "Începe din nou" : "Reîncepe"}
        </button>
      </div>
      {stopped && (
        <div className="bones-result" role="status">
          <h2>
            {won
              ? "Felicitări! Ai completat activitatea!"
              : "Ai folosit cele trei vieți."}
          </h2>
          <p>
            {won
              ? `${state.placed.length} din ${items.length} potriviri corecte.`
              : `Ai potrivit ${state.placed.length} din ${items.length}. Reia în modul exersare și folosește indiciile.`}
          </p>
          <ul>
            {ideas.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
          <div className="bones-game-nav">
            <Link to="/oase">Continuă explorarea</Link>
            <Link to="/">Acasă</Link>
          </div>
        </div>
      )}
    </section>
  );
}
