import type { AidItemId } from "./injuryData";
export function AidIcon({ id }: { id: AidItemId }) {
  return (
    <svg viewBox="0 0 100 90" className="hygiene-aid-icon" aria-hidden="true">
      {id === "wrapped-cold" ? (
        <g>
          <rect x="12" y="16" width="76" height="56" rx="14" fill="#91cef3" />
          <path
            d="M14 45 Q50 18 86 45 V72 H14Z"
            fill="#fff0f6"
            stroke="#b12f68"
            strokeWidth="2"
          />
          <path
            d="M50 20 V42 M39 25 L61 37 M39 37 L61 25"
            stroke="white"
            strokeWidth="3"
          />
        </g>
      ) : id === "phone" ? (
        <g>
          <rect x="28" y="7" width="44" height="76" rx="10" fill="#23364b" />
          <rect x="34" y="17" width="32" height="51" rx="4" fill="#eaf7ff" />
          <circle cx="50" cy="76" r="3" fill="#f28ab5" />
          <path
            d="M43 32 Q38 43 57 53"
            fill="none"
            stroke="#20658e"
            strokeWidth="6"
          />
        </g>
      ) : id === "support" ? (
        <g>
          <rect
            x="10"
            y="36"
            width="80"
            height="25"
            rx="10"
            fill="#91cef3"
            stroke="#20658e"
            strokeWidth="2"
          />
          <path d="M17 66 H83" stroke="#c59c6c" strokeWidth="8" />
          <path d="M29 32 V70 M69 32 V70" stroke="#f28ab5" strokeWidth="6" />
        </g>
      ) : id === "warming-ointment" ? (
        <g>
          <path
            d="M31 22 H69 L64 75 H36Z"
            fill="#f28ab5"
            stroke="#b12f68"
            strokeWidth="2"
          />
          <path d="M36 13 H64 V25 H36Z" fill="#23364b" />
          <path
            d="M44 38 Q34 55 49 63 Q67 58 54 42 Q55 54 47 54Z"
            fill="#fff0f6"
          />
        </g>
      ) : (
        <g>
          <ellipse
            cx="50"
            cy="48"
            rx="34"
            ry="27"
            fill="#fff0f6"
            stroke="#b12f68"
            strokeWidth="3"
          />
          <ellipse
            cx="50"
            cy="48"
            rx="15"
            ry="12"
            fill="#eaf7ff"
            stroke="#b12f68"
            strokeWidth="2"
          />
          <path
            d="M16 48 V72 H47"
            fill="none"
            stroke="#f28ab5"
            strokeWidth="12"
          />
          {id === "over-tight-bandage" && (
            <path
              d="M13 12 L87 81 M87 12 L13 81"
              stroke="#b93855"
              strokeWidth="5"
            />
          )}
        </g>
      )}
    </svg>
  );
}
