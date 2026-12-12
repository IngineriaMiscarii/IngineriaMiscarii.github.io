export type AidItemId =
  | "wrapped-cold"
  | "elastic-bandage"
  | "support"
  | "warming-ointment"
  | "phone"
  | "over-tight-bandage";
export type InjuryId = "sprain" | "dislocation" | "fracture";
export type AidRule = {
  itemId: AidItemId;
  classification: "required" | "conditional" | "not-recommended";
  explanation: string;
  needsTrainedAdult?: boolean;
};
export type InjuryCase = {
  id: InjuryId;
  title: string;
  context: string;
  urgency: "adult-and-assessment" | "urgent";
  definition: string;
  structure: number;
  rules: AidRule[];
};
export const safetyActions = [
  { id: "stop", label: "Oprește activitatea sportivă" },
  { id: "adult", label: "Anunță un adult / profesor" },
  {
    id: "protect",
    label: "Protejează membrul: fără sprijin pe el sau mers forțat",
  },
  {
    id: "no-manipulation",
    label: "Păstrează poziția găsită: fără tragere sau îndreptare",
  },
];
export const aidItems: { id: AidItemId; label: string }[] = [
  { id: "wrapped-cold", label: "Compresă rece învelită în prosop" },
  { id: "elastic-bandage", label: "Fașă elastică" },
  { id: "support", label: "Suport moale / atelă doar cu adult instruit" },
  { id: "warming-ointment", label: "Unguent încălzitor" },
  { id: "phone", label: "Telefon pentru ajutor" },
  { id: "over-tight-bandage", label: "Bandaj excesiv de strâns" },
];
const unsafe: AidRule[] = [
  {
    itemId: "warming-ointment",
    classification: "not-recommended",
    explanation:
      "În aceste leziuni recente nu alegem căldură sau masaj. Nu recomandăm medicamente în joc.",
  },
  {
    itemId: "over-tight-bandage",
    classification: "not-recommended",
    explanation:
      "Strângerea excesivă poate afecta circulația; nu este o alegere sigură.",
  },
];
const support: AidRule = {
  itemId: "support",
  classification: "conditional",
  needsTrainedAdult: true,
  explanation:
    "Doar adultul instruit oferă suport moale în poziția găsită, fără manipulare. Elevul nu aplică o atelă rigidă și nu îndreaptă membrul.",
};
const urgentRules: AidRule[] = [
  ...unsafe,
  support,
  {
    itemId: "phone",
    classification: "required",
    explanation:
      "Durerea severă, deformarea și imposibilitatea folosirii membrului justifică ajutor medical urgent; adultul apelează 112 în acest scenariu.",
  },
  {
    itemId: "elastic-bandage",
    classification: "not-recommended",
    explanation:
      "În această suspiciune cu deformare nu alegem înfășurarea sau compresia membrului; solicităm ajutor urgent fără manipulare.",
  },
  {
    itemId: "wrapped-cold",
    classification: "conditional",
    explanation:
      "Adultul poate folosi rece învelit numai fără a mișca membrul și fără a întârzia solicitarea ajutorului. Nu este obligatoriu în acest scenariu.",
  },
];
export const injuries: InjuryCase[] = [
  {
    id: "sprain",
    title: "Entorsă ușoară, deja evaluată",
    context:
      "În scenariul fictiv, un coleg și-a răsucit glezna pe teren. Un profesionist a evaluat deja leziunea ca entorsă ușoară, fără semne alarmante; profesorul este lângă coleg. Nu stabilești tu diagnosticul.",
    urgency: "adult-and-assessment",
    definition: "Entorsa este o leziune a ligamentelor unei articulații.",
    structure: 0,
    rules: [
      ...unsafe,
      support,
      {
        itemId: "wrapped-cold",
        classification: "required",
        explanation:
          "În această entorsă recentă alegem rece învelit într-un prosop, folosit cu ajutorul adultului; nu punem gheață direct pe piele.",
      },
      {
        itemId: "elastic-bandage",
        classification: "conditional",
        needsTrainedAdult: true,
        explanation:
          "O fașă poate fi folosită numai de un adult care știe să o aplice fără strângere excesivă.",
      },
      {
        itemId: "phone",
        classification: "conditional",
        explanation:
          "Telefonul poate ajuta la contactarea familiei sau a personalului medical. Nu apelăm 112 de rutină pentru entorsa ușoară deja evaluată.",
      },
    ],
  },
  {
    id: "dislocation",
    title: "Suspiciune de luxație",
    context:
      "Un coleg a căzut pe teren. Scenariul oferă o suspiciune de luxație a gleznei, cu deformare evidentă, durere severă și imposibilitatea folosirii membrului. Profesorul solicită ajutor medical urgent; nu încercăm repoziționarea.",
    urgency: "urgent",
    definition:
      "Luxația reprezintă deplasarea suprafețelor articulare din raportul lor normal.",
    structure: 1,
    rules: urgentRules.map((r) => ({ ...r })),
  },
  {
    id: "fracture",
    title: "Suspiciune de fractură închisă",
    context:
      "În scenariul fictiv, o cădere este urmată de durere severă, deformarea gambei și imposibilitatea de a folosi membrul. Există suspiciune de fractură închisă, fără plagă. Profesorul solicită ajutor medical urgent.",
    urgency: "urgent",
    definition: "Fractura reprezintă o discontinuitate a osului.",
    structure: 2,
    rules: urgentRules.map((r) => ({ ...r })),
  },
];
export const structureOptions = [
  "Ligamentele articulației",
  "Raportul dintre suprafețele articulare",
  "Continuitatea osului",
];
export const conductQuestion = {
  question: "Care este conduita potrivită în acest scenariu?",
  options: [
    "Oprești activitatea, anunți adultul și protejezi membrul fără manipulare",
    "Îndrepți membrul ca să îi verifici forma",
    "Îi ceri colegului să meargă, chiar dacă îl doare",
  ],
  correct: 0,
  answer:
    "Ceri ajutorul adultului și protejezi membrul în poziția găsită, fără să forțezi mișcarea. Adultul solicită evaluarea medicală potrivită contextului.",
};
