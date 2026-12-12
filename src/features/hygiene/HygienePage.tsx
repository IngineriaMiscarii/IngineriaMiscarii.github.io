import { Link } from "react-router-dom";
import hero from "../../assets/hygiene/hygiene-hero.png";
import { HygieneLayout } from "./HygieneLayout";
import { HygieneResult } from "./HygieneResult";
import { useHygieneProgress } from "./useHygieneProgress";
import { prevention } from "./hygieneData";
const activities = [
  {
    title: "Cum porți rucsacul?",
    text: "Compară patru configurații și distribuția sarcinii.",
    route: "/igiena/rucsac",
    icon: "🎒",
  },
  {
    title: "Înțelege coloana",
    text: "Asociază modelele cu descrieri și alege obiceiuri de protecție.",
    route: "/igiena/coloana",
    icon: "⌁",
  },
  {
    title: "Accident pe teren",
    text: "Explorează trei noțiuni și conduita de protecție.",
    route: "/igiena/traumatisme",
    icon: "◇",
  },
  {
    title: "Trusa de prim ajutor",
    text: "Alege obiecte în funcție de caz și de ajutorul adultului.",
    route: "/igiena/trusa",
    icon: "▣",
  },
];
export function HygienePage() {
  const { completed } = useHygieneProgress();
  const done = [
    completed.includes("backpack"),
    completed.includes("spine"),
    ["sprain", "dislocation", "fracture"].every((id) =>
      completed.includes(`trauma.${id}`),
    ),
    ["sprain", "dislocation", "fracture"].every((id) =>
      completed.includes(`kit.${id}`),
    ),
  ];
  return (
    <HygieneLayout
      title="Protejează-ți mișcarea"
      intro="Obiceiuri de zi cu zi, o coloană înțeleasă corect și decizii prudente când cineva se accidentează."
    >
      <section className="hygiene-hero">
        <div>
          <p className="eyebrow">Grijă · Observație · Decizii</p>
          <h2>Ai grijă de corpul care te pune în mișcare.</h2>
          <p>
            Explorează situații, compară alegeri și învață când să ceri ajutor.
            Fiecare activitate explică răspunsul și îți permite să reîncerci.
          </p>
          <Link className="primary-button" to="/igiena/rucsac">
            Începe cu rucsacul
          </Link>
          <p className="hygiene-small">
            4 activități · fără cronometru · aproximativ 25–35 min
          </p>
        </div>
        <img src={hero} alt="" width="1254" height="1254" />
      </section>
      <section>
        <h2>Alege o misiune</h2>
        <div className="hygiene-missions">
          {activities.map((a, i) => (
            <article key={a.route}>
              <span className="hygiene-symbol" aria-hidden="true">
                {a.icon}
              </span>
              <p className="eyebrow">
                0{i + 1} {done[i] ? "· ✓ Completată" : ""}
              </p>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <Link to={a.route}>Explorează →</Link>
            </article>
          ))}
        </div>
        <p className="hygiene-progress">
          {done.filter(Boolean).length}/4 activități completate. Rezultatele se
          păstrează pe acest dispozitiv, dacă browserul permite; altfel rămân în
          sesiunea deschisă.
        </p>
      </section>
      <section>
        <h2>Patru obiceiuri de protecție</h2>
        <div className="hygiene-prevention">
          {prevention.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <aside className="hygiene-explanation">
        <h2>Respect pentru fiecare corp</h2>
        <p>
          Oamenii au corpuri și posibilități diferite. O postură sau o afecțiune
          nu definesc o persoană. Jocul nu compară elevii între ei și nu cere
          examinarea colegilor.
        </p>
        <p>
          Mișcarea adaptată poate ajuta sănătatea generală; tratamentul unei
          afecțiuni diagnosticate necesită un plan individualizat.
        </p>
      </aside>
      {done.every(Boolean) && (
        <HygieneResult
          title="Felicitări! Ai completat modulul Igienă."
          ideas={[
            "Alegerile zilnice pot susține confortul și mișcarea.",
            "În caz de accidentare, ceri ajutor și protejezi fără să manipulezi membrul.",
          ]}
          next="/adaptari"
        />
      )}
    </HygieneLayout>
  );
}
