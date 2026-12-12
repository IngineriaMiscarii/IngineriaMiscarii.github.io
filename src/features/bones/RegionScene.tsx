import type { Region } from "./regionData";
import { calloutLayout } from "./calloutLayout";
export function RegionScene({
  region,
  indices,
  placed,
  staticView = false,
}: {
  staticView?: boolean;
  region: Region;
  indices: number[];
  placed: string[];
}) {
  const positions = calloutLayout(
    indices.map((index) => region.labels[index]),
    390,
  );
  return (
    <div className="bones-region-scene">
      <svg
        viewBox="0 0 360 390"
        role="img"
        aria-label={`${region.title}: ${region.view}`}
      >
        <g className="bones-anatomy">
          {region.paths.map((d, i) => (
            <path d={d} key={i} />
          ))}
        </g>
        {indices.map((index, j) => {
          const label = region.labels[index];
          const endX = positions[j].x;
          const endY = positions[j].y;
          return (
            <g className="bones-callout" key={label.id}>
              <path d={`M${label.x} ${label.y} L${endX} ${endY}`} />
              <circle cx={label.x} cy={label.y} r="3" />
            </g>
          );
        })}
      </svg>
      {indices.map((index, j) => {
        const label = region.labels[index];
        return staticView ? (
          <span
            key={label.id}
            className="bones-static-marker"
            style={{
              left: `${(positions[j].x / 360) * 100}%`,
              top: `${(positions[j].y / 390) * 100}%`,
            }}
          >
            {index + 1}
          </span>
        ) : (
          <button
            key={label.id}
            data-bone-target={label.id}
            className={`bones-target ${placed.includes(label.id) ? "is-done" : ""}`}
            disabled={placed.includes(label.id)}
            style={{
              left: `${(positions[j].x / 360) * 100}%`,
              top: `${(positions[j].y / 390) * 100}%`,
            }}
            aria-label={`Reperul ${index + 1}`}
          >
            {placed.includes(label.id) ? "✓" : index + 1}
          </button>
        );
      })}
    </div>
  );
}
