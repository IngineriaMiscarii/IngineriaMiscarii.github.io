import type { EnvironmentId } from './environmentData';
export const locomotions = {
  run: 'Alergare rapidă', hop: 'Salturi', walk: 'Mers', gallop: 'Mers și galop',
  slither: 'Târâre undulatorie', crawl: 'Deplasare peristaltică', glide: 'Alunecare pe substrat',
  swim: 'Înot', jet: 'Propulsie cu jet', pulse: 'Pulsarea umbrelei', arms: 'Deplasare cu brațele',
  soar: 'Planare', hover: 'Zbor staționar', fly: 'Zbor activ', dynamic: 'Planare dinamică',
} as const;
export type LocomotionId = keyof typeof locomotions;
export type Animal = {
  id: string; name: string; group: string; environment: EnvironmentId; symbolId: string;
  locomotion: LocomotionId; correctLocomotionIds: readonly LocomotionId[];
  adaptation: string; correctAdaptationIds: readonly string[]; explanation: string;
  observation: string; source: { title: string; url: string };
};
const adw = (taxon: string) => ({ title: `Animal Diversity Web — ${taxon.replaceAll('_', ' ')}`, url: `https://animaldiversity.org/accounts/${taxon}/` });
type Entry = [id: string, name: string, group: string, movement: LocomotionId, adaptation: string, explanation: string, observation: string, source: Animal['source']];
function catalog(environment: EnvironmentId, entries: Entry[]): Animal[] {
  return entries.map(([id, name, group, locomotion, adaptation, explanation, observation, source]) => ({
    id, name, group, environment, symbolId: id, locomotion, correctLocomotionIds: [locomotion],
    adaptation, correctAdaptationIds: [id], explanation, observation, source,
  }));
}
export const animals: Animal[] = [
  ...catalog('terestru', [
    ['cheetah', 'Ghepard', 'Acinonyx jubatus', 'run', 'Coloană flexibilă și membre lungi', 'Flexibilitatea coloanei și membrele lungi permit pași mari în alergare. Coada contribuie la controlul virajelor pe uscat.', 'Urmărește spatele arcuit și membrele întinse.', {title:'Smithsonian National Zoo — Cheetah', url:'https://nationalzoo.si.edu/animals/cheetah'}],
    ['kangaroo', 'Cangur', 'Cangur roșu', 'hop', 'Membre posterioare puternice și coadă de echilibru', 'Membrele posterioare produc împingerea în salt, iar coada ajută echilibrul. La deplasarea lentă, cangurul poate folosi și coada ca sprijin.', 'Compară membrele posterioare cu cele anterioare.', adw('Macropus_rufus')],
    ['horse', 'Cal', 'Cal domestic', 'gallop', 'Membre alungite terminate cu copite', 'Membrele alungite realizează pași și galop, iar copitele fac contact cu solul. Mușchii transmit forța prin oase și articulații.', 'Observă copita de la capătul fiecărui membru.', adw('Equus_caballus')],
    ['elephant', 'Elefant', 'Elefant african de savană', 'walk', 'Membre robuste care susțin masa corpului', 'Membrele robuste susțin corpul mare și alternează sprijinul în mers. Pernele de la nivelul picioarelor contribuie la distribuirea sarcinii.', 'Observă membrele groase de sub corp.', adw('Loxodonta_africana')],
    ['snake', 'Șarpe', 'Șerpi — exemplu de ondulare laterală', 'slither', 'Musculatură axială și solzi ventrali', 'Mușchii trunchiului curbează corpul. Contactul solzilor ventrali și al corpului cu neregularitățile solului permite înaintarea; există și alte moduri de deplasare.', 'Urmărește curbele corpului fără membre.', {title:'Smithsonian National Zoo — How Do Snakes Move Without Legs?',url:'https://www.nationalzoo.si.edu/news/news/how-do-snakes-move-without-legs'}],
    ['lizard', 'Șopârlă', 'Exemplu: iguana verde', 'walk', 'Patru membre cu degete și coadă lungă', 'Membrele cu degete împing pe suport și permit mersul. Coada poate contribui la echilibru; iguana se poate și cățăra sau înota.', 'Caută cele patru membre și coada lungă.', adw('Iguana_iguana')],
    ['rabbit', 'Iepure', 'Iepure de vizuină', 'hop', 'Membre posterioare lungi, mai mari decât cele anterioare', 'Împingerea produsă de membrele posterioare puternice ridică și deplasează corpul în salt. Membrele anterioare participă la aterizare.', 'Compară lungimea membrelor din față și din spate.', adw('Oryctolagus_cuniculus')],
    ['earthworm', 'Râmă', 'Râme — model de anelid terestru', 'crawl', 'Mușchi circulari și longitudinali, plus cheți', 'Contracțiile succesive alungesc și scurtează segmentele corpului. Cheții, peri foarte mici, fixează unele segmente în sol în timp ce altele înaintează.', 'Observă segmentele; cheții sunt reprezentați mărit.', {title:'Science Learning Hub — Observing earthworms',url:'https://www.sciencelearn.org.nz/resources/28-observing-earthworms'}],
    ['ant', 'Furnică', 'Formicidae — lucrătoare', 'walk', 'Șase picioare articulate și exoschelet', 'Cele trei perechi de picioare se sprijină și împing pe sol. Exoscheletul oferă susținere și puncte de prindere pentru mușchi.', 'Numără cele trei perechi de picioare.', adw('Formicidae')],
    ['snail', 'Melc terestru', 'Gasteropod terestru cu cochilie', 'glide', 'Picior muscular și strat de mucus', 'Undele de contracție ale piciorului muscular deplasează corpul pe substrat. Mucusul ajută contactul cu suprafața; cochilia nu produce propulsia.', 'Caută suprafața lată de sub cochilie.', adw('Gastropoda')],
  ]),
  ...catalog('acvatic', [
    ['shark', 'Rechin', 'Exemplu: rechinul alb', 'swim', 'Corp hidrodinamic și coadă cu mișcări laterale', 'Undularea laterală a corpului și a cozii împinge apa. Corpul hidrodinamic reduce rezistența, iar înotătoarele contribuie la stabilitate și control.', 'Coada este verticală: mișcarea ei este laterală.', adw('Carcharodon_carcharias')],
    ['dolphin', 'Delfin', 'Delfin cu bot gros', 'swim', 'Coadă cu lobi orizontali, mișcată vertical', 'Loviturile în sus și în jos ale cozii produc propulsie. Înotătoarele anterioare ajută orientarea; delfinul este mamifer și respiră aer.', 'Compară lobii orizontali cu coada rechinului.', adw('Tursiops_truncatus')],
    ['sea-turtle', 'Țestoasă marină', 'Exemplu: țestoasa verde', 'swim', 'Membre anterioare late, transformate în înotătoare', 'Mișcările membrelor anterioare late produc propulsia prin apă. Membrele posterioare ajută la controlul direcției.', 'Observă cele două înotătoare anterioare lungi.', adw('Chelonia_mydas')],
    ['penguin', 'Pinguin', 'Exemplu: pinguinul imperial', 'swim', 'Aripi rigide adaptate propulsiei sub apă', 'Aripile transformate în înotătoare împing apa. Pinguinul este pasăre, dar aripile sale nu permit zborul activ în aer.', 'Urmărește aripile scurte de lângă corp.', adw('Aptenodytes_forsteri')],
    ['squid', 'Calmar', 'Cefalopod — exemplu de propulsie cu jet', 'jet', 'Mantă musculară și sifon pentru expulzarea apei', 'Contracția mantalei expulzează apa prin sifon. Reacția la jet deplasează corpul în sens opus apei eliminate.', 'Observă sifonul; săgeata indică apa eliminată.', {title:'Smithsonian Ocean — Cephalopods',url:'https://ocean.si.edu/ocean-life/invertebrates/octopuses-squids-and-relatives'}],
    ['jellyfish', 'Meduză', 'Meduze — model de înot prin pulsare', 'pulse', 'Umbrelă contractilă', 'Contracțiile umbrelei deplasează apa și produc înaintare. Curenții transportă și ei meduza; tentaculele nu sunt înotătoare.', 'Observă forma de umbrelă deasupra tentaculelor.', {title:'Smithsonian Ocean — Jellyfish and Comb Jellies',url:'https://ocean.si.edu/ocean-life/invertebrates/jellyfish-and-comb-jellies'}],
    ['octopus', 'Caracatiță', 'Cefalopod — mers pe fundul apei', 'arms', 'Opt brațe flexibile cu ventuze', 'Brațele se fixează pe substrat cu ventuze și trag corpul. Caracatița poate folosi și jetul prin sifon; aici explorăm deplasarea cu brațele.', 'Numără cele opt brațe din desenul schematic.', adw('Cephalopoda')],
    ['seal', 'Focă adevărată', 'Phocidae', 'swim', 'Membre posterioare înotătoare și trunchi flexibil', 'Mișcările laterale ale părții posterioare a corpului și ale înotătoarelor posterioare produc propulsie. Focile adevărate diferă de leii de mare.', 'Observă înotătoarele posterioare apropiate.', adw('Phocidae')],
    ['seahorse', 'Cal de mare', 'Exemplu: Hippocampus erectus', 'swim', 'Înotătoare dorsală cu bătăi rapide', 'Înotătoarea dorsală mică propulsează corpul lent, iar cele pectorale ajută direcția. Coada se poate agăța de vegetație, nu este motorul principal al înotului.', 'Caută înotătoarea mică de pe spate.', adw('Hippocampus_erectus')],
    ['crab', 'Crab', 'Exemplu: crabul albastru', 'walk', 'Picioare articulate sprijinite pe substrat', 'Picioarele articulate împing pe fundul apei și permit mersul. Crabul albastru poate și înota cu ultima pereche modificată; jocul întreabă despre mers.', 'Observă picioarele și ultima pereche lățită.', adw('Callinectes_sapidus')],
  ]),
  ...catalog('aerian', [
    ['eagle', 'Acvilă', 'Acvilă de munte', 'soar', 'Aripi largi cu pene răsfirate la vârf', 'Aripile întinse asigură portanță. Aerul ascendent poate susține pasărea fără bătăi continue ale aripilor; acvila poate și zbura activ.', 'Caută aripile largi și penele de la vârf.', adw('Aquila_chrysaetos')],
    ['hummingbird', 'Colibri', 'Colibri — exemplu de zbor staționar', 'hover', 'Bătăi rapide și rotații ale aripilor', 'Mișcarea aripilor produce susținere în zborul pe loc. Pasărea își poate păstra poziția lângă o floare fără a se sprijini pe ea.', 'Observă aripile în jurul corpului mic.', {title:'Smithsonian National Zoo — Hummingbirds',url:'https://nationalzoo.si.edu/migratory-birds/hummingbirds'}],
    ['swallow', 'Rândunică', 'Hirundo rustica', 'fly', 'Aripi alungite și coadă bifurcată', 'Aripile alungite și coada bifurcată contribuie la un zbor agil. Schimbările direcției ajută pasărea să urmărească insecte în aer.', 'Observă cele două vârfuri ale cozii.', adw('Hirundo_rustica')],
    ['bat', 'Liliac', 'Chiroptera', 'fly', 'Membrană susținută de degete alungite', 'Degetele alungite susțin membrana aripii. Mișcarea membrelor anterioare produce zbor activ; liliacul este mamifer.', 'Urmărește degetele din interiorul aripii.', adw('Chiroptera')],
    ['butterfly', 'Fluture', 'Lepidoptera — adult', 'fly', 'Două perechi de aripi acoperite cu solzi', 'Cele patru aripi bat și produc forțe care susțin și deplasează corpul prin aer. Solzii de pe suprafață sunt caracteristici fluturilor.', 'Numără perechea anterioară și perechea posterioară.', adw('Lepidoptera')],
    ['dragonfly', 'Libelulă', 'Odonata — adult', 'fly', 'Două perechi de aripi cu mișcări coordonate variabile', 'Controlul celor două perechi de aripi permite manevre rapide în aer. Larva libelulei trăiește în apă; atlasul arată adultul.', 'Observă cele patru aripi înguste.', {title:'AMNH — Odonata, Jessica L. Ware',url:'https://www.amnh.org/content/download/327048/5020909/file/odonata-quick-guide-by-jessica-l.-ware.pdf'}],
    ['bee', 'Albină', 'Albină meliferă — adult', 'fly', 'Două perechi de aripi cuplate în zbor', 'Cârlige minuscule cuplează aripa posterioară cu cea anterioară de aceeași parte. Cele două suprafețe lucrează împreună în zbor.', 'Perechea posterioară este mai mică.', adw('Apis_mellifera')],
    ['owl', 'Bufniță', 'Exemplu: striga (Tyto alba)', 'fly', 'Pene cu margini și suprafețe care reduc zgomotul', 'Structura specializată a penelor reduce zgomotul zborului. Aceasta ajută o pasăre precum striga să vâneze folosindu-și și auzul.', 'Observă marginea fină, sugerată pe aripi.', {title:'Audubon — How Do Barn Owls Fly So Silently?',url:'https://www.audubon.org/news/how-do-barn-owls-fly-so-silently'}],
    ['albatross', 'Albatros', 'Albatros călător', 'dynamic', 'Aripi foarte lungi și înguste', 'Aripile lungi permit planarea eficientă. În planarea dinamică, pasărea folosește diferențe ale vitezei vântului deasupra mării.', 'Compară lungimea aripilor cu cea a corpului.', adw('Diomedea_exulans')],
    ['flying-squirrel', 'Veveriță zburătoare', 'Glaucomys volans', 'soar', 'Membrană cutanată întinsă între membre', 'Membrana mărește suprafața corpului și încetinește coborârea. Veverița planează de la un punct mai înalt spre unul mai jos; nu bate aripi pentru zbor activ.', 'Observă membrana dintre membrele din față și din spate.', adw('Glaucomys_volans')],
  ]),
];
export function animalsIn(environment: EnvironmentId) { return animals.filter(a => a.environment === environment); }
