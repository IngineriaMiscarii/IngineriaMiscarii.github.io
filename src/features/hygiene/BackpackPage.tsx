import { useRef, useState } from "react";
import type { BackpackPosition } from "./hygieneData";
import { backpackPositions, backpackQuestion } from "./hygieneData";
import { BackpackDrawing, PostureScene } from "./PostureScene";
import { HygieneLayout } from "./HygieneLayout";
import { HygieneQuestion } from "./HygieneQuestion";
import { HygieneResult } from "./HygieneResult";
import { useHygieneProgress } from "./useHygieneProgress";
import { HygieneSources } from "./HygieneSources";
export function BackpackPage() {
  const [round, setRound] = useState(0);
  const [position, setPosition] = useState<BackpackPosition>("none");
  const [loaded, setLoaded] = useState(false);
  const [visited, setVisited] = useState<BackpackPosition[]>(["none"]);
  const [answered, setAnswered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const pointer = useRef(false);
  const { completed, complete } = useHygieneProgress();
  const info = backpackPositions.find((p) => p.id === position)!;
  function choose(id: BackpackPosition) {
    setPosition(id);
    const next = [...new Set([...visited, id])];
    setVisited(next);
    if (next.length === 4 && answered) complete("backpack");
  }
  return (
    <HygieneLayout
      title="Cum porți rucsacul?"
      intro="Compară distribuția sarcinii într-un model de postură temporară. Observă, apoi explică alegerea ta."
    >
      <section className="hygiene-panel">
        <div className="hygiene-two-columns">
          <div className="hygiene-scene">
            <div className="hygiene-person-targets">
              <PostureScene position={position} loaded={loaded} />
              {(
                [
                  {
                    id: "left",
                    name: "umărul stâng",
                    symbol: "S",
                    x: 35,
                    y: 25,
                  },
                  {
                    id: "right",
                    name: "umărul drept",
                    symbol: "D",
                    x: 65,
                    y: 25,
                  },
                  {
                    id: "both",
                    name: "ambii umeri",
                    symbol: "2",
                    x: 50,
                    y: 44,
                  },
                ] as const
              ).map((target) => (
                <button
                  key={target.id}
                  className="hygiene-person-target"
                  data-backpack={target.id}
                  aria-label={`Destinație: ${target.name}`}
                  aria-pressed={position === target.id}
                  style={{ left: `${target.x}%`, top: `${target.y}%` }}
                  onClick={() => choose(target.id)}
                >
                  {target.symbol}
                </button>
              ))}
            </div>
            <p className="hygiene-small">
              Destinații: S = umăr stâng, D = umăr drept, 2 = ambii umeri.
            </p>
            <p className="hygiene-model-note">
              Model schematic al posturii în timpul purtării, nu model de
              diagnostic al scoliozei.
            </p>
          </div>
          <div>
            <h2>Alege cum porți rucsacul</h2>
            <p>
              Apasă o opțiune sau trage rucsacul cu mouse-ul la una dintre cele
              trei destinații. Pe telefon, apasă destinația; nu este necesar să
              tragi.
            </p>
            <button
              className="hygiene-bag-piece"
              aria-label="Rucsac de mutat"
              onPointerDown={(e) => {
                if (e.pointerType === "mouse") {
                  pointer.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDragging(true);
                }
              }}
              onPointerUp={(e) => {
                if (!pointer.current) return;
                pointer.current = false;
                setDragging(false);
                const id = document
                  .elementFromPoint(e.clientX, e.clientY)
                  ?.closest("[data-backpack]")
                  ?.getAttribute("data-backpack");
                if (id && ["left", "right", "both"].includes(id))
                  choose(id as BackpackPosition);
              }}
              onPointerCancel={() => {
                pointer.current = false;
                setDragging(false);
              }}
              onLostPointerCapture={() => {
                pointer.current = false;
                setDragging(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  pointer.current = false;
                  setDragging(false);
                }
              }}
            >
              <svg viewBox="-65 -65 130 130" aria-hidden="true">
                <BackpackDrawing />
              </svg>
              <span>
                {dragging
                  ? "Mută la o destinație"
                  : "Rucsac · trage sau folosește opțiunile"}
              </span>
            </button>
            <div className="hygiene-backpack-options">
              {backpackPositions.map((p) => (
                <button
                  key={p.id}
                  data-backpack={p.id}
                  aria-pressed={position === p.id}
                  onClick={() => choose(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <label className="hygiene-check">
              <input
                type="checkbox"
                checked={loaded}
                onChange={(e) => setLoaded(e.target.checked)}
              />{" "}
              Rucsac încărcat
            </label>
            <div className="hygiene-explanation" aria-live="polite">
              <h3>{info.label}</h3>
              <p>{info.text}</p>
              {loaded && position !== "none" && (
                <p>
                  Elimină obiectele inutile. O încărcare prea mare poate crește
                  solicitarea și disconfortul; cere ajutor unui adult.
                </p>
              )}
            </div>
            <p>
              Scolioza idiopatică nu este atribuită posturii incorecte sau
              purtării rucsacului pe un umăr.
            </p>
            <button
              onClick={() => {
                setPosition("none");
                setLoaded(false);
                setVisited(["none"]);
                setAnswered(false);
                setRound((r) => r + 1);
              }}
            >
              Reîncepe explorarea
            </button>
          </div>
        </div>
        <p className="hygiene-progress">
          {visited.length}/4 poziții explorate. Compară toate pozițiile și
          răspunde corect pentru a completa activitatea.
        </p>
      </section>
      <HygieneSources ids={["backpack", "scoliosis"]} />
      <HygieneQuestion
        key={round}
        data={backpackQuestion}
        onCorrect={() => {
          setAnswered(true);
          if (visited.length === 4) complete("backpack");
        }}
      />
      {completed.includes("backpack") && (
        <HygieneResult
          title="Ai explorat distribuția sarcinii!"
          ideas={[
            "Ambele bretele ajustate distribuie mai echilibrat sarcina.",
            "Compensarea posturală temporară nu este un diagnostic de scolioză.",
          ]}
          next="/igiena/coloana"
        />
      )}
    </HygieneLayout>
  );
}
