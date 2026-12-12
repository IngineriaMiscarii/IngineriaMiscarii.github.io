import { useState } from "react";
import { Link } from "react-router-dom";
import { MuscleLayout } from "./MuscleLayout";
import { joints, type JointConfig } from "./jointData";
import { useJointMotion } from "./useJointMotion";
import { JointScene } from "./JointScene";
import { JointControls } from "./JointControls";
import { ExplanationPanel } from "./ExplanationPanel";
import { PredictionCard } from "./PredictionCard";
import { useMuscleProgress } from "./useMuscleProgress";
function JointActivity({
  joint,
  solved,
  onComplete,
}: {
  joint: JointConfig;
  solved: boolean;
  onComplete: () => void;
}) {
  const motion = useJointMotion(joint);
  const [labels, setLabels] = useState(true);
  const [seen, setSeen] = useState<number[]>([]);
  const [predicted, setPredicted] = useState(false);
  const controls = {
    ...motion,
    choose(index: 0 | 1) {
      motion.choose(index);
      const next = [...new Set([...seen, index])];
      setSeen(next);
      if (predicted && next.length === 2) onComplete();
    },
    reset() {
      motion.reset();
      setSeen([]);
      setPredicted(false);
    },
  };
  return (
    <>
      <PredictionCard
        question={joint}
        solved={solved}
        onCorrect={() => {
          setPredicted(true);
          if (seen.length === 2) onComplete();
        }}
      />
      <div className="muscles-lab">
        <div className="muscles-lab-scene">
          <JointScene
            joint={joint}
            angle={motion.angle}
            action={motion.action}
            labels={labels}
          />
          <label className="muscles-label-toggle">
            <input
              type="checkbox"
              checked={labels}
              onChange={(e) => setLabels(e.target.checked)}
            />{" "}
            Arată denumirile
          </label>
          <JointControls joint={joint} motion={controls} />
        </div>
        <ExplanationPanel joint={joint} action={motion.action} />
      </div>
      <p className="muscles-checklist" role="status">
        {solved
          ? "✓ Articulație completată. Poți continua să experimentezi."
          : `Pentru completare: predicție corectă ${predicted ? "✓" : "○"} și ambele mișcări explorate ${seen.length}/2.`}
      </p>
    </>
  );
}
function AngleChallenge({
  onComplete,
  solved,
}: {
  onComplete: () => void;
  solved: boolean;
}) {
  const [from, setFrom] = useState(0),
    [to, setTo] = useState(90);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  return (
    <section className="muscles-math">
      <p className="eyebrow">Matematică în mișcare</p>
      <h2>Cât s-a schimbat unghiul?</h2>
      <p>
        Compară două poziții ale cotului. Variația = unghi final − unghi
        inițial. La scădere, rezultatul poate fi negativ.
      </p>
      <div className="muscles-angle-compare">
        <div>
          <label>
            Unghi inițial
            <select
              value={from}
              onChange={(e) => {
                setFrom(Number(e.target.value));
                setFeedback("");
              }}
            >
              {[0, 45, 90].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <JointScene
            joint={joints[0]}
            angle={from}
            action={null}
            labels={false}
          />
        </div>
        <div>
          <label>
            Unghi final
            <select
              value={to}
              onChange={(e) => {
                setTo(Number(e.target.value));
                setFeedback("");
              }}
            >
              {[0, 45, 90].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <JointScene
            joint={joints[0]}
            angle={to}
            action={null}
            labels={false}
          />
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (answer.trim() !== "" && Number(answer) === to - from) {
            setFeedback(`✓ Corect: ${to}° − ${from}° = ${to - from}°.`);
            onComplete();
          } else
            setFeedback(
              `↻ Calculează unghiul final (${to}°) minus cel inițial (${from}°).`,
            );
        }}
      >
        <label>
          Variația în grade
          <input
            type="number"
            required
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
        </label>
        <button type="submit">Verifică variația</button>
      </form>
      <p role="status">
        {feedback ||
          (solved
            ? "✓ Provocare completată anterior."
            : "Privește pozițiile și calculează diferența.")}
      </p>
      <p>
        Comparăm numai unghiurile modelului. Limitele tuturor simulatoarelor
        sunt convenții demonstrative, nu valori clinice sau obiective de
        mobilitate.
      </p>
    </section>
  );
}
export function SimulatorPage() {
  const [id, setId] = useState("elbow");
  const { completed, complete } = useMuscleProgress();
  const joint = joints.find((j) => j.id === id)!;
  const done =
    joints.every((j) => completed.includes(`sim.${j.id}`)) &&
    completed.includes("math");
  return (
    <MuscleLayout
      title="Laboratorul mișcării"
      intro="Prezice, mișcă și observă: cum transformă mușchii tracțiunea în mișcare?"
    >
      <div className="muscles-joint-picker" aria-label="Alege articulația">
        {joints.map((j) => (
          <button
            key={j.id}
            aria-pressed={id === j.id}
            onClick={() => setId(j.id)}
          >
            {j.title}
            {completed.includes(`sim.${j.id}`) ? " ✓" : ""}
          </button>
        ))}
      </div>
      <h2>
        {joint.title} · {joint.view}
      </h2>
      <JointActivity
        key={id}
        joint={joint}
        solved={completed.includes(`sim.${joint.id}`)}
        onComplete={() => complete(`sim.${joint.id}`)}
      />
      <AngleChallenge
        solved={completed.includes("math")}
        onComplete={() => complete("math")}
      />
      {done && (
        <section className="muscles-result">
          <h2>Laborator încheiat! Ai explorat toate cele patru articulații.</h2>
          <p>
            Mușchii trag de oase prin tendoane. Articulațiile permit mișcarea în
            jurul unei axe sau în mai multe planuri.
          </p>
          <Link to="/muschi/coordonare">Continuă cu coordonarea →</Link>
        </section>
      )}
    </MuscleLayout>
  );
}
