import type { InjuryCase } from "./injuryData";
export function InjuryScene({ injury }: { injury: InjuryCase }) {
  return (
    <figure className="hygiene-injury-scene">
      <svg
        viewBox="0 0 520 340"
        role="img"
        aria-label="Scenă fictivă pe teren: coleg așezat, profesor alături. Detaliu schematic al leziunii descrise în text, fără diagnostic din imagine."
      >
        <rect x="5" y="5" width="510" height="330" rx="26" fill="#eaf7ff" />
        <path d="M5 190 H515 V308 Q260 352 5 308Z" fill="#e9f8f0" />
        <path d="M25 242 H310 M255 190 V318" stroke="white" strokeWidth="3" />
        <g>
          <circle cx="182" cy="105" r="23" fill="#eac3a2" />
          <path
            d="M156 144 Q180 124 199 148 L211 215 H152Z"
            fill="#f7c1d6"
            stroke="#b12f68"
            strokeWidth="2"
          />
          <path
            d="M158 164 L133 219 M197 162 L224 204"
            stroke="#d7ac8e"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M173 215 L216 238 L271 249 M192 214 L228 229 L279 226"
            stroke="#52677d"
            strokeWidth="18"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="80" cy="87" r="23" fill="#c79b78" />
          <path
            d="M58 123 H101 L112 210 H48Z"
            fill="#91cef3"
            stroke="#20658e"
            strokeWidth="2"
          />
          <path
            d="M60 210 L56 285 M98 210 L106 285"
            stroke="#23364b"
            strokeWidth="15"
            strokeLinecap="round"
          />
        </g>
        <circle
          cx="402"
          cy="155"
          r="88"
          fill="#fff"
          stroke="#d5c9d9"
          strokeWidth="2"
        />
        <g
          transform="translate(339 96)"
          stroke="#896b51"
          strokeWidth="3"
          fill="#fff0d9"
        >
          <path d="M34 0 H58 V48 L43 62 L30 47Z" />
          {injury.id === "fracture" ? (
            <path d="M34 65 L46 69 L36 81 L53 86 L54 122 H32 L30 87 L40 81 L28 75Z" />
          ) : (
            <path
              d={
                injury.id === "dislocation"
                  ? "M60 68 L84 72 L79 120 H57Z"
                  : "M33 72 H57 L59 122 H31Z"
              }
            />
          )}
          <path
            d={
              injury.id === "sprain"
                ? "M20 46 L21 86 M68 46 L69 85"
                : "M21 47 L70 83"
            }
            stroke="#b12f68"
            strokeWidth="6"
            fill="none"
            strokeDasharray={injury.id === "sprain" ? "7 5" : undefined}
          />
        </g>
        <text x="400" y="268" textAnchor="middle" className="hygiene-svg-text">
          Detaliu schematic
        </text>
      </svg>
      <figcaption>
        {injury.definition} Cazul este precizat în text; ilustrația nu permite
        un diagnostic real.
      </figcaption>
    </figure>
  );
}
