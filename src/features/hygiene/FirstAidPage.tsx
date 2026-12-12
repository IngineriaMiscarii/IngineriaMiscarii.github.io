import { injuries } from "./injuryData";
import { useInjuryCases } from "./useInjuryCases";
import { useHygieneProgress } from "./useHygieneProgress";
import { HygieneLayout } from "./HygieneLayout";
import { HygieneResult } from "./HygieneResult";
import { InjuryContext } from "./TraumaPage";
import { FirstAidKit } from "./FirstAidKit";
export function FirstAidPage() {
  const { injury, next, caseNumber, sessionKey } = useInjuryCases();
  const { completed, complete } = useHygieneProgress();
  const count = injuries.filter((i) =>
    completed.includes(`kit.${i.id}`),
  ).length;
  return (
    <HygieneLayout
      title="Trusa de prim ajutor"
      intro="Alege decizii prudente pentru trei scenarii fictive. Siguranța vine înaintea obiectelor; poți corecta orice alegere."
    >
      <div className="hygiene-case-toolbar">
        <p>
          Cazul {caseNumber}/3 din set · {count}/3 truse completate
        </p>
        <button onClick={next}>Caz nou</button>
      </div>
      <InjuryContext injury={injury} />
      <FirstAidKit
        key={sessionKey}
        injury={injury}
        onComplete={() => complete(`kit.${injury.id}`)}
      />
      {count === 3 && (
        <HygieneResult
          title="Ai completat trusa pentru toate cele trei scenarii!"
          ideas={[
            "Ceri ajutor și protejezi membrul fără să îl forțezi sau să îl îndrepți.",
            "Un obiect potrivit depinde de context și de competența adultului; nu toate sunt obligatorii.",
          ]}
          next="/igiena"
        />
      )}
    </HygieneLayout>
  );
}
