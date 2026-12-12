import { useState } from "react";
import { spineForms, habits, specialistQuestion } from "./hygieneData";
import { SpineComparison } from "./SpineComparison";
import { HygieneLayout } from "./HygieneLayout";
import { HygieneQuestion } from "./HygieneQuestion";
import { HygieneResult } from "./HygieneResult";
import { useHygieneProgress } from "./useHygieneProgress";
import { HygieneSources } from "./HygieneSources";
export function SpinePage() {
  const [round, setRound] = useState(0);
  const [matched, setMatched] = useState<string[]>([]);
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const [solvedHabits, setSolvedHabits] = useState<string[]>([]);
  const [specialist, setSpecialist] = useState(false);
  const { completed, complete } = useHygieneProgress();
  function checkDone(forms: string[], behaviors: string[], expert: boolean) {
    if (forms.length === 4 && behaviors.length === 4 && expert)
      complete("spine");
  }
  return (
    <HygieneLayout
      title="Înțelege coloana"
      intro="Compară modele, asociază descrieri și alege obiceiuri de protecție. Privim desene didactice, nu evaluăm corpuri reale."
    >
      <section>
        <h2>1. Potrivește descrierea cu modelul</h2>
        <p>
          Cifoza toracică și lordoza lombară sunt curburi fiziologice. Prefixul
          „hiper” indică accentuarea curburii. Scolioza este o modificare
          tridimensională, nu doar o linie curbată într-un desen.
        </p>
        <div className="hygiene-spine-grid">
          {spineForms.map((form, i) => (
            <article className="hygiene-spine-card" key={form.id}>
              <h3>
                Cardul {String.fromCharCode(65 + i)}
                {matched.includes(form.id) ? ` · ✓ ${form.name}` : ""}
              </h3>
              <SpineComparison form={form} />
              <label>
                Descriere pentru cardul {String.fromCharCode(65 + i)}
                <select
                  value={chosen[form.id] ?? ""}
                  onChange={(e) => {
                    const value = e.target.value;
                    setChosen((prev) => ({ ...prev, [form.id]: value }));
                    if (value === form.id) {
                      const next = [...new Set([...matched, form.id])];
                      setMatched(next);
                      setFeedback((prev) => ({
                        ...prev,
                        [form.id]: `✓ Corect. ${form.description}`,
                      }));
                      checkDone(next, solvedHabits, specialist);
                    } else
                      setFeedback((prev) => ({
                        ...prev,
                        [form.id]:
                          "↻ Compară din nou vederea din spate cu cea laterală. Descrierea trebuie să corespundă regiunii modificate.",
                      }));
                  }}
                >
                  <option value="">Alege descrierea</option>
                  {[...spineForms].reverse().map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} — {f.description}
                    </option>
                  ))}
                </select>
              </label>
              <p role="status">
                {feedback[form.id] ??
                  "Urmărește ambele vederi înainte de alegere."}
              </p>
            </article>
          ))}
        </div>
        <p className="hygiene-model-note">
          Modele simplificate, fără unghiuri de diagnostic. Vederea laterală din
          cardul scoliozei este orientativă și nu arată singură modificarea
          tridimensională.
        </p>
      </section>
      <section>
        <h2>2. Situație → alegere sănătoasă</h2>
        <div className="hygiene-habits-grid">
          {habits.map((habit, i) => (
            <HygieneQuestion
              key={`${round}.${habit.id}`}
              title={`Situația ${i + 1}`}
              data={habit}
              onCorrect={() => {
                const next = [...new Set([...solvedHabits, habit.id])];
                setSolvedHabits(next);
                checkDone(matched, next, specialist);
              }}
            />
          ))}
        </div>
      </section>
      <section>
        <h2>3. Beneficii generale și plan individualizat</h2>
        <p>
          Mersul, înotul și alte activități adaptate pot susține sănătatea
          generală. Nu există un sport care să vindece orice curbură. Unele
          modificări au cauze structurale sau multifactoriale.
        </p>
        <HygieneQuestion
          key={round}
          data={specialistQuestion}
          title="Rolul specialistului"
          onCorrect={() => {
            setSpecialist(true);
            checkDone(matched, solvedHabits, true);
          }}
        />
      </section>
      <HygieneSources ids={["scoliosis", "kyphosis", "lordosis"]} />
      <p className="hygiene-progress">
        {matched.length}/4 modele · {solvedHabits.length}/4 situații ·{" "}
        {specialist ? "✓" : "○"} rolul specialistului
      </p>
      <button
        onClick={() => {
          setMatched([]);
          setChosen({});
          setFeedback({});
          setSolvedHabits([]);
          setSpecialist(false);
          setRound((r) => r + 1);
        }}
      >
        Reîncepe asocierile
      </button>
      {completed.includes("spine") && (
        <HygieneResult
          title="Ai conectat observația cu alegerile de protecție!"
          ideas={[
            "Curburile fiziologice se disting de accentuarea lor; un model nu stabilește un diagnostic.",
            "Prevenția disconfortului și tratamentul unei afecțiuni sunt decizii diferite.",
          ]}
          next="/igiena/traumatisme"
        />
      )}
    </HygieneLayout>
  );
}
