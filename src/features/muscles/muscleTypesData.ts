export const muscleTypes = [
  {
    id: "skeletal",
    name: "Striat scheletic",
    symbol: "💪",
    where: "Mușchii atașați scheletului",
    text: "Fibre lungi cu striații. Produce mișcări voluntare în multe situații și participă la postură și reflexe.",
    example: "Ridici o carte sau mergi.",
  },
  {
    id: "smooth",
    name: "Neted",
    symbol: "〰",
    where: "Pereții multor organe interne",
    text: "Celule fusiforme, fără striații vizibile. Acțiune involuntară, de exemplu în tubul digestiv.",
    example: "Deplasează conținutul intestinal.",
  },
  {
    id: "cardiac",
    name: "Striat cardiac",
    symbol: "♡",
    where: "Peretele inimii",
    text: "Celule striate, ramificate și conectate. Contracțiile involuntare susțin pomparea sângelui.",
    example: "Inima pompează sânge.",
  },
];
export const properties = [
  { name: "Excitabilitate", text: "Capacitatea de a răspunde la un stimul." },
  {
    name: "Contractilitate",
    text: "Capacitatea de a dezvolta tensiune prin contracție; mușchiul se poate scurta sau poate menține o poziție.",
  },
  {
    name: "Extensibilitate",
    text: "Capacitatea de a fi întins în anumite limite.",
  },
  {
    name: "Elasticitate",
    text: "Capacitatea de a reveni spre forma inițială după deformare.",
  },
];
export const steps = [
  {
    title: "Intenție și comandă",
    text: "Vrei să ridici o carte. Rețelele sistemului nervos central pregătesc comanda motorie.",
    symbol: "◎",
  },
  {
    title: "Semnal către mușchi",
    text: "Impulsurile ajung prin neuronii motori la mușchii implicați.",
    symbol: "ϟ",
  },
  {
    title: "Contracție și tracțiune",
    text: "Mușchii dezvoltă tensiune. Tendoanele transmit tracțiunea spre oase.",
    symbol: "⌁",
  },
  {
    title: "Mișcare",
    text: "Oasele se deplasează în jurul articulației: antebrațul și cartea se ridică.",
    symbol: "↗",
  },
  {
    title: "Feedback senzorial",
    text: "Receptorii trimit informații despre poziție și mișcare către sistemul nervos, care ajustează comanda.",
    symbol: "↺",
  },
];
export const typesQuestion = {
  question: "Ce tip de țesut muscular deplasează conținutul intestinului?",
  options: ["Striat scheletic", "Neted", "Striat cardiac"],
  correct: 1,
  answer:
    "Musculatura netedă din peretele intestinal contribuie la deplasarea conținutului, fără comandă voluntară directă.",
};
export const propertiesQuestion = {
  question: "Cum numim capacitatea mușchiului de a răspunde la un stimul?",
  options: ["Elasticitate", "Extensibilitate", "Excitabilitate"],
  correct: 2,
  answer:
    "Excitabilitatea este răspunsul la stimul. Elasticitatea înseamnă revenire după deformare, iar extensibilitatea permite întinderea.",
};
export const coordinationQuestion = {
  question:
    "Cine transmite comanda și cine produce tracțiunea pentru ridicarea cărții?",
  options: [
    "Sistemul nervos transmite comanda; mușchii produc tracțiunea",
    "Tendoanele decid; oasele se contractă",
    "Articulația trimite comanda și împinge oasele",
  ],
  correct: 0,
  answer:
    "Sistemul nervos coordonează, mușchii dezvoltă tensiune, iar tendoanele transmit tracțiunea către oase.",
};
