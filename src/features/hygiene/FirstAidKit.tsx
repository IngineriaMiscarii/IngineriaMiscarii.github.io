import { useState } from "react";
import {
  aidItems,
  safetyActions,
  type AidItemId,
  type InjuryCase,
} from "./injuryData";
import { evaluateFirstAid, immediateItemFeedback } from "./firstAidRules";
import { AidIcon } from "./AidIcon";
export function FirstAidKit({
  injury,
  onComplete,
}: {
  injury: InjuryCase;
  onComplete: () => void;
}) {
  const [actions, setActions] = useState<string[]>([]);
  const [selected, setSelected] = useState<AidItemId[]>([]);
  const [trained, setTrained] = useState(false);
  const [notice, setNotice] = useState("");
  const [result, setResult] = useState<ReturnType<
    typeof evaluateFirstAid
  > | null>(null);
  const ready = safetyActions.every((a) => actions.includes(a.id));
  function reset() {
    setActions([]);
    setSelected([]);
    setTrained(false);
    setNotice("");
    setResult(null);
  }
  function toggle(id: AidItemId) {
    const adding = !selected.includes(id);
    setSelected((prev) =>
      adding ? [...prev, id] : prev.filter((i) => i !== id),
    );
    setResult(null);
    setNotice(
      adding
        ? immediateItemFeedback(injury, id, trained)
        : "Obiect scos din trusă. Verifică din nou după modificări.",
    );
  }
  return (
    <section className="hygiene-kit" aria-label="Pregătește trusa">
      <h2>1. Mai întâi, siguranța</h2>
      <p>
        Bifează acțiunile de protecție înainte de alegerea obiectelor. Nu
        executa manevre pe un coleg.
      </p>
      <div className="hygiene-safety-actions">
        {safetyActions.map((a) => (
          <label key={a.id}>
            <input
              type="checkbox"
              checked={actions.includes(a.id)}
              onChange={(e) => {
                setActions((prev) =>
                  e.target.checked
                    ? [...new Set([...prev, a.id])]
                    : prev.filter((i) => i !== a.id),
                );
                setResult(null);
              }}
            />
            {a.label}
          </label>
        ))}
      </div>
      <h2>2. Contextul adultului</h2>
      <label className="hygiene-check">
        <input
          type="checkbox"
          checked={trained}
          onChange={(e) => {
            setTrained(e.target.checked);
            setResult(null);
            setNotice(
              e.target.checked
                ? "Variantă de scenariu cu adult instruit disponibil. Obiectele condiționate rămân opționale."
                : "Adult instruit neconfirmat: nu selecta obiectele care cer această competență.",
            );
          }}
        />{" "}
        În această variantă a scenariului este disponibil un adult instruit
        pentru suport sau fașă.
      </label>
      <p>
        Confirmarea descrie doar scenariul virtual. Nu înseamnă că elevul este
        instruit să aplice o atelă sau un bandaj.
      </p>
      <h2>3. Alege obiectele potrivite</h2>
      <p>
        Nu există un număr fix de obiecte de selectat. Unele sunt necesare,
        altele condiționate sau nepotrivite pentru acest caz.
      </p>
      <fieldset
        disabled={!ready}
        className="hygiene-item-grid"
        aria-label="Obiectele trusei"
      >
        <legend>
          {ready
            ? "Acțiunile de protecție sunt bifate. Poți alege obiectele."
            : "Bifează mai întâi toate cele patru acțiuni de protecție."}
        </legend>
        {aidItems.map((item) => {
          const rule = injury.rules.find((r) => r.itemId === item.id)!;
          return (
            <button
              key={item.id}
              aria-pressed={selected.includes(item.id)}
              onClick={() => toggle(item.id)}
            >
              <AidIcon id={item.id} />
              <strong>
                {selected.includes(item.id) ? "✓ " : ""}
                {item.label}
              </strong>
              {rule.needsTrainedAdult && (
                <small>Opțional, numai cu adult instruit</small>
              )}
            </button>
          );
        })}
      </fieldset>
      <p className="hygiene-immediate" role="status">
        {notice ||
          "Telefonul este un obiect virtual. Niciun buton nu inițiază un apel real."}
      </p>
      <div className="hygiene-actions">
        <button
          onClick={() => {
            const verdict = evaluateFirstAid(
              injury,
              selected,
              actions,
              trained,
            );
            setResult(verdict);
            if (verdict.success) onComplete();
          }}
        >
          Verifică alegerile
        </button>
        <button onClick={reset}>Reîncepe cazul</button>
      </div>
      {result && (
        <div className="hygiene-verdict" role="status">
          <h3>
            {result.success
              ? "Ai identificat cum să ceri ajutor și să protejezi colegul."
              : "Revizuiește alegerile și încearcă din nou."}
          </h3>
          <ul>
            {result.feedback.map((f) => (
              <li key={f.id} className={`hygiene-feedback-${f.status}`}>
                <strong>
                  {f.status === "safe"
                    ? "✓ Acceptat"
                    : f.status === "missing"
                      ? "○ Lipsește"
                      : f.status === "conditional"
                        ? "ⓘ Condiție neîndeplinită"
                        : "⚠ Nepotrivit"}
                  :{" "}
                </strong>
                {f.text}
              </li>
            ))}
          </ul>
          {result.success && (
            <p>
              Activitatea este salvată. Poți relua cazul sau continua cu un caz
              nou.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
