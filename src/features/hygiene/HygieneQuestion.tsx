import { useState } from "react";
export type HygieneQuestionData = {
  question: string;
  options: string[];
  correct: number;
  answer: string;
};
export function HygieneQuestion({
  data,
  onCorrect,
  title = "Alege și explică",
}: {
  data: HygieneQuestionData;
  onCorrect: () => void;
  title?: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <section className="hygiene-question">
      <p className="eyebrow">Mini-misiune</p>
      <h2>{title}</h2>
      <p>{data.question}</p>
      <div className="hygiene-choices">
        {data.options.map((o, i) => (
          <button
            key={o}
            aria-pressed={selected === i}
            onClick={() => {
              setSelected(i);
              if (i === data.correct) onCorrect();
            }}
          >
            {o}
          </button>
        ))}
      </div>
      <p role="status">
        {selected === null
          ? "Alege un răspuns. Poți reîncerca, fără cronometru sau pierdere de vieți."
          : `${selected === data.correct ? "✓ Corect!" : "↻ Mai încearcă."} ${data.answer}`}
      </p>
    </section>
  );
}
