import { boneGeometry } from "./skeletonGeometry";
export function SkeletonScene({ placed }: { placed: string[] }) {
  return (
    <svg
      viewBox="0 0 360 605"
      role="img"
      aria-label={`Schelet frontal: ${placed.length} din 14 grupuri montate`}
      className="bones-skeleton"
    >
      <path
        className="bones-body"
        d="M154 8 Q180 -2 206 8 Q230 28 213 82 L212 103 Q255 105 265 134 L306 335 Q310 360 291 356 L255 242 L232 181 L230 302 L223 332 L233 560 L251 582 Q255 597 233 594 L203 582 L180 380 L157 582 L127 594 Q105 597 109 582 L127 560 L137 332 L130 302 L128 181 L105 242 L69 356 Q50 360 54 335 L95 134 Q105 105 148 103 L147 82 Q130 28 154 8Z"
      />
      <g className="bones-anatomy">
        {boneGeometry.map((b) => (
          <g
            key={b.id}
            className={placed.includes(b.id) ? "is-placed" : "is-ghost"}
          >
            {b.paths.map((d, i) => (
              <path d={d} key={i} />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
