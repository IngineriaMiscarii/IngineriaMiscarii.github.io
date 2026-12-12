import { useState } from "react";
export type Question = {
  question: string;
  options: string[];
  correct: number;
  answer: string;
};
export function PredictionCard({
  question,
  onCorrect,
  solved = false,
  title = "Prezice și verifică",
}: {
  question: Question;
  onCorrect: () => void;
  solved?: boolean;
  title?: string;
}) {
  const [chosen, setChosen] = useState<number | null>(null);
  const correct = chosen === question.correct;
  return (
    <section className="muscles-question">
      <p className="eyebrow">Mini-misiune</p>
      <h2>{title}</h2>
      <p>{question.question}</p>
      <div className="muscles-choices">
        {question.options.map((option, i) => (
          <button
            key={option}
            aria-pressed={chosen === i}
            onClick={() => {
              setChosen(i);
              if (i === question.correct) onCorrect();
            }}
          >
            {option}
          </button>
        ))}
      </div>
      <p role="status">
        {chosen === null
          ? solved
            ? "✓ Activitate completată anterior. Poți exersa din nou."
            : "Alege un răspuns și citește explicația. Poți reîncerca."
          : correct
            ? `✓ Corect! ${question.answer}`
            : `↻ Mai încearcă. ${question.answer}`}
      </p>
    </section>
  );
}
