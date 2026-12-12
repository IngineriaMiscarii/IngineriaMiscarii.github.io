import type { Point } from "./jointKinematics";
export type JointId = "elbow" | "knee" | "ankle" | "shoulder";
export type Muscle = {
  name: string;
  origin: Point;
  insertion: Point;
  color: string;
  via?: Point;
};
export type JointConfig = {
  id: JointId;
  title: string;
  view: string;
  pivot: Point;
  min: number;
  max: number;
  initial: number;
  rotationSign: number;
  proximal: string;
  distal: string;
  muscles: [Muscle, Muscle];
  actions: [string, string];
  explanations: [string, string];
  reference: string;
  question: string;
  options: string[];
  correct: number;
  answer: string;
};
const p = { x: 230, y: 215 };
export const joints: JointConfig[] = [
  {
    id: "elbow",
    title: "Cot",
    view: "Vedere laterală",
    pivot: p,
    min: 0,
    max: 110,
    initial: 0,
    rotationSign: 1,
    proximal:
      "M190 61 Q216 34 246 42 L246 54 L211 70 L196 82Z M219 52 Q230 31 246 52 L237 192 Q247 214 234 221 H223 Q210 214 223 192Z",
    distal:
      "M219 229 Q229 219 236 232 L236 354 L224 358Z M240 232 L248 234 L248 354 L241 354Z",
    muscles: [
      {
        name: "Biceps brahial / flexori",
        origin: { x: 196, y: 72 },
        insertion: { x: 221, y: 272 },
        color: "#B12F68",
      },
      {
        name: "Triceps brahial / extensori",
        origin: { x: 246, y: 66 },
        insertion: { x: 245, y: 232 },
        color: "#20658E",
      },
    ],
    actions: ["Flexie", "Extensie"],
    explanations: [
      "Bicepsul și ceilalți flexori produc tracțiunea care apropie antebrațul de braț.",
      "Tricepsul produce tracțiunea care întinde cotul; cele două segmente se aliniază.",
    ],
    reference: "0° = extensia schematică a cotului; valoarea crește la flexie.",
    question:
      "La flexia activă a cotului, ce grup produce tracțiunea principală în acest model?",
    options: [
      "Bicepsul și ceilalți flexori",
      "Tricepsul și ceilalți extensori",
      "Ligamentele articulației",
    ],
    correct: 0,
    answer:
      "Flexorii, inclusiv bicepsul, trag de antebraț prin tendoane. Tricepsul are acțiunea opusă.",
  },
  {
    id: "knee",
    title: "Genunchi",
    view: "Vedere laterală · anterior în stânga",
    pivot: p,
    min: 0,
    max: 100,
    initial: 0,
    rotationSign: -1,
    proximal:
      "M167 36 L205 28 L235 50 L227 69 L197 65 L179 81Z M240 33 Q270 29 291 49 L286 75 L267 83 L240 56Z M220 48 Q230 36 241 48 L238 190 Q254 213 239 223 L222 221 Q207 216 220 191Z",
    distal:
      "M218 232 Q229 224 242 233 L238 366 L223 370 L218 267 L210 257 L218 245Z M245 236 L251 237 L251 363 L246 365Z",
    muscles: [
      {
        name: "Ischiogambieri / flexori",
        origin: { x: 283, y: 69 },
        insertion: { x: 245, y: 283 },
        color: "#B12F68",
      },
      {
        name: "Cvadriceps / extensori",
        origin: { x: 181, y: 62 },
        insertion: { x: 211, y: 260 },
        via: { x: 196, y: 216 },
        color: "#20658E",
      },
    ],
    actions: ["Flexie", "Extensie"],
    explanations: [
      "Ischiogambierii contribuie la flexia genunchiului: gamba se deplasează posterior.",
      "Cvadricepsul transmite tracțiunea prin tendon și aparatul patelar, realizând extensia genunchiului.",
    ],
    reference:
      "0° = extensia schematică a genunchiului; valoarea crește la flexie.",
    question:
      "Ce grup realizează extensia activă a genunchiului în schema aceasta?",
    options: ["Ischiogambierii", "Cvadricepsul", "Oasele gambei, singure"],
    correct: 1,
    answer:
      "Cvadricepsul produce tracțiunea pentru extensie; patela participă la mecanica aparatului extensor.",
  },
  {
    id: "ankle",
    title: "Gleznă",
    view: "Vedere laterală · vârful piciorului spre dreapta",
    pivot: { x: 200, y: 280 },
    min: -25,
    max: 25,
    initial: 0,
    rotationSign: -1,
    proximal:
      "M145 52 Q160 38 180 49 L211 48 L211 65 L179 78 L150 85Z M189 53 Q199 43 210 56 L210 264 L201 279 L190 269Z M175 61 L181 62 L184 265 L177 270Z",
    distal:
      "M175 279 Q195 269 216 279 L237 292 L328 298 Q347 310 330 320 L211 313 L170 305Z",
    muscles: [
      {
        name: "Tibial anterior",
        origin: { x: 210, y: 88 },
        insertion: { x: 259, y: 302 },
        color: "#B12F68",
      },
      {
        name: "Triceps sural",
        origin: { x: 150, y: 73 },
        insertion: { x: 176, y: 298 },
        color: "#20658E",
      },
    ],
    actions: ["Dorsiflexie", "Flexie plantară"],
    explanations: [
      "Tibialul anterior contribuie la ridicarea vârfului piciorului spre gambă.",
      "Tricepsul sural transmite tracțiunea prin tendonul lui Ahile și coboară vârful piciorului.",
    ],
    reference:
      "0° = poziția neutră ilustrată; + = dorsiflexie, − = flexie plantară.",
    question: "Ce grup ridică vârful piciorului spre gambă în această schemă?",
    options: ["Tricepsul sural", "Tibialul anterior", "Cartilajul articular"],
    correct: 1,
    answer:
      "Tibialul anterior contribuie la dorsiflexie. Tricepsul sural produce flexia plantară.",
  },
  {
    id: "shoulder",
    title: "Umăr",
    view: "Vedere frontală · un singur plan al mișcării",
    pivot: { x: 270, y: 130 },
    min: 0,
    max: 90,
    initial: 0,
    rotationSign: 1,
    proximal:
      "M332 176 H342 V265 H332Z M277 106 Q310 80 350 105 L319 187 L279 146Z M244 104 Q300 84 350 96 L350 104 Q300 94 244 115Z",
    distal: "M260 146 Q270 132 281 146 L278 307 Q270 320 262 308Z",
    muscles: [
      {
        name: "Deltoid (porțiunea mijlocie)",
        origin: { x: 244, y: 108 },
        insertion: { x: 269, y: 212 },
        color: "#B12F68",
      },
      {
        name: "Grupuri adductoare (ilustrativ)",
        origin: { x: 337, y: 241 },
        insertion: { x: 277, y: 217 },
        color: "#20658E",
      },
    ],
    actions: ["Abducție", "Adducție"],
    explanations: [
      "Deltoidul mijlociu contribuie la ridicarea brațului lateral, departe de trunchi.",
      "Grupurile adductoare aduc brațul spre trunchi prin tracțiune.",
    ],
    reference:
      "0° = braț lângă trunchi; valoarea crește la abducție. Trunchiul este în dreapta desenului.",
    question: "În abducția brațului, ce se întâmplă în model?",
    options: [
      "Brațul se apropie de trunchi",
      "Deltoidul contribuie la ridicarea laterală a brațului",
      "Ligamentele împing humerusul",
    ],
    correct: 1,
    answer:
      "Deltoidul contribuie la abducție. Umărul este o articulație cu mișcări în mai multe planuri; aici explorăm doar unul.",
  },
];
