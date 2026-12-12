import type { JointConfig } from "./jointData";
import type { useJointMotion } from "./useJointMotion";
export function JointControls({
  joint,
  motion,
}: {
  joint: JointConfig;
  motion: ReturnType<typeof useJointMotion>;
}) {
  return (
    <div className="muscles-controls">
      <label htmlFor="joint-angle">
        Unghi în model:{" "}
        <strong>
          <output>{Math.round(motion.angle)}°</output>
        </strong>
      </label>
      <input
        id="joint-angle"
        type="range"
        min={joint.min}
        max={joint.max}
        step="1"
        value={motion.angle}
        onChange={(e) => motion.manual(Number(e.target.value))}
      />
      <p>{joint.reference}</p>
      <div className="muscles-actions">
        {joint.actions.map((a, i) => (
          <button
            key={a}
            aria-pressed={motion.action === i}
            onClick={() => motion.choose(i as 0 | 1)}
          >
            {a}
          </button>
        ))}
      </div>
      <div className="muscles-actions">
        <button
          onClick={motion.play}
          disabled={motion.reduced || motion.playing}
        >
          Redă lent
        </button>
        <button onClick={motion.pause} disabled={!motion.playing}>
          Pauză
        </button>
        <button onClick={motion.reset}>Reset</button>
      </div>
      {motion.reduced && (
        <p>
          Mișcarea redusă este activată. Explorează pozițiile cu glisorul sau
          butoanele.
        </p>
      )}
    </div>
  );
}
