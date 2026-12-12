import { Link } from "react-router-dom";
import hero from "../../assets/muscles/muscles-hero.png";
import { MuscleLayout } from "./MuscleLayout";
import {
  muscleTypes,
  properties,
  typesQuestion,
  propertiesQuestion,
} from "./muscleTypesData";
import { PredictionCard } from "./PredictionCard";
import { useMuscleProgress } from "./useMuscleProgress";
export function MusclesPage() {
  const { completed, complete } = useMuscleProgress();
  const sims = completed.filter((id) => id.startsWith("sim.")).length;
  return (
    <MuscleLayout
      title="Mușchi: motorul corpului"
      intro="De la ridicarea unei cărți până la bătăile inimii, țesutul muscular pune corpul în mișcare."
    >
      <section className="muscles-hero">
        <div>
          <p className="eyebrow">Descoperă · Prezice · Experimentează</p>
          <h2>O mișcare mică. O echipă întreagă.</h2>
          <p>
            Sistemul nervos coordonează, mușchii dezvoltă tensiune, tendoanele
            transmit tracțiunea, iar oasele se mișcă la nivelul articulațiilor.
          </p>
          <Link className="primary-button" to="/muschi/simulator">
            Intră în laborator
          </Link>
          <a
            className="muscles-text-link"
            href="#muscle-types"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("muscle-types")?.scrollIntoView();
            }}
          >
            Descoperă mai întâi tipurile ↓
          </a>
          <p className="muscles-small">
            4 articulații · explorare fără cronometru · aproximativ 20–30 min
          </p>
        </div>
        <img src={hero} alt="" width="1254" height="1254" />
      </section>
      <section id="muscle-types">
        <h2>Trei tipuri de țesut muscular</h2>
        <div className="muscles-types">
          {muscleTypes.map((t) => (
            <article key={t.id}>
              <span className="muscles-symbol" aria-hidden="true">
                {t.symbol}
              </span>
              <h3>{t.name}</h3>
              <strong>{t.where}</strong>
              <p>{t.text}</p>
              <p className="muscles-example">De exemplu: {t.example}</p>
            </article>
          ))}
        </div>
      </section>
      <PredictionCard
        title="Recunoaște tipul de mușchi"
        question={typesQuestion}
        solved={completed.includes("types")}
        onCorrect={() => complete("types")}
      />
      <section>
        <h2>Patru proprietăți care fac diferența</h2>
        <div className="muscles-properties">
          {properties.map((p, i) => (
            <article key={p.name}>
              <span>0{i + 1}</span>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>
      <PredictionCard
        title="Detectivul proprietăților"
        question={propertiesQuestion}
        solved={completed.includes("properties")}
        onCorrect={() => complete("properties")}
      />
      <section className="muscles-linkage">
        <h2>Cine face ce?</h2>
        <div>
          <article>
            <h3>Mușchi + tendon</h3>
            <p>
              Mușchii scheletici produc tracțiune, iar tendoanele transmit forța
              spre oase.
            </p>
          </article>
          <article>
            <h3>Articulație + ligament</h3>
            <p>
              Articulația permite mișcarea. Ligamentele contribuie la
              stabilizarea ei.
            </p>
          </article>
        </div>
      </section>
      <section>
        <h2>Alege următoarea misiune</h2>
        <div className="muscles-missions">
          <article>
            <span>01 · EXPERIMENTEAZĂ</span>
            <h3>Laboratorul articulațiilor</h3>
            <p>
              Cot, genunchi, gleznă și umăr. Prezice mușchiul implicat și
              compară unghiurile.
            </p>
            <p>
              {sims}/4 articulații · {completed.includes("math") ? "✓" : "○"}{" "}
              provocarea unghiurilor
            </p>
            <Link to="/muschi/simulator">Simulează →</Link>
          </article>
          <article>
            <span>02 · CONECTEAZĂ</span>
            <h3>De la comandă la mișcare</h3>
            <p>
              Urmărește o carte ridicată, de la intenție până la feedbackul
              senzorial.
            </p>
            <p>
              {completed.includes("coordination")
                ? "✓ Completată"
                : "5 pași de explorat"}
            </p>
            <Link to="/muschi/coordonare">Explorează coordonarea →</Link>
          </article>
        </div>
        <p className="muscles-checklist">
          {completed.length}/8 obiective completate. Rezultatele se păstrează pe
          acest dispozitiv, dacă browserul permite; altfel rămân în sesiunea
          deschisă.
        </p>
      </section>
      {completed.length === 8 && (
        <section className="muscles-result">
          <h2>Felicitări! Ai terminat modulul Mușchi.</h2>
          <p>
            Mușchii dezvoltă tensiune, iar sistemul nervos coordonează mișcarea
            folosind permanent informații senzoriale.
          </p>
          <Link to="/igiena">Continuă spre Igienă →</Link> ·{" "}
          <Link to="/">Acasă</Link>
        </section>
      )}
    </MuscleLayout>
  );
}
