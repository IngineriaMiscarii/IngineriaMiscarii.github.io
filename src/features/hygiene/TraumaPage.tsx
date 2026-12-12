import { useState } from "react";
import { Link } from "react-router-dom";
import {
  injuries,
  structureOptions,
  conductQuestion,
  type InjuryCase,
} from "./injuryData";
import { useInjuryCases } from "./useInjuryCases";
import { useHygieneProgress } from "./useHygieneProgress";
import { HygieneLayout } from "./HygieneLayout";
import { HygieneQuestion } from "./HygieneQuestion";
import { HygieneResult } from "./HygieneResult";
import { InjuryScene } from "./InjuryScene";
import { HygieneSources } from "./HygieneSources";
export function InjuryContext({ injury }: { injury: InjuryCase }) {
  return (
    <section className="hygiene-case">
      <p className="eyebrow">
        Scenariu fictiv · diagnosticul sau suspiciunea sunt oferite
      </p>
      <h2>{injury.title}</h2>
      <p>{injury.context}</p>
      <p className="hygiene-urgency">
        {injury.urgency === "urgent"
          ? "Ajutor medical urgent: în acest caz cu durere severă și deformare, adultul apelează 112."
          : "Adult și evaluare: fără apel 112 de rutină în această entorsă ușoară deja evaluată."}
      </p>
      <InjuryScene injury={injury} />
      <HygieneSources
        ids={
          injury.id === "sprain"
            ? ["sprain"]
            : injury.id === "dislocation"
              ? ["dislocation", "fracture", "emergency"]
              : ["fracture", "emergency"]
        }
      />
    </section>
  );
}
function TraumaRound({
  injury,
  onComplete,
}: {
  injury: InjuryCase;
  onComplete: () => void;
}) {
  const [structure, setStructure] = useState(false),
    [conduct, setConduct] = useState(false);
  return (
    <>
      <HygieneQuestion
        title="Ce noțiune explică scenariul?"
        data={{
          question:
            "Ce structură sau raport este afectat în noțiunea oferită de scenariu?",
          options: structureOptions,
          correct: injury.structure,
          answer: injury.definition,
        }}
        onCorrect={() => {
          setStructure(true);
          if (conduct) onComplete();
        }}
      />
      <HygieneQuestion
        title="Protejează și cere ajutor"
        data={conductQuestion}
        onCorrect={() => {
          setConduct(true);
          if (structure) onComplete();
        }}
      />
      <p className="hygiene-progress">
        Noțiune {structure ? "✓" : "○"} · conduită {conduct ? "✓" : "○"}. Nu
        cerem identificarea unei leziuni reale doar după aspect.
      </p>
    </>
  );
}
export function TraumaPage() {
  const { injury, next, caseNumber, sessionKey } = useInjuryCases();
  const { completed, complete } = useHygieneProgress();
  const count = injuries.filter((i) =>
    completed.includes(`trauma.${i.id}`),
  ).length;
  return (
    <HygieneLayout
      title="Accident pe terenul de sport"
      intro="Învață diferența dintre entorsă, luxație și fractură și recunoaște rolul adultului. Fiecare caz precizează contextul medical."
    >
      <div className="hygiene-case-toolbar">
        <p>
          Cazul {caseNumber}/3 din set · {count}/3 cazuri completate
        </p>
        <button onClick={next}>Caz nou</button>
      </div>
      <InjuryContext injury={injury} />
      <TraumaRound
        key={sessionKey}
        injury={injury}
        onComplete={() => complete(`trauma.${injury.id}`)}
      />
      <Link className="hygiene-next-link" to={`/igiena/trusa?caz=${injury.id}`}>
        Pregătește trusa pentru același caz →
      </Link>
      <p>
        Cazurile sunt amestecate și nu se repetă până la epuizarea setului. Poți
        explora fără să pierzi vieți sau realizările anterioare.
      </p>
      {count === 3 && (
        <HygieneResult
          title="Ai explorat cele trei noțiuni și conduita de protecție!"
          ideas={[
            "Entorsa afectează ligamentele, luxația raportul articular, iar fractura continuitatea osului.",
            "În realitate, pot fi necesare consultul și investigațiile; nu verificăm prin mers forțat sau manipulare.",
          ]}
          next="/igiena/trusa"
        />
      )}
    </HygieneLayout>
  );
}
