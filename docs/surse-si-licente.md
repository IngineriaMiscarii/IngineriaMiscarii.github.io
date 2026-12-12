# Registru de surse și licențe

Înregistrați fiecare sursă de conținut și fiecare asset folosit. Nu considerați propunerile din specificație drept verificare finală a conținutului.

| ID | Titlu | URL / identificator | Autor / organizație | Licență / permisiune | Consultat la | Asset-uri / secțiuni | Revizuit de |
|---|---|---|---|---|---|---|---|
| `hero-home` | Ilustrația de întâmpinare BIO-MOTION | Asset local `src/assets/brand/hero-home.png` | Generat pentru proiect cu instrumentul OpenAI imagegen | Condițiile de utilizare ale proiectului trebuie confirmate înainte de publicare | 12.12.2026 | Pagina Acasă, hero | — |

Verificați sursele biologice, medicale și zoologice înainte de publicare. Nu redistribuiți manualul scanat sau alte materiale protejate fără permisiune.

## Modulul Oase — implementare 12.12.2026

| ID | Sursă / asset | Utilizare și drepturi |
|---|---|---|
| `bones-openstax` | [OpenStax, Anatomy and Physiology, 6.3 Bone Structure](https://openstax.org/books/anatomy-and-physiology/pages/6-3-bone-structure), consultat 12.12.2026 | Referință pentru periost, compactă, spongioasă, măduvă și secțiunea osului lung. Text didactic sintetizat; nicio figură preluată. Sursa este publicată CC BY 4.0. |
| `bones-original-svg` | `skeletonGeometry.ts`, `regionData.ts`, `BoneStructurePage.tsx`, `structureData.ts` | Desene SVG originale realizate în cod pentru proiect: schelet frontal, cap lateral, trunchi, centură scapulară posterior, membru superior anterior, membru inferior și os lung secționat. Modele simplificate, fără imagini clinice și fără copierea figurilor sursei. |

Revizuirea pedagogică de către profesor nu este consemnată ca efectuată. Scenele sunt modele didactice, nu planșe anatomice la scară.

## Modulul Mușchi — implementare 12.12.2026

| ID | Sursă / asset | Utilizare |
|---|---|---|
| `muscles-openstax-levers` | [OpenStax A&P 2e, 11.1](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems) | Agoniști, antagoniști, tendoane, pârghii; consultat 12.12.2026. Text sintetizat, fără figuri preluate. |
| `muscles-openstax-tissues` | [OpenStax Biology 2e, 33.2](https://openstax.org/books/biology-2e/pages/33-2-animal-primary-tissues) | Tipuri de țesut muscular; consultat 12.12.2026. Text sintetizat. |
| `muscles-appendicular` | [OpenALG, Appendicular Muscle](https://alg.manifoldapp.org/read/anatomy-and-physiology-1-lab-manual-abac-cd547a2b-5552-4dd3-b898-9367076ef1a2/section/331191c7-8d60-4cf5-a613-6aef7eeeb479) | Verificare acțiuni: deltoid, tibial anterior, triceps sural; consultat 12.12.2026. |
| `muscles-knee` | [NCBI Bookshelf, Thigh Muscles](https://www.ncbi.nlm.nih.gov/books/NBK482445/) | Verificare cvadriceps/extensia genunchiului; consultat 12.12.2026. |
| `muscles-original-svg` | `features/muscles/JointScene.tsx`, `MusclePath.tsx`, `jointData.ts` | SVG originale ale proiectului. Inserții și forme reprezentative, unghiuri convenționale, nu planșe clinice. |
| `muscles-hero` | `src/assets/muscles/muscles-hero.png` | Generat pentru proiect cu instrumentul încorporat OpenAI imagegen, 12.12.2026. Folosit decorativ; promptul complet în `modul-muschi.md`. |

Nu s-a efectuat o revizuire cu profesorul sau cu elevii. Nu au fost preluate imagini anatomice din sursele de mai sus.

## Modulul Igienă — surse consultate la 12.12.2026

| ID | Sursă | Folosită pentru |
|---|---|---|
| `hygiene-scoliosis` | [NHS — Scoliosis](https://www.nhs.uk/conditions/scoliosis/) | Cauze și distincția față de postura temporară. |
| `hygiene-kyphosis` | [NHS — Kyphosis](https://www.nhs.uk/conditions/kyphosis/) | Forme posturale/structurale și evaluare individualizată. |
| `hygiene-lordosis` | [MedlinePlus — Lordosis](https://www.medlineplus.gov/ency/article/003278.htm) | Curbura lombară și accentuarea sa. |
| `hygiene-backpack` | [American Academy of Pediatrics — School Backpack Safety](https://www.healthychildren.org/English/safety-prevention/at-play/Pages/Backpack-Safety.aspx) | Distribuția sarcinii, ambele bretele și disconfort. |
| `hygiene-sprain` | [NHS — Sprains and strains](https://www.nhs.uk/conditions/sprains-and-strains/) | Rece învelit și evitarea căldurii/masajului în leziuni recente. |
| `hygiene-dislocation` | [NHS — Dislocated shoulder](https://www.nhs.uk/conditions/dislocated-shoulder/) | Luxația și necesitatea tratamentului medical, fără repoziționare de către elev. Noțiunea este generalizată pedagogic la cazul de gleznă. |
| `hygiene-fracture` | [British Red Cross — Broken bones](https://www.redcross.org.uk/first-aid/learn-first-aid/broken-bone) | Susținere fără manipulare și ajutor urgent în contextul descris. Numărul britanic nu este folosit în site. |
| `hygiene-112` | [Comisia Europeană — 112](https://digital-strategy.ec.europa.eu/ro/policies/112) | Numărul de urgență aplicabil în România. Nu există link de apel real. |
| `hygiene-svg` | `features/hygiene/PostureScene.tsx`, `SpineComparison.tsx`, `InjuryScene.tsx`, `AidIcon.tsx` | SVG originale ale proiectului, fără preluarea figurilor surselor. Modele simplificate. |
| `hygiene-hero` | `src/assets/hygiene/hygiene-hero.png` | Generat pentru proiect cu instrumentul încorporat OpenAI imagegen. Utilizare decorativă; prompt complet în `modul-igiena.md`. |

Textele sunt sintetizate pentru gimnaziu, fără copierea articolelor. Revizuirea clinică/pedagogică cu profesor sau specialist **nu a fost efectuată**; specificația cere această validare înainte de publicare. Implementarea locală și testele software nu reprezintă o validare clinică.
