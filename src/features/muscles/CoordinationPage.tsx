import { useState } from "react";
import { Link } from "react-router-dom";
import { MuscleLayout } from "./MuscleLayout";
import { steps, coordinationQuestion } from "./muscleTypesData";
import { joints } from "./jointData";
import { JointScene } from "./JointScene";
import { PredictionCard } from "./PredictionCard";
import { useMuscleProgress } from "./useMuscleProgress";
export function CoordinationPage() {
  const [step, setStep] = useState(0);
  const [visited, setVisited] = useState([0]);
  const [answered, setAnswered] = useState(false);
  const { completed, complete } = useMuscleProgress();
  const done = completed.includes("coordination");
  function go(index: number) {
    setStep(index);
    const next = [...new Set([...visited, index])];
    setVisited(next);
    if (next.length === steps.length && answered) complete("coordination");
  }
  return (
    <MuscleLayout
      title="De la comandă la mișcare"
      intro="Cum ridici o carte? Explorează circuitul dintre sistemul nervos, mușchi și informația care se întoarce din corp."
    >
      <section className="muscles-coordination">
        <ol className="muscles-steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <button
                aria-current={step === i ? "step" : undefined}
                onClick={() => go(i)}
              >
                <span>{i + 1}</span>
                {s.title} {visited.includes(i) ? "✓" : ""}
              </button>
            </li>
          ))}
        </ol>
        <div className="muscles-coordination-grid">
          <div>
            <JointScene
              joint={joints[0]}
              angle={[0, 0, 20, 75, 75][step]}
              action={step === 2 || step === 3 ? 0 : null}
              book
            />
            <p className="muscles-small">
              Exemplu schematic: cartea este susținută în mână, la capătul
              antebrațului.
            </p>
          </div>
          <div className="muscles-step-detail" aria-live="polite">
            <span className="muscles-symbol" aria-hidden="true">
              {steps[step].symbol}
            </span>
            <p className="eyebrow">Pasul {step + 1} / 5</p>
            <h2>{steps[step].title}</h2>
            <p>{steps[step].text}</p>
            {step === 4 && (
              <p>
                Feedbackul funcționează și în timpul mișcării. Pașii sunt
                separați aici ca să îi poți urmări, dar în corp procesele se
                suprapun.
              </p>
            )}
            <div className="muscles-actions">
              <button disabled={step === 0} onClick={() => go(step - 1)}>
                Înapoi
              </button>
              <button disabled={step === 4} onClick={() => go(step + 1)}>
                Pasul următor
              </button>
            </div>
            <button
              onClick={() => {
                setStep(0);
                setVisited([0]);
                setAnswered(false);
              }}
            >
              Reia secvența
            </button>
          </div>
        </div>
        <p>
          {visited.length}/5 pași explorați. Schimbă pașii în ritmul tău; nu
          există redare automată.
        </p>
      </section>
      <PredictionCard
        question={coordinationQuestion}
        solved={done}
        onCorrect={() => {
          setAnswered(true);
          if (visited.length === 5) complete("coordination");
        }}
      />
      <aside className="muscles-explanation">
        <h2>Dar un reflex?</h2>
        <p>
          Unele răspunsuri sunt rapide și involuntare. De exemplu, un circuit
          reflex poate produce retragerea mâinii de la un stimul dureros fără a
          aștepta o decizie conștientă. Informația ajunge și către creier.
        </p>
        <p>
          Explorăm explicația pe ecran, fără teste fizice. Un reflex și o
          mișcare voluntară nu au exact aceeași succesiune de comandă.
        </p>
      </aside>
      {done && (
        <section className="muscles-result">
          <h2>
            Circuit încheiat! Ai conectat comanda, mișcarea și feedbackul.
          </h2>
          <p>
            Sistemul nervos coordonează. Mușchii execută tracțiunea, iar
            feedbackul ajută ajustarea mișcării.
          </p>
          <Link to="/muschi">Vezi progresul modulului →</Link> ·{" "}
          <Link to="/">Acasă</Link>
        </section>
      )}
    </MuscleLayout>
  );
}
