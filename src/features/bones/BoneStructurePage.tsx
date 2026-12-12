import { useState } from "react";
import { GameFrame } from "./GameFrame";
import { structures, boneTypes } from "./structureData";
import { MatchingActivity } from "./MatchingActivity";
import { useBoneProgress } from "./useBoneProgress";
function LongBone() {
  return (
    <svg
      viewBox="0 0 360 440"
      role="img"
      aria-label="Secțiune longitudinală schematică printr-un os lung"
    >
      <defs>
        <linearGradient id="bone-ivory">
          <stop stopColor="#e3bd89" />
          <stop offset=".4" stopColor="#fff7de" />
          <stop offset="1" stopColor="#eacb9d" />
        </linearGradient>
        <pattern
          id="trabeculae"
          width="17"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0 L17 18 M17 0 L0 18 M0 9 H17"
            fill="none"
            stroke="#b48256"
            strokeWidth="2"
          />
        </pattern>
      </defs>
      <path
        d="M147 40 Q107 29 109 75 Q105 106 133 131 L143 310 Q119 335 115 358 Q105 403 146 404 Q171 388 184 401 Q222 425 245 389 Q254 358 225 325 L217 128 Q256 84 235 48 Q218 21 191 42 Q167 53 147 40Z"
        fill="url(#bone-ivory)"
        stroke="#916b50"
        strokeWidth="3"
      />
      <path
        d="M145 58 Q121 49 125 82 Q124 103 145 121 L204 121 Q238 91 221 61 Q205 46 190 63Z M146 333 Q119 359 132 382 Q147 395 167 378 L193 385 Q228 406 232 376 Q236 353 211 334Z"
        fill="url(#trabeculae)"
        stroke="#b48256"
      />
      <path
        d="M160 129 H201 L207 330 H159Z"
        fill="#fae3b1"
        stroke="#c0915a"
        strokeWidth="3"
      />
      <path
        d="M170 148 Q194 158 187 198 Q179 236 195 274 L193 312 L172 314 Q184 267 171 237Z"
        fill="#e9b65b"
      />
      <path
        d="M113 53 Q109 33 140 32 Q172 46 190 35 Q222 18 236 42 L238 57 Q218 38 191 52 Q167 65 144 51 Q123 42 113 65Z M117 383 Q124 410 146 408 Q172 392 188 408 Q224 433 246 396 L243 383 Q223 415 192 394 Q169 382 147 394 Q127 402 117 383Z"
        fill="#91cef3"
        stroke="#20658e"
        strokeWidth="2"
      />
      <path
        d="M133 133 L141 306 L130 286 L124 178Z"
        fill="#f28ab5"
        stroke="#b12f68"
        strokeWidth="2"
      />
      <path
        d="M235 136 H245 V309 H235 M237 58 H252 V118 H237 M241 335 H253 V388 H241"
        fill="none"
        stroke="#52677d"
        strokeWidth="2"
      />
    </svg>
  );
}
export function BoneStructurePage() {
  const [active, setActive] = useState(0);
  const { complete } = useBoneProgress();
  const s = structures[active];
  return (
    <GameFrame
      title="În interiorul unui os"
      intro="Osul este un organ viu. Explorează secțiunea, compară formele și descoperă cum ajută fiecare structură."
    >
      <section className="bones-atlas">
        <h2>Un os lung, strat cu strat</h2>
        <div className="bones-atlas-grid">
          <div className="bones-long-scene">
            <LongBone />
            {structures.map((part, i) => (
              <button
                key={part.id}
                className="bones-target"
                aria-label={part.label}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                style={{
                  left: `${(part.x / 360) * 100}%`,
                  top: `${(part.y / 440) * 100}%`,
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div>
            <div className="bones-selectors">
              {structures.map((part, i) => (
                <button
                  key={part.id}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                >
                  {i + 1}. {part.label}
                </button>
              ))}
            </div>
            <div className="bones-region-detail" aria-live="polite">
              <h3>{s.label}</h3>
              <p>{s.role}</p>
            </div>
            <p>
              În această schemă, galbenul din diafiză sugerează măduva galbenă.
              Măduva roșie se găsește în spațiile țesutului spongios;
              distribuția se schimbă cu vârsta.
            </p>
          </div>
        </div>
      </section>
      <section>
        <h2>Patru forme, roluri diferite</h2>
        <div className="bones-type-grid">
          {boneTypes.map((type) => (
            <article key={type.label}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path d={type.shape} />
              </svg>
              <h3>Oase {type.label.toLowerCase()}</h3>
              <strong>{type.example}</strong>
              <p>{type.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bones-composition">
        <h2>Flexibilitate + rezistență</h2>
        <div>
          <article>
            <h3>Colagenul</h3>
            <p>
              Componenta organică oferă rezistență la întindere și o anumită
              flexibilitate.
            </p>
          </article>
          <article>
            <h3>Mineralele</h3>
            <p>
              Sărurile minerale, în special cele de calciu și fosfat, contribuie
              la duritate și rezistență la compresiune.
            </p>
          </article>
        </div>
        <p>
          Împreună cu celulele și apa, aceste componente formează un țesut viu
          care se remodelează permanent.
        </p>
      </section>
      <h2>Mini-misiune: structura și rolul</h2>
      <MatchingActivity
        title="Asociază structura cu rolul"
        items={structures.map((p) => ({ ...p, hint: p.role }))}
        onWin={() => complete("structure")}
        ideas={[
          "Osul conține țesut compact, țesut spongios și măduvă.",
          "Colagenul și mineralele contribuie împreună la proprietățile osului.",
        ]}
        renderScene={(placed) => (
          <div className="bones-role-targets">
            {structures.map((part, i) => (
              <button
                key={part.id}
                data-bone-target={part.id}
                disabled={placed.includes(part.id)}
                aria-label={`Rolul ${i + 1}: ${part.role}`}
              >
                {placed.includes(part.id) ? "✓" : i + 1}. {part.role}
              </button>
            ))}
          </div>
        )}
      />
    </GameFrame>
  );
}
