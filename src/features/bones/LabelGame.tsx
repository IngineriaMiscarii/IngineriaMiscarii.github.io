import { useState } from "react";
import { GameFrame } from "./GameFrame";
import { regions } from "./regionData";
import { RegionScene } from "./RegionScene";
import { MatchingActivity } from "./MatchingActivity";
import { useBoneProgress } from "./useBoneProgress";
export function LabelGame() {
  const [regionId, setRegionId] = useState("head");
  const [round, setRound] = useState(0);
  const { completed, complete } = useBoneProgress();
  const region = regions.find((r) => r.id === regionId)!;
  const rounds = region.labels.length > 6 ? 2 : 1;
  const count = rounds === 2 ? 4 : 6;
  const indices = region.labels
    .map((_, i) => i)
    .slice(round * count, (round + 1) * count);
  const items = indices.map((i) => ({
    ...region.labels[i],
    hint: `${region.labels[i].role} Caută poziția potrivită în desen.`,
  }));
  const allDone = regions.every((r) =>
    Array.from(
      { length: r.labels.length > 6 ? 2 : 1 },
      (_, i) => `labels.${r.id}.${i}`,
    ).every((id) => completed.includes(id)),
  );
  return (
    <GameFrame
      title="Numește oasele"
      intro="Urmărește liniile de ghidare și potrivește fiecare nume cu reperul său. Fiecare rundă începe cu trei vieți."
    >
      <div className="bones-selectors">
        {regions.map((r) => (
          <button
            aria-pressed={r.id === regionId}
            key={r.id}
            onClick={() => {
              setRegionId(r.id);
              setRound(0);
            }}
          >
            {r.title}{" "}
            {Array.from(
              { length: r.labels.length > 6 ? 2 : 1 },
              (_, i) => `labels.${r.id}.${i}`,
            ).every((id) => completed.includes(id))
              ? "✓"
              : ""}
          </button>
        ))}
      </div>
      <div className="bones-actions">
        {Array.from({ length: rounds }, (_, i) => (
          <button
            key={i}
            aria-pressed={round === i}
            onClick={() => setRound(i)}
          >
            Runda {i + 1}{" "}
            {completed.includes(`labels.${regionId}.${i}`) ? "✓" : ""}
          </button>
        ))}
      </div>
      <p>
        {region.view}. Numărul de pe reper rămâne același în fișa de
        recapitulare.
      </p>
      <MatchingActivity
        key={`${regionId}.${round}`}
        title={`Etichete: ${region.title}`}
        items={items}
        renderScene={(placed) => (
          <RegionScene region={region} indices={indices} placed={placed} />
        )}
        onWin={() => {
          complete(`labels.${regionId}.${round}`);
        }}
        ideas={[
          "Poziția unui os oferă indicii despre rolul său.",
          "Sinonimele din paranteză denumesc același os.",
        ]}
      />
      <section className="bones-sheet">
        <h2>
          {allDone
            ? "Felicitări! Ai identificat toate regiunile."
            : "Fișa vizuală de recapitulare"}
        </h2>
        <p>
          {completed.filter((id) => id.startsWith("labels.")).length} / 6 runde
          completate. Rezultatele se păstrează pe acest dispozitiv, dacă
          browserul permite.
        </p>
        <details open={allDone}>
          <summary>Vezi toate denumirile și reperele</summary>
          <div className="bones-sheet-grid">
            {regions.map((r) => (
              <article key={r.id}>
                <h3>{r.title}</h3>
                <RegionScene
                  staticView
                  region={r}
                  indices={r.labels.map((_, i) => i)}
                  placed={[]}
                />
                <ol>
                  {r.labels.map((l) => (
                    <li key={l.id}>
                      {l.label} — {l.role}
                    </li>
                  ))}
                </ol>
                <p>{r.view}</p>
              </article>
            ))}
          </div>
        </details>
      </section>
    </GameFrame>
  );
}
