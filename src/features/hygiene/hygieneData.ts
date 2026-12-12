export type BackpackPosition = "none" | "left" | "right" | "both";
export const backpackPositions: {
  id: BackpackPosition;
  label: string;
  text: string;
}[] = [
  {
    id: "none",
    label: "Fără rucsac",
    text: "Poziție neutră a modelului. Coloana are curburi fiziologice; corpurile reale nu sunt perfect simetrice.",
  },
  {
    id: "left",
    label: "Umărul stâng",
    text: "Sarcina asimetrică poate solicita musculatura și poate produce compensări temporare ale posturii sau disconfort.",
  },
  {
    id: "right",
    label: "Umărul drept",
    text: "Sarcina este distribuită inegal. Înclinarea din model este o compensare temporară, nu apariția unei boli.",
  },
  {
    id: "both",
    label: "Ambii umeri",
    text: "Ambele bretele ajustate și rucsacul aproape de corp distribuie sarcina mai echilibrat.",
  },
];
export const backpackQuestion = {
  question: "Ce alegere distribuie mai echilibrat sarcina și de ce?",
  options: [
    "Ambele bretele ajustate, deoarece distribuie sarcina pe ambii umeri",
    "Un singur umăr, deoarece greutatea dispare",
    "Orice rucsac vindecă o curbură a coloanei",
  ],
  correct: 0,
  answer:
    "Folosește ambele bretele și reglează rucsacul aproape de corp. Elimină obiectele inutile și cere ajutor dacă apare disconfort.",
};
export const spineForms = [
  {
    id: "physiological",
    name: "Curburi fiziologice",
    description:
      "Aliniere schematică din spate; curburi naturale în regiunea cervicală, toracică și lombară, văzute lateral.",
    back: "M70 45 V215",
    side: "M74 45 C48 72 94 98 77 131 C59 162 89 179 72 215",
  },
  {
    id: "scoliosis",
    name: "Scolioză",
    description:
      "Deviere laterală a coloanei, asociată cu rotație vertebrală; modificare tridimensională.",
    back: "M70 45 C106 84 34 125 64 157 C96 181 82 199 70 215",
    side: "M74 45 C48 72 94 98 77 131 C59 162 89 179 72 215",
  },
  {
    id: "kyphosis",
    name: "Hipercifoză",
    description: "Accentuarea curburii toracice, observată din lateral.",
    back: "M70 45 V215",
    side: "M74 45 C48 70 116 84 99 129 C69 170 88 182 72 215",
  },
  {
    id: "lordosis",
    name: "Hiperlordoză",
    description: "Accentuarea curburii lombare, observată din lateral.",
    back: "M70 45 V215",
    side: "M74 45 C48 72 94 98 77 131 C29 165 91 187 72 215",
  },
];
export const habits = [
  {
    id: "straps",
    question:
      "Porți rucsacul pe un singur umăr. Ce alegere reduce încărcarea asimetrică?",
    options: [
      "Folosești ambele bretele ajustate",
      "Îl încarci cu mai multe obiecte",
      "Îl porți mereu pe același umăr",
    ],
    correct: 0,
    answer:
      "Ambele bretele distribuie mai echilibrat sarcina. Nu atribuim scolioza idiopatică purtării rucsacului.",
  },
  {
    id: "breaks",
    question: "Stai mult timp în aceeași poziție. Ce poți schimba?",
    options: [
      "Rămâi complet nemișcat",
      "Faci pauze regulate și alternezi pozițiile",
      "Îți ignori disconfortul",
    ],
    correct: 1,
    answer:
      "Schimbarea poziției și pauzele de mișcare ajută confortul și reduc solicitarea prelungită.",
  },
  {
    id: "shoes",
    question: "Încălțămintea este incomodă în timpul activității. Ce alegi?",
    options: [
      "O pereche și mai strâmtă",
      "Continui indiferent de disconfort",
      "Încălțăminte adecvată activității",
    ],
    correct: 2,
    answer: "Încălțămintea potrivită activității oferă sprijin și confort.",
  },
  {
    id: "help",
    question:
      "Observi durere persistentă sau o modificare a formei spatelui. Ce faci?",
    options: [
      "Îți stabilești singur un diagnostic",
      "Vorbești cu un adult și ceri evaluare medicală",
      "Alegi un sport drept tratament universal",
    ],
    correct: 1,
    answer:
      "Personalul medical poate evalua situația. O fotografie sau un joc nu stabilesc un diagnostic.",
  },
];
export const specialistQuestion = {
  question:
    "Pentru o afecțiune a coloanei deja confirmată, ce alegere este potrivită?",
  options: [
    "Același sport vindecă toate curburile",
    "Evaluare și plan individualizat de specialist",
    "Copiezi exerciții alese după aspectul unui coleg",
  ],
  correct: 1,
  answer:
    "Activitatea fizică poate avea beneficii generale. Exercițiile sau sportul pentru o afecțiune diagnosticată se stabilesc individual cu specialistul.",
};
export const prevention = [
  [
    "Pauze de mișcare",
    "Alternează pozițiile și întrerupe perioadele lungi de stat la birou.",
  ],
  [
    "Mișcare potrivită",
    "Alege activități adaptate posibilităților și recomandărilor tale.",
  ],
  ["Încălzire", "Pregătește-te treptat pentru activitatea sportivă."],
  [
    "Încălțăminte",
    "Folosește încălțăminte potrivită activității și confortabilă.",
  ],
];
