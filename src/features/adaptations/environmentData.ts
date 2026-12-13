export type EnvironmentId = 'terestru' | 'acvatic' | 'aerian';
export const environmentIds: EnvironmentId[] = ['aerian', 'terestru', 'acvatic'];
export function isEnvironment(value: unknown): value is EnvironmentId {
  return environmentIds.includes(value as EnvironmentId);
}
export const environments = {
  aerian: {
    name: 'Aerian', verb: 'Urcă printre nori', icon: '↑', subtitle: 'Aripi, aer și echilibru',
    intro: 'Cum te susții și cum schimbi direcția când nu ai pământ sub picioare?',
    challenges: [
      ['Portanță', 'Aerul exercită forțe asupra aripilor. Forma și mișcarea lor contribuie la susținerea corpului.'],
      ['Propulsie și control', 'Bătăile aripilor pot produce propulsie. Coada și poziția aripilor ajută la schimbarea direcției.'],
      ['Planare sau zbor activ?', 'În planare nu se bat aripile pentru propulsie. Curenții de aer pot susține păsările; veverița zburătoare coboară între puncte aflate la înălțimi diferite.'],
    ],
    ideas: ['O aripă poate avea pene, membrană sau o structură de insectă.', 'Veverița zburătoare planează; nu realizează zbor activ.'],
  },
  terestru: {
    name: 'Terestru', verb: 'Explorează uscatul', icon: '↔', subtitle: 'Pași, salturi și alunecări',
    intro: 'Pe uscat, corpul are nevoie de susținere și de contact cu solul pentru a înainta.',
    challenges: [
      ['Sprijin', 'Oasele sau exoscheletul pot susține corpul. Râma folosește un schelet hidrostatic: lichidul din corp opune rezistență mușchilor.'],
      ['Aderență', 'Contactul cu solul permite împingerea. Copitele, cheții și solzii ventrali interacționează diferit cu suprafața.'],
      ['Mai multe soluții', 'Membrele pot realiza pași sau salturi. Animalele fără picioare folosesc ondulații ori contracții ale corpului.'],
    ],
    ideas: ['Locomoția terestră cere sprijin și interacțiune cu solul.', 'Lipsa picioarelor nu înseamnă lipsa mișcării: observă râma, șarpele și melcul.'],
  },
  acvatic: {
    name: 'Acvatic', verb: 'Coboară sub apă', icon: '↓', subtitle: 'Înotătoare, brațe și jeturi',
    intro: 'Apa susține corpul, dar opune rezistență deplasării. Descoperă cum o folosesc animalele.',
    challenges: [
      ['Flotabilitate', 'Apa exercită o forță de susținere. Animalele își controlează adâncimea prin structuri și mișcări diferite.'],
      ['Rezistență', 'Forma hidrodinamică ajută corpul să înainteze prin apă. Nu toate animalele acvatice au aceeași formă.'],
      ['Propulsie', 'Coada, înotătoarele, aripile sau un jet de apă pot produce înaintarea. Crabul din atlas merge pe fundul apei.'],
    ],
    ideas: ['Delfinul mișcă vertical coada, iar rechinul o mișcă lateral.', 'Un mediu comun poate avea soluții diferite: înot, jet, pulsare sau mers pe substrat.'],
  },
} as const;
