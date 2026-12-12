import { bones } from "./boneData";
import { boneGeometry } from "./skeletonGeometry";
import { BonePart } from "./BonePart";
import { SkeletonScene } from "./SkeletonScene";
import { MatchingActivity } from "./MatchingActivity";
import { GameFrame } from "./GameFrame";
import { useBoneProgress } from "./useBoneProgress";
import { calloutLayout } from "./calloutLayout";
const positions = calloutLayout(
  boneGeometry.map((b) => ({ x: b.point[0], y: b.point[1] })),
  605,
);
export function SkeletonGame() {
  const { complete } = useBoneProgress();
  return (
    <GameFrame
      title="Construiește scheletul"
      intro="14 piese, o singură misiune: reconstruiește cadrul viu al corpului."
    >
      <MatchingActivity
        items={bones}
        title="Puzzle schelet"
        renderPiece={(id) => <BonePart id={id} />}
        onWin={() => complete("skeleton")}
        ideas={[
          "Scheletul protejează organele și susține corpul.",
          "Oasele, mușchii și articulațiile lucrează împreună pentru mișcare.",
        ]}
        renderScene={(placed) => (
          <div className="bones-target-scene">
            <SkeletonScene placed={placed} />
            <svg
              className="bones-target-lines"
              viewBox="0 0 360 605"
              aria-hidden="true"
            >
              {boneGeometry.map((b, i) => (
                <path
                  key={b.id}
                  d={`M${b.point[0]} ${b.point[1]} L${positions[i].x} ${positions[i].y}`}
                />
              ))}
            </svg>
            {boneGeometry.map((b, i) => (
              <button
                key={b.id}
                data-bone-target={b.id}
                className={`bones-target ${placed.includes(b.id) ? "is-done" : ""}`}
                style={{
                  left: `${(positions[i].x / 360) * 100}%`,
                  top: `${(positions[i].y / 605) * 100}%`,
                }}
                disabled={placed.includes(b.id)}
                aria-label={`Destinația ${i + 1}: ${bones[i].destination}`}
              >
                {placed.includes(b.id) ? "✓" : i + 1}
              </button>
            ))}
          </div>
        )}
      />
      <p className="bones-caption">
        Vedere frontală: dreapta anatomică este în stânga imaginii. Omoplații
        sunt explorați în vederea posterioară din jocul de etichete.
      </p>
    </GameFrame>
  );
}
