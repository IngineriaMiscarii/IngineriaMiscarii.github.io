import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { NotFoundPage } from "../../pages/NotFoundPage";
import { AdaptationsLayout } from "./AdaptationsLayout";
import { AnimalIllustration } from "./AnimalIllustration";
import { locomotions, type Animal } from "./animalData";
import {
  makeRounds,
  optionsFor,
  recordAnswer,
  score,
  type Answer,
  type Answers,
  type AssociationKind,
} from "./adaptationRules";
import {
  environments,
  isEnvironment,
  type EnvironmentId,
} from "./environmentData";
import { useAdaptationProgress } from "./useAdaptationProgress";

function Association({
  animal,
  kind,
  answer,
  onAnswer,
}: {
  animal: Animal;
  kind: AssociationKind;
  answer?: Answer;
  onAnswer: (value: string) => void;
}) {
  const [options] = useState(() => optionsFor(animal, kind));
  const title =
    kind === "movement" ? "Cum se deplasează?" : "Ce structură îl ajută?";
  const correctLabel =
    kind === "movement" ? locomotions[animal.locomotion] : animal.adaptation;
  const dragKey = `application/x-biomotion-${animal.id}-${kind}`;
  return (
    <fieldset
      className="adaptations-association"
      disabled={answer?.correct}
      onDragOver={(event) => {
        if (!answer?.correct && event.dataTransfer.types.includes(dragKey))
          event.preventDefault();
      }}
      onDrop={(event) => {
        event.preventDefault();
        const value = event.dataTransfer.getData(dragKey);
        if (!answer?.correct && options.some((option) => option.id === value))
          onAnswer(value);
      }}
    >
      <legend>{title}</legend>
      <div className="adaptations-drop">
        Trage răspunsul aici sau apasă o opțiune.
      </div>
      <div className="adaptations-options">
        {options.map((option) => (
          <button
            key={option.id}
            draggable={!answer?.correct}
            onDragStart={(event) =>
              event.dataTransfer.setData(dragKey, option.id)
            }
            onClick={() => onAnswer(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div role="status">
        {answer && (
          <p
            className={answer.correct ? "adaptations-good" : "adaptations-hint"}
          >
            {answer.correct
              ? `✓ Corect! ${correctLabel}.`
              : `↻ Mai încearcă. ${animal.observation}`}
          </p>
        )}
      </div>
    </fieldset>
  );
}

function ExpeditionGame({ environment }: { environment: EnvironmentId }) {
  const [rounds, setRounds] = useState(() => makeRounds(environment));
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const { complete } = useAdaptationProgress();
  const catalog = rounds.flat();
  const animal = catalog[index];
  const result = score(answers, catalog);
  const info = environments[environment];
  function restart() {
    setAnswers({});
    setIndex(0);
    setRounds(makeRounds(environment));
  }
  function respond(kind: AssociationKind, value: string) {
    const next = recordAnswer(answers, animal, kind, value);
    setAnswers(next);
    if (result.animals < 10 && score(next, catalog).animals === 10)
      complete(environment);
  }
  return (
    <AdaptationsLayout
      title={`Joc de asociere · ${info.name}`}
      intro="Pentru exemplul din atlas, asociază fiecare animal cu mișcarea și cu adaptarea lui. Poți reîncerca de câte ori ai nevoie."
    >
      {animal ? (
        <section className="adaptations-play">
          <div className="adaptations-play-header">
            <p className="eyebrow">
              Runda {Math.floor(index / 5) + 1} din 2 · Animalul{" "}
              {(index % 5) + 1} din 5
            </p>
            <span>{result.associations}/20 asocieri corecte</span>
          </div>
          <progress
            max={20}
            value={result.associations}
            aria-label="Asocieri corecte"
          />
          <div className="adaptations-question">
            <div className="adaptations-specimen">
              <AnimalIllustration animal={animal} />
              <h2 aria-live="polite">{animal.name}</h2>
              <p>{animal.group}</p>
              {answers[animal.id]?.movement?.correct && answers[animal.id]?.adaptation?.correct
                ? <p role="status">{animal.explanation}</p>
                : <details>
                <summary>Indiciu din atlas</summary>
                <p>{animal.explanation}</p>
              </details>}
            </div>
            <div>
              {(["movement", "adaptation"] as const).map((kind) => (
                <Association
                  key={animal.id + kind}
                  animal={animal}
                  kind={kind}
                  answer={answers[animal.id]?.[kind]}
                  onAnswer={(value) => respond(kind, value)}
                />
              ))}
            </div>
          </div>
          <button
            className="adaptations-primary"
            disabled={
              !(
                answers[animal.id]?.movement?.correct &&
                answers[animal.id]?.adaptation?.correct
              )
            }
            onClick={() => setIndex(index + 1)}
          >
            {index === 9
              ? "Vezi rezultatul"
              : index === 4
                ? "Începe runda a doua"
                : "Următorul animal"}
          </button>
        </section>
      ) : (
        <section className="adaptations-result" aria-live="polite">
          <h2>Expediție încheiată!</h2>
          <p>
            <strong>
              {result.animals}/10 animale · {result.associations}/20 asocieri
              rezolvate
            </strong>
          </p>
          <p>{result.initial}/20 asocieri corecte din prima încercare.</p>
          <ul>
            {info.ideas.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
          <div className="adaptations-nav">
            <button onClick={restart}>Reîncearcă jocul</button>
            <Link to="/adaptari">Continuă explorarea</Link>
            <Link to="/">Acasă</Link>
          </div>
        </section>
      )}
      <Link to={`/adaptari/${environment}`}>
        ← Înapoi la atlasul {environment}
      </Link>
    </AdaptationsLayout>
  );
}
export function AdaptationGame() {
  const { mediu } = useParams();
  return isEnvironment(mediu) ? (
    <ExpeditionGame key={mediu} environment={mediu} />
  ) : (
    <NotFoundPage />
  );
}
