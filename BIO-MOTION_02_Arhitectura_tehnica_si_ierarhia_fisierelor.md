# BIO-MOTION — Arhitectura tehnică și ierarhia fișierelor
**Versiune:** 1.0 — specificație de dezvoltare, 12 decembrie 2026  
**Echipă:** patru membri, câte un produs individual  
**Document asociat:** `BIO-MOTION_01_Specificatie_functionala_si_vizuala.md`

> Acesta este planul implementării, nu un depozit de cod executabil. Construiți fișierele enumerate pe măsură ce implementați funcționalitățile. Separarea în module permite dezvoltarea paralelă și testarea fiecărui produs, fără a duplica întreaga aplicație.

## 1. Decizia de arhitectură

Recomandăm o **Single Page Application statică (SPA)** cu React, TypeScript, Vite, CSS și SVG. Cele patru produse sunt module independente într-un singur site. Nu au nevoie de server propriu, bază de date sau autentificare. Datele educaționale și geometria sunt stocate în fișiere TypeScript; progresul anonim este stocat local, opțional, în browser.

```mermaid
flowchart TD
    B["Browser elev"] --> A["React + Router"]
    A --> P["Pagini și module"]
    P --> C["Componente și motor de joc"]
    C --> D["Date tipizate și SVG"]
    C --> L["Progres local"]
    P --> F["Feedback și accesibilitate"]
```

**De ce nu patru pagini HTML cu scripturi independente?** Ar fi posibil, dar jocurile de asociere, progresul și layoutul ar fi rescrise de mai multe ori. React oferă o componentă comună pentru feedback, inimi, drag-and-drop, scene și navigare. TypeScript reduce erorile cu ID-uri, configurații și contracte între membri.

**De ce SVG și nu 3D?** Jocurile necesită identificarea formelor, ținte, rotații articulate și control asupra elementelor. SVG oferă vectori, coordonate logice și scalare; un model 3D ar adăuga complexitate, performanță și asset-uri dificil de realizat. Canvas este opțional numai pentru efecte decorative, nu pentru elementele interactive esențiale. Nu folosiți Three.js sau WebGL în MVP. Evitați animații video grele care nu pot fi controlate.

## 2. Tehnologii și dependențe

| Tehnologie / pachet | Statut | Rol concret |
|---|---|---|
| Node.js compatibil cu Vite + npm | Dezvoltare | instalare, scripturi și build; alegeți o versiune LTS care îndeplinește cerințele template-ului Vite |
| Git și GitHub | Dezvoltare | versionare, branches, pull requests, integrarea echipei |
| HTML5 | Obligatoriu | semantică, butoane, forme, regiuni |
| CSS3 | Obligatoriu | responsive, design tokens, tranziții, keyframes, media queries |
| React + React DOM | Obligatoriu | componente, state, hooks, render SVG |
| TypeScript | Obligatoriu | tipuri pentru module, cazuri, target-uri și rezultate |
| Vite | Obligatoriu | server local, HMR, build în dist/ |
| react-router-dom | Obligatoriu | HashRouter, Link, Routes și navigare locală pe găzduire statică |
| SVG | Obligatoriu | ilustrații anatomice, scene și simboluri vectoriale |
| Pointer Events | Obligatoriu | interacțiune unificată mouse/touch/pen; fallback click/tastatură |
| localStorage | Obligatoriu dacă salvați progresul | progres anonim versionat; disponibilitatea se verifică prin try/catch |
| ESLint | Dezvoltare | convenții, reguli React Hooks |
| Vitest | Dezvoltare | testare unitare reducer, geometrie, logică |
| @testing-library/react + user-event + jest-dom + jsdom | Dezvoltare | teste de accesibilitate și interacțiune a componentelor |
| @playwright/test | Dezvoltare | fluxuri complete în browsere, mobil, navigare și regresii |
| Inkscape / Figma / editor vectorial | Producție asset-uri | creare SVG original, export controlat |
| Prettier | Opțional | formatare unitară, dacă echipa decide să-l instaleze |

Nu instalați biblioteci fără un rol concret. Pentru drag-and-drop simplu cu ținte cunoscute, modulul comun Pointer Events este suficient; alternativ se poate evalua dnd-kit, dar nu utilizați simultan două sisteme. Nu depindeți de HTML Drag and Drop nativ ca unic mecanism pe touch. Nicio bibliotecă nu înlocuiește alternativa selectare–destinație prin tastatură.

Surse tehnice oficiale: [React + TypeScript](https://react.dev/learn/typescript), [Vite build](https://vite.dev/guide/build), [Pointer Events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events/Using_Pointer_Events), [touch-action](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action), [reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion). Documentația exactă a bibliotecilor se verifică potrivit versiunilor instalate, păstrate în package-lock.json.

### 2.1. Inițializare (un singur membru, apoi toți clonează)

```powershell
npm create vite@latest bio-motion -- --template react-ts
cd bio-motion
npm install
npm install react-router-dom
npm install -D vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom @playwright/test
npx playwright install
npm run dev
```

Dacă instalarea cere o versiune Node mai nouă, urmați cerințele afișate de Vite și instalați o versiune LTS compatibilă. Nu fixați versiuni speculative. Commit package.json și package-lock.json. Toți ceilalți rulează `npm ci`, nu recreează proiectul. Scripturi propuse în package.json:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test"
  }
}
```

Configurați Vite cu pluginul React și base relativ `./` pentru găzduire în subdirector. Folosiți HashRouter pentru ca o adresă ca `/#/oase/schelet` să nu necesite reguli de rescriere la server. Linkurile și căile de asset-uri trebuie să funcționeze sub /bio-motion/ și la rădăcină. Nu scrieți căi absolute `/assets/...` în codul sursă; importați asset-urile sau calculați URL-uri din `import.meta.env.BASE_URL`.

## 3. Arborele complet propus

Convenții: fișierele React sunt PascalCase.tsx; hook-urile încep cu use; datele și utilitarele sunt camelCase.ts; CSS specific activităților are nume semantic; fișierele publice sunt lowercase-kebab-case. Folderul tests/ este centralizat. Fiecare folder features aparține responsabilului unui produs. Fișierele build generate nu se editează manual.

```text
bio-motion/
├── README.md
├── package.json
├── package-lock.json
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
├── vitest.config.ts
├── playwright.config.ts
├── .gitignore
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   ├── BIO-MOTION_01_Specificatie_functionala_si_vizuala.md
│   ├── BIO-MOTION_02_Arhitectura_tehnica_si_ierarhia_fisierelor.md
│   ├── mini-ghid-elev.md
│   ├── surse-si-licente.md
│   ├── jurnal-connect-reflect-affect.md
│   └── plan-testare.md
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── vite-env.d.ts
│   ├── app/
│   │   ├── App.tsx
│   │   ├── AppRoutes.tsx
│   │   ├── AppShell.tsx
│   │   ├── modules.ts
│   │   └── routes.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── GuidePage.tsx
│   │   ├── SourcesPage.tsx
│   │   ├── ReviewPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ModuleCard.tsx
│   │   ├── ActivityLayout.tsx
│   │   ├── GameHUD.tsx
│   │   ├── Hearts.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── FeedbackPanel.tsx
│   │   ├── ResultPanel.tsx
│   │   ├── AccessibleModal.tsx
│   │   ├── MatchBoard.tsx
│   │   ├── DraggableItem.tsx
│   │   └── DropTarget.tsx
│   ├── core/
│   │   ├── gameTypes.ts
│   │   ├── matchReducer.ts
│   │   ├── useMatchGame.ts
│   │   ├── usePointerDrag.ts
│   │   ├── useReducedMotion.ts
│   │   ├── geometry.ts
│   │   ├── shuffle.ts
│   │   └── assetUrl.ts
│   ├── progress/
│   │   ├── progressTypes.ts
│   │   ├── progressStorage.ts
│   │   └── ProgressProvider.tsx
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   ├── layout.css
│   │   └── motion.css
│   ├── assets/
│   │   ├── brand/
│   │   │   ├── logo.svg
│   │   │   └── hero.svg
│   │   ├── bones/
│   │   │   ├── bone-types.svg
│   │   │   └── long-bone-section.svg
│   │   ├── muscles/
│   │   │   └── muscle-types.svg
│   │   ├── hygiene/
│   │   │   ├── backpack.svg
│   │   │   ├── first-aid-icons.svg
│   │   │   └── injury-symbols.svg
│   │   └── adaptations/
│   │       ├── environment-overview.svg
│   │       ├── terrestrial-bg.svg
│   │       ├── aquatic-bg.svg
│   │       ├── aerial-bg.svg
│   │       ├── terrestrial-animals.svg
│   │       ├── aquatic-animals.svg
│   │       └── aerial-animals.svg
│   └── features/
│       ├── bones/
│       │   ├── BonesPage.tsx
│       │   ├── SkeletonGame.tsx
│       │   ├── LabelGame.tsx
│       │   ├── BoneStructurePage.tsx
│       │   ├── SkeletonScene.tsx
│       │   ├── RegionScene.tsx
│       │   ├── BonePart.tsx
│       │   ├── boneData.ts
│       │   ├── skeletonGeometry.ts
│       │   ├── regionData.ts
│       │   ├── structureData.ts
│       │   └── bones.css
│       ├── muscles/
│       │   ├── MusclesPage.tsx
│       │   ├── SimulatorPage.tsx
│       │   ├── CoordinationPage.tsx
│       │   ├── JointScene.tsx
│       │   ├── MusclePath.tsx
│       │   ├── JointControls.tsx
│       │   ├── ExplanationPanel.tsx
│       │   ├── PredictionCard.tsx
│       │   ├── useJointMotion.ts
│       │   ├── jointData.ts
│       │   ├── jointKinematics.ts
│       │   ├── muscleTypesData.ts
│       │   └── muscles.css
│       ├── hygiene/
│       │   ├── HygienePage.tsx
│       │   ├── BackpackPage.tsx
│       │   ├── SpinePage.tsx
│       │   ├── TraumaPage.tsx
│       │   ├── FirstAidPage.tsx
│       │   ├── PostureScene.tsx
│       │   ├── SpineComparison.tsx
│       │   ├── InjuryScene.tsx
│       │   ├── FirstAidKit.tsx
│       │   ├── hygieneData.ts
│       │   ├── injuryData.ts
│       │   ├── firstAidRules.ts
│       │   └── hygiene.css
│       └── adaptations/
│           ├── AdaptationsPage.tsx
│           ├── EnvironmentPage.tsx
│           ├── EnvironmentSelector.tsx
│           ├── EnvironmentTransition.tsx
│           ├── AnimalGallery.tsx
│           ├── AnimalCard.tsx
│           ├── AdaptationGame.tsx
│           ├── environmentData.ts
│           ├── animalData.ts
│           ├── adaptationRules.ts
│           └── adaptations.css
└── tests/
    ├── setup.ts
    ├── unit/
    │   ├── matchReducer.test.ts
    │   ├── progressStorage.test.ts
    │   ├── geometry.test.ts
    │   ├── jointKinematics.test.ts
    │   ├── firstAidRules.test.ts
    │   └── adaptationRules.test.ts
    ├── integration/
    │   ├── SkeletonGame.test.tsx
    │   ├── LabelGame.test.tsx
    │   ├── SimulatorPage.test.tsx
    │   ├── BackpackPage.test.tsx
    │   ├── FirstAidPage.test.tsx
    │   └── AdaptationGame.test.tsx
    └── e2e/
        ├── navigation.spec.ts
        ├── bones.spec.ts
        ├── muscles.spec.ts
        ├── hygiene.spec.ts
        ├── adaptations.spec.ts
        └── accessibility.spec.ts
```

Foldere generate, ignorate în Git: `node_modules/`, `dist/`, `coverage/`, `playwright-report/`, `test-results/`. Nu sunt surse. Nu le trimiteți membrilor sub formă de arhivă. 

## 4. Rolul fișierelor — nivel rădăcină și documentație

| Fișier | Responsabilitate și conținut |
|---|---|
| README.md | Scop, echipă, instrucțiuni instalare/rulare/build, link la cele două specificații, convenții, actualizare |
| package.json | dependențe, scripturi și metadate aplicație |
| package-lock.json | versiuni exacte ale dependențelor, generat de npm; commit obligatoriu, nu se editează manual |
| index.html | entry HTML, lang=ro, meta viewport, title, root, favicon și main.tsx |
| vite.config.ts | plugin React, base relativ, configurație build; fără secrete |
| tsconfig.json | proiectul TS principal și referințe la configurațiile de app/node |
| tsconfig.app.json | verificarea codului React, JSX, strict mode, DOM |
| tsconfig.node.json | configurație TS pentru fișierele Vite/Vitest/Node |
| eslint.config.js | regulile de lint și React Hooks ale template-ului, actualizate după necesitate |
| vitest.config.ts | include tests/unit și integration, jsdom unde este necesar, setup.ts; exclude e2e |
| playwright.config.ts | browsere desktop și viewport mobil, webServer local sau preview, capture la eșec |
| .gitignore | foldere generate, rapoarte, fișiere de editor și configurări locale |
| .github/workflows/ci.yml | la push/PR: npm ci, lint, test, build; e2e dacă mediul de CI permite |
| docs/BIO-MOTION_01_Specificatie_functionala_si_vizuala.md | cerințe produse, UX, conținut, reguli, criterii pedagogice |
| docs/BIO-MOTION_02_Arhitectura_tehnica_si_ierarhia_fisierelor.md | acest plan; contracte, fișiere, testare, workflow |
| docs/mini-ghid-elev.md | sursa editorială a ghidului afișat pe site și imprimabil ulterior |
| docs/surse-si-licente.md | registru: titlu, URL, autor, tip licență, data consultării, asset ID, adaptări, verificare |
| docs/jurnal-connect-reflect-affect.md | date reale, roluri fără nume de elevi, decizii, versiuni, feedback și revizuiri |
| docs/plan-testare.md | matrice cazuri de test, dispozitive, versiuni, rezultate reale și limite |
| public/favicon.svg | icon al site-ului; public deoarece trebuie referit în HTML |

## 5. Nucleul aplicației — src/app, pages și styles

| Fișier | Rol, intrări și rezultate |
|---|---|
| src/main.tsx | montează root React; importă stilurile globale; pornește App; un singur root |
| src/vite-env.d.ts | tipurile Vite pentru importuri SVG și import.meta.env, generat/bazat pe template |
| src/app/App.tsx | montează HashRouter și ProgressProvider, apoi AppRoutes; fără logică de joc |
| src/app/AppRoutes.tsx | declară rutele și lazy-load pentru module; fallback de încărcare; rută * |
| src/app/AppShell.tsx | header, main cu Outlet, footer, skip link; gestionarea focusului după navigare |
| src/app/modules.ts | metadate patru module: ID, titlu, descriere, culoare, icon/asset, durată, rută |
| src/app/routes.ts | constante rute și helper pentru mediu; orice link intern folosește aceste constante |
| src/pages/HomePage.tsx | hero și 4 ModuleCard; citește progresul din provider |
| src/pages/GuidePage.tsx | instrucțiuni copil, durate, accesibilitate, funcționare fără cont; conținut din mini-ghid |
| src/pages/SourcesPage.tsx | credite, surse și licențe, avertisment educațional, echipă, datele de versiune |
| src/pages/ReviewPage.tsx | extensie comună recomandată, recapitulare între module; nu al cincilea produs |
| src/pages/NotFoundPage.tsx | adresă invalidă, mesaj și link spre Acasă |
| src/styles/tokens.css | CSS custom properties: culori, spațieri, fonturi, radius, contrast, breakpoint convenții |
| src/styles/global.css | box-sizing, fonturi, reset minim, focus, HTML semantic, aria/sr-only |
| src/styles/layout.css | shell, grid fluid, carduri, layout activități și breakpoint-uri |
| src/styles/motion.css | keyframes comune, reduced motion; fără flash și efecte repetitive obligatorii |

**Rute:** AppRoutes conține layout comun și rutele din documentul 01. Pentru EnvironmentPage și AdaptationGame, parametrul `mediu` acceptă exclusiv `terestru | acvatic | aerian`; altă valoare → NotFoundPage sau redirect la selector. Fiecare rută se încarcă direct după refresh.

## 6. Componente partajate — src/components

| Fișier | Responsabilitate |
|---|---|
| Header.tsx | logo, meniu, starea meniului mobil, linkuri active; acces tastatură |
| Footer.tsx | ghid/surse/echipă, versiune și resetare progres confirmată |
| ModuleCard.tsx | icon/ilustrație, titlu, descriere, durată, progres, Link către rută |
| ActivityLayout.tsx | titlu, instrucțiuni, breadcrumb, zone de lucru, acțiuni de ieșire; layout desktop/mobil |
| GameHUD.tsx | compune Hearts și ProgressBar; ascunde viețile la activitățile fără penalizare |
| Hearts.tsx | afișează 0–3 inimi cu text „Vieți rămase”; fără logică de decrement |
| ProgressBar.tsx | accepted completed/total, etichetă accesibilă; clamp la 0–100% |
| FeedbackPanel.tsx | verdict, explicație și indiciu; aria-live politicos; nu se bazează doar pe culoare |
| ResultPanel.tsx | success/failure, sumar, replay, next, home; butoane semantic corecte |
| AccessibleModal.tsx | dialog accesibil, focus inițial/returnat, Esc, confirmare resetare; fără overlay inaccesibil |
| MatchBoard.tsx | coordonează tava de itemi + ținte; selectare și drag, propagă callback în motorul de joc; permite slot pentru scena SVG |
| DraggableItem.tsx | element selectabil prin buton, stare selectată/completată, atribute accesibile, inițializează drag |
| DropTarget.tsx | țintă accesibilă, hitbox, status; click/Enter finalizează asocierea; SVG poate folosi un overlay de butoane ancorate |

Componentelor comune li se transmit date prin props. Nu importă direct datele unui produs. Regulile specifice cazurilor medicale nu se implementează în MatchBoard.

## 7. Motorul comun: game, input, geometrie

| Fișier | Funcție |
|---|---|
| core/gameTypes.ts | tipuri Item, Target, Match, Feedback, MatchMode, GameState, GameAction, verdict |
| core/matchReducer.ts | reducer pur: inițializare, select, confirm, restart, hint, cancel; invarianta vieților și rezultatelor |
| core/useMatchGame.ts | hook care creează state din reducer, amestecă ordine la start, expune API și trimite un singur rezultat către progress |
| core/usePointerDrag.ts | sesiune pointer ID, capture, deplasare, identificare țintă și cancel; apelează aceeași confirm() ca alternativa select/click |
| core/useReducedMotion.ts | citește media query și actualizează la schimbare; preferința poate fi suprascrisă doar spre reducerea mișcării |
| core/geometry.ts | puncte, rotații, distanțe, conversie coordonate SVG, verificare hitbox; funcții pure unde este posibil |
| core/shuffle.ts | Fisher–Yates pe copie, parametru RNG opțional pentru teste deterministe; nu muta arrayurile sursă |
| core/assetUrl.ts | helper pentru fișiere în public cu BASE_URL; pentru src/assets se folosesc importurile Vite |

### 7.1. Contracte de date comune

Păstrați ID-uri ASCII stabile. Textul elevului poate avea diacritice; ID-ul nu se schimbă la corectarea textului. Tipuri exemplificative (implementați adaptat în gameTypes.ts):

```ts
export type ModuleId = 'bones' | 'muscles' | 'hygiene' | 'adaptations';
export type GameStatus = 'playing' | 'won' | 'lost';
export type MatchMode = 'challenge' | 'practice';
export type Item = { id: string; label: string; visualId?: string };
export type Target = { id: string; label: string; accepts: readonly string[] };
export type Feedback = {
  kind: 'correct' | 'incorrect' | 'hint' | 'neutral';
  message: string;
};
export type GameState = {
  status: GameStatus;
  mode: MatchMode;
  lives: number | null;
  completed: Record<string, string>; // targetId -> itemId
  selectedId: string | null;
  mistakes: number;
  feedback: Feedback | null;
};
```

În modul challenge, lives=3 la inițializare; în practice, lives=null. Pentru jocurile unde item-ul este consumabil, validatează fiecare target și fiecare item o singură dată. Pentru mișcările repetabile în P4, folosește un ID de întrebare distinct și o listă de opțiuni reutilizabile, ori motorul separat din adaptationRules. Cazurile P3 au evaluator propriu: nu reutilizează penalizarea pe vieți.

### 7.2. Reducer determinist (specificație)

| Intrare | Condiție | Efect |
|---|---|---|
| SELECT | playing, item disponibil | selectare; fără penalizare |
| CONFIRM | playing, target valid și liber, item disponibil, corect | completare, feedback; won dacă toate țintele sunt completate |
| CONFIRM | playing, target valid și liber, item disponibil, greșit | mistakes+1, lives=max(0,lives-1) dacă challenge; lost dacă 0 |
| CONFIRM | ID invalid, țintă ocupată, item deja consumat, status terminal | fără penalizare și fără mutare |
| CANCEL | orice stare relevantă | curăță selecția/drag; fără penalizare |
| HINT | playing | feedback cu indiciu, fără modificare a vieților |
| RESTART | orice stare | configurația inițială, 3 vieți în challenge, feedback și completări resetate |

Ordinea amestecată este furnizată la start/restart din useMatchGame, nu generată în reducer. Reducerul nu scrie în storage, nu produce sunete și nu apelează DOM. O acțiune CONFIRM are un singur verdict; un pointerup nu trebuie urmat de un click care confirmă încă o dată. Nu încurajați costul greșelilor în modul de exersare.

### 7.3. Drag-and-drop responsiv, mouse și touch

- La pointerdown păstrează pointerId și poziția de start. Nu capturează toate gesturile din pagină; doar itemul activ. Folosește prag de mișcare ca selecția simplă să rămână distinctă de drag. La pointermove actualizează offsetul vizual cu transform, fără commit la fiecare pixel.
- La pointerup folosește coordonata actuală și hit testing pe ținte; poate utiliza `document.elementFromPoint` cu ghost pointer-events:none sau hitbox-uri logice. Confirmă o singură dată. Dacă nu există target, anulează. La pointercancel, lostpointercapture sau schimbarea rutei, curăță tot și nu scădea vieți.
- Transformarea unui punct din coordonate ecran în SVG: DOMPoint(clientX,clientY) × inversa `svg.getScreenCTM()`; dacă matricea este null/nejutabilă se anulează. NU utilizați coordonate bazate pe capturi de ecran sau valori fixe de pixeli.
- Stabiliți hitboxuri generoase, separate pentru ținte apropiate; o țintă deja ocupată nu este o eroare.
- `touch-action: none` numai pe elementul dragabil când este necesar, nu pe body. Scroll, pinch-zoom și alternativele rămân disponibile. Pe mobil, permiteți alegerea itemului și apoi atingerea țintei.
- Tastatură: Tab către item (buton), Enter/Space selectează, Tab către target, Enter/Space confirmă; Escape anulează. Focus vizibil, feedback live. Instrucțiunile menționează ambele metode, pentru ca drag-ul să nu fie obligatoriu.
- Nu aplicați drag-and-drop nativ și Pointer Events simultan asupra aceluiași item. Nu impuneți gesturi precise pentru atingere.

## 8. Progres local și confidențialitate

| Fișier | Rol |
|---|---|
| progress/progressTypes.ts | Tipuri ProgressRecord, ActivityResult; schema versionată și ID-uri stabile |
| progress/progressStorage.ts | load, save, reset și validare tolerantă; JSON parse cu try/catch; fallback memorie; șterge numai cheia aplicației |
| progress/ProgressProvider.tsx | Context și hook de consum; markCompleted, getProgress, resetProgress; persistă un rezultat numai după finalizare |

Propunere de structură:

```ts
type ActivityResult = { completed: boolean; bestScore?: number };
type ProgressRecord = {
  version: 1;
  activities: Record<string, ActivityResult>;
};
const STORAGE_KEY = 'biomotion.progress.v1';
```

IDs activități: bones.skeleton, bones.labels, bones.structure, muscles.simulator, muscles.coordination, hygiene.backpack, hygiene.spine, hygiene.trauma, hygiene.firstAid, adaptations.terestru, adaptations.acvatic, adaptations.aerian. Fiecare modul declară în modules.ts lista de activități care contează pentru progres; extensiile nepublicate nu sunt obligatorii. P2 și P1 etichete marchează completarea după toate subactivitățile, sau stochează sub-ID-uri și derivează agregatul (alegeți această a doua opțiune dacă elevul revine între runde). Un rezultat de reluare nu șterge realizările precedente. Nu salvați informații personale, profil medical, date de conectare, timpi detaliați sau un leaderboard. Dacă localStorage este blocat/corupt, site-ul continuă cu progres în memorie și text informativ. Resetarea confirmată șterge doar cheia proprie.

## 9. Produsul P1 — features/bones (S1)

| Fișier | Rol |
|---|---|
| BonesPage.tsx | introducere despre schelet și carduri către cele două jocuri + structura osului |
| SkeletonGame.tsx | configurația jocului de reconstrucție, inițializează hook challenge, compune HUD/MatchBoard/SkeletonScene/result; gestionează restart |
| LabelGame.tsx | selector și runde pe regiuni; etichete amestecate; viață locală, progres pe regiuni; RegionScene |
| BoneStructurePage.tsx | mini-atlas interactiv (L2, extensie recomandată) și comparații; hotspoturi accesibile |
| SkeletonScene.tsx | SVG frontal comun cu contur, poziții oase și hotspoturi; citește geometrie, arată completările |
| RegionScene.tsx | SVG frontal/lateral/posterior după regiune, callout-uri și ținte de etichetare |
| BonePart.tsx | randează o piesă vectorială din datele geometrice; variantă tavă și poziție finală; fără logică verdict |
| boneData.ts | ID, nume, funcție, tip, targetId, feedback/indiciu, referință; minim 14 grupuri propuse |
| skeletonGeometry.ts | viewBox, contur corp, paths oase, pivots/transform per poziție, hitboxuri, zone; pur, fără conținut medical |
| regionData.ts | regiuni și subrunde, viewBox, paths/referințe, etichete text, coordonate callout, acceptări |
| structureData.ts | structuri os lung, tipuri de oase, explicații și întrebări scurte |
| bones.css | două zone responsive, tavă piese, highlight, siluetă, hitboxuri și feedback specifice |

### 9.1. Date și asset-uri P1

```ts
type BoneDefinition = {
  id: string;
  label: string;
  targetId: string;
  kind: 'long' | 'short' | 'flat' | 'irregular' | 'group';
  role: string;
  hint: string;
  sourceId: string;
};
type BoneGeometry = {
  boneId: string;
  paths: readonly string[];
  placedTransform: string;
  hitbox: { x: number; y: number; width: number; height: number };
};
```

Desenați toate piesele în același sistem de coordonate, de exemplu SVG viewBox="0 0 360 720". Alegeți o singură convenție anatomică, etichetați stânga/dreapta. Nu calculați locația după lățimea ferestrei, ci după coordonate logice. Verificați claritatea anatomiei înainte de a scrie mecanica. Pentru tavă, BonePart poate folosi un viewBox local al piesei. Dacă oasele sunt reprezentate în perechi, targetId unic pentru grup. Corelarea între boneData și skeletonGeometry trebuie testată (exact o geometrie per ID, fără dubluri, targeturi valide).

## 10. Produsul P2 — features/muscles (S2)

| Fișier | Rol |
|---|---|
| MusclesPage.tsx | introducere, tipuri de mușchi, proprietăți, link simulator și coordonare |
| SimulatorPage.tsx | selector articulație, hook useJointMotion, JointScene, JointControls, ExplanationPanel și PredictionCard; marchează progresul |
| CoordinationPage.tsx | secvență controlată nerv → mușchi → os → mișcare → feedback senzorial (extensie L6) |
| JointScene.tsx | randează segmente osoase, pivot, mușchi, tendon, săgeți în SVG; folosește configurația și starea |
| MusclePath.tsx | construiește forma schematică a mușchiului din puncte origine/inserție actualizate; stil activ/inactiv/neutral și etichetă |
| JointControls.tsx | selectare articulație, range input, acțiune, play/pause/reset și etichete unghi |
| ExplanationPanel.tsx | explicație biologică dependentă de mișcarea activă aleasă; avertisment despre simplificare |
| PredictionCard.tsx | întrebare, opțiuni și feedback până la răspuns explicat, contribuie la progres |
| useJointMotion.ts | stare unghi/acțiune/animare; clamp; start/stop cu requestAnimationFrame și cleanup; respectă reduced motion |
| jointData.ts | configurațiile cot/genunchi/gleznă/umăr: oase, origine/inserție, pivot, interval convențional, mișcări și texte |
| jointKinematics.ts | funcții pure de rotație, transformare segment, calcul puncte tendon/contur; nu conține afirmații fiziologice numerice |
| muscleTypesData.ts | tipuri de țesut muscular, proprietăți, întrebări, secvență de coordonare |
| muscles.css | scena, panou, legende, control range, culori și stări; fără animații intermitente |

### 10.1. Model geometric al simulatorului

```ts
type Point = { x: number; y: number };
type JointId = 'elbow' | 'knee' | 'ankle' | 'shoulder';
type JointConfig = {
  id: JointId;
  title: string;
  pivot: Point;
  minAngle: number;
  maxAngle: number;
  initialAngle: number;
  proximalPath: string;
  distalPath: string;
  muscles: readonly {
    id: string;
    label: string;
    origin: Point;
    insertionRest: Point;
    color: string;
  }[];
  sourceId: string;
};
```

Punctul P situat pe segmentul distal se rotește în jurul pivotului O. Pentru θ în radiani:
```text
x' = Ox + (Px-Ox)*cos(theta) - (Py-Oy)*sin(theta)
y' = Oy + (Px-Ox)*sin(theta) + (Py-Oy)*cos(theta)
```
Coordonatele SVG au y orientat în jos, deci semnul rotației trebuie verificat vizual pentru fiecare articulație. Unitatea unghiului din UI este gradul; convertiți o singură dată. Punctele inserției se rotesc exact la fel cu segmentul. Mușchiul se desenează între origine și inserție cu un contur reprezentativ, iar tendoanele rămân atașate. Nu folosiți un simplu scale global al întregului braț. În stare statică explicați geometria/poziția; contracția activă se bazează pe acțiunea simulată, nu pe unghi. Fără date despre forță/EMG nevalidate.

**Testabilitate:** aceeași config și același unghi trebuie să dea aceeași scenă; pivotul fix; reset la initialAngle; selecția articulației oprește animația anterioară; componentele unmount curăță RAF.

## 11. Produsul P3 — features/hygiene (S3)

| Fișier | Rol |
|---|---|
| HygienePage.tsx | selector patru misiuni, explicații generale și avertisment educațional |
| BackpackPage.tsx | stare no-bag/left/right/both, nivel încărcare opțional, drag/select și explicații; reset |
| SpinePage.tsx | compară curburile, apoi asociază obiceiuri cu alegeri sănătoase; feedback fără diagnostic |
| TraumaPage.tsx | caz aleatoriu fără repetare până la epuizarea setului; ilustrație și noțiune, întrebare de conduită |
| FirstAidPage.tsx | caz din același dataset, acțiuni de siguranță, selecție obiecte, confirmare, feedback și reîncercare |
| PostureScene.tsx | SVG din spate (opțional lateral), rucsac, transformare de postură și săgeți; nu afirmă schimbări structurale |
| SpineComparison.tsx | 4 scene schematice comparate în plan corect (spate și lateral), etichete și targeturi |
| InjuryScene.tsx | detaliu schematic non-grafic al membrului, simboluri vizuale și descriere text; nu diagnostichează |
| FirstAidKit.tsx | cele 6 obiecte semantice, selectare prin butoane/check-uri, alternativă drag, finalizează doar explicit; fără apel real |
| hygieneData.ts | obiceiuri, definiții, explicații pentru backpack și spine, surse, exemple |
| injuryData.ts | ID caz, context fictiv, acțiuni obligatorii, obiecte, acceptări condiționate, feedback, sursă |
| firstAidRules.ts | evaluator pur al selecției; clasifică omisiuni, alegeri sigure, condiționate și periculoase; fără diagnoză |
| hygiene.css | layout scenarii, grid obiecte, spațiere, stări și tranziții de postură |

### 11.1. Contract de evaluare medicală

```ts
type AidItemId = 'wrapped-cold' | 'elastic-bandage' | 'support'
  | 'warming-ointment' | 'phone' | 'over-tight-bandage';
type AidRule = {
  itemId: AidItemId;
  classification: 'required' | 'conditional' | 'not-recommended';
  explanation: string;
  condition?: string; // afișată elevului
};
type InjuryCase = {
  id: string;
  title: string;
  context: string; // scenariul oferă diagnosticul fictiv/suspiciunea
  mustTellAdult: true;
  urgency: 'adult-and-assessment' | 'urgent';
  rules: readonly AidRule[];
  sourceIds: readonly string[];
};
```

Datele descriu scenarii pedagogice, nu ghiduri automate de diagnostic. Telefonul este simbol; nu există link tel:112 sau apel real. Nicio interacțiune nu cere elevului să execute manevre pe un coleg. Încadrați atela drept suport numai dacă scenariul indică adult instruit; nu dați instrucțiuni de reducere/îndreptare. Nu impuneți un număr arbitrar de obiecte. Pentru fiecare opțiune obligatorie absentă și nepotrivită prezentă explicați; condiționatele se acceptă în contextul explicit. Verificați clinic toate cazurile cu sursele documentului 01 și profesorul.

### 11.2. Siguranța simulării de postură

Stările sunt postură temporară: left/right = compensare schematică, both = sarcină distribuită mai echilibrat, none = poziție neutră. Rucsacul nu determină apariția scoliozei în model. Scenele scolioză/hipercifoză/hiperlordoză sunt strict separate, descriptive. Nu reutilizați transformarea rucsacului ca imagine a unei boli. Nu prescrieți automat sport pentru curbură. Aceste reguli sunt criterii de acceptare, nu elemente opționale de design.

## 12. Produsul P4 — features/adaptations (S4)

| Fișier | Rol |
|---|---|
| AdaptationsPage.tsx | scena selectorului cu 3 medii; gestionează tranziția aleasă și navigarea |
| EnvironmentPage.tsx | validează URL, afișează introducerea, fundal și AnimalGallery; buton joc |
| EnvironmentSelector.tsx | trei butoane în ordinea vizuală cer–teren–apă; acces tastatură și touch |
| EnvironmentTransition.tsx | stări idle/transitioning/done; deplasare up/down/zoom, skip/reduce, cleanup la unmount; apoi navigate |
| AnimalGallery.tsx | grid 10 animale din environment, gestionează detaliul selectat și navigarea spre joc |
| AnimalCard.tsx | imagine/simbol, nume și descriere adaptare; semantic button când deschide detaliul |
| AdaptationGame.tsx | două runde × 5 animale, câte două asocieri, feedback, starea și rezultatul; nu consumă opțiunile reutilizabile |
| environmentData.ts | ID, nume, descriere, direcție tranziție, culori, fundal/sprite, surse |
| animalData.ts | 30 intrări: specii/categorii clar definite, tip mișcare, adaptări, explicații și asset symbol id; conform document 01 |
| adaptationRules.ts | evaluator pur pentru răspunsuri multiple acceptate, scor inițial/final, generare distractori și runde |
| adaptations.css | scenă stratificată, animații specifice, fundaluri și grid responsive |

### 12.1. Contract catalog animale

```ts
type EnvironmentId = 'terestru' | 'acvatic' | 'aerian';
type Animal = {
  id: string;
  name: string;
  environment: EnvironmentId;
  symbolId: string;
  description: string;
  locomotionLabel: string;
  correctLocomotionIds: readonly string[];
  correctAdaptationIds: readonly string[];
  explanation: string;
  sourceId: string;
};
```

De exemplu, pentru veverița zburătoare: planare, nu zbor activ; pentru delfin: mișcarea verticală a cozii; pentru rechin: ondularea corpului/cozii. Nu impuneți un răspuns unic dacă animalul poate realiza și alte mișcări: întrebarea trebuie să precizeze exemplul din atlas sau să accepte alternative demonstrate. Fiecare QR/URL de mediu poate fi deschis direct. Asigurați exact 10 animale unice per mediu și potrivirea symbolId din asset-uri. Distractorii trebuie să fie efectiv nepotriviți propoziției, nu doar diferiți de eticheta principală.

### 12.2. Tranziția mediului

Selectorul are straturi decorative (cer, teren, apă), poziționate cu CSS. La alegere, blochează doar declanșarea duplicată, nu navigarea generală. Animation end sau timeout de siguranță (cu cleanup) finalizează o singură navigare. Buton Skip navighează imediat; dacă reduced motion este preferat, navighează imediat sau prin fade discret. Dacă elevul părăsește pagina, nu naviga ulterior automat. Nu simulați scroll accelerat al ferestrei. CSS transform și opacity pe straturi, fără dependență de video.

## 13. Asset-uri — rolul fiecărui fișier

Toate SVG-urile se exportă curate, fără scripturi sau resurse remote, cu viewBox și licență clară. Scenele cu anatomie interactivă sunt SVG inline construit din date TypeScript, nu imagini raster peste care se ghicesc zone. Sprite-urile sunt fișiere vectoriale grupate în simboluri cu ID-uri stabile. Importați URL-uri Vite și folosiți svg/use cu un fragment ID same-origin. Verificați randarea în browserele țintă; dacă sprite extern nu funcționează, importați și randați simbolurile inline din sursa locală verificată, fără HTML provenit de la utilizatori. Nu sunt acceptate imagini fără drept de utilizare.

| Fișier | Rol |
|---|---|
| assets/brand/logo.svg | logo original BIO-MOTION |
| assets/brand/hero.svg | compoziție originală pentru pagina principală |
| assets/bones/bone-types.svg | ilustrarea tipurilor de oase |
| assets/bones/long-bone-section.svg | secțiune de os pentru atlas; hotspoturile în componentă |
| assets/muscles/muscle-types.svg | comparația a trei tipuri de țesut muscular |
| assets/hygiene/backpack.svg | rucsac vectorial reutilizabil în PostureScene |
| assets/hygiene/first-aid-icons.svg | sprite pentru șase obiecte cu ID-uri corespunzătoare AidItemId |
| assets/hygiene/injury-symbols.svg | sprite schematic entorsă/luxație/fractură |
| assets/adaptations/environment-overview.svg | peisaj stratificat pentru selector |
| assets/adaptations/terrestrial-bg.svg | fundal terestru |
| assets/adaptations/aquatic-bg.svg | fundal subacvatic |
| assets/adaptations/aerial-bg.svg | fundal aerian |
| assets/adaptations/terrestrial-animals.svg | 10 symbol-uri: cheetah, kangaroo, horse, elephant, snake, lizard, rabbit, earthworm, ant, snail |
| assets/adaptations/aquatic-animals.svg | 10 symbol-uri: shark, dolphin, sea-turtle, penguin, squid, jellyfish, octopus, seal, seahorse, crab |
| assets/adaptations/aerial-animals.svg | 10 symbol-uri: eagle, hummingbird, swallow, bat, butterfly, dragonfly, bee, owl, albatross, flying-squirrel |

**Pipeline:** schiță → verificare biologică → desen vectorial → nume/ID → optimizare fără ștergerea ID-urilor → import → test pe viewporturi → înregistrare sursă/licență. Pentru elemente decorative folosiți aria-hidden; pentru informații didactice, titlu/descriere echivalentă în DOM. Nu utilizați manualul scanat ca atlas public.

## 14. Testare și criterii tehnice

### 14.1. Testele unitare și de integrare

| Fișier | Ce verifică |
|---|---|
| tests/setup.ts | import jest-dom, cleanup după teste și mock-uri motivate de jsdom |
| unit/matchReducer.test.ts | 3 vieți, corect/greșit, zero, anulare, id invalid, duplicate, restart, won |
| unit/progressStorage.test.ts | salvare/încărcare, cheie invalidă, JSON corupt, storage indisponibil, reset fără ștergerea altor chei |
| unit/geometry.test.ts | rotație pivot, transformări, hitboxuri, cazuri limită; geometria oaselor și unicitate ID |
| unit/jointKinematics.test.ts | la 0 și 90 grade, lungimea segmentului conservată, pivot fix, inserții corecte |
| unit/firstAidRules.test.ts | fiecare caz, set valid, periculos, condiționat, omisiune, fără penalizare medicală |
| unit/adaptationRules.test.ts | exact 30 animale, toate mediile 10; alternative acceptate, scor, tipuri repetabile |
| integration/SkeletonGame.test.tsx | selectare, potrivire, vieți, succes/fail, restart; testare prin roluri accesibile |
| integration/LabelGame.test.tsx | runde pe regiuni, progres și reset local |
| integration/SimulatorPage.test.tsx | slider, text/diagramă, selector, pauză, reset |
| integration/BackpackPage.test.tsx | cele patru stări, feedback, postură temporară, revenire |
| integration/FirstAidPage.test.tsx | selectare trusă, corectarea feedbackului, niciun apel real |
| integration/AdaptationGame.test.tsx | două runde, mișcare/adaptare, feedback, reluare |

### 14.2. Testele end-to-end

| Fișier | Scenariu |
|---|---|
| e2e/navigation.spec.ts | pagina principală, toate rutele, refresh, subdirector, URL invalid, revenire și ghid |
| e2e/bones.spec.ts | drag cu mouse, selectare pe touch, greșeli, zero, joc câștigat, etichete |
| e2e/muscles.spec.ts | toate articulațiile, slider, play/pause, reset, fără overflow |
| e2e/hygiene.spec.ts | rucsac, coloane, trei cazuri, obiecte periculoase și concluzii |
| e2e/adaptations.spec.ts | cele trei direcții, skip, 10 animale fiecare, două runde, rute directe |
| e2e/accessibility.spec.ts | tastatură, focus, reduced motion, zoom/viewport, feedback aria-live și navigare fără drag |

Teste vizuale manuale: desktop 1366×768 și 1920×1080; tabletă 768×1024; telefon 360×800 și orientare landscape. Verificați Chrome/Edge, Firefox și Safari/iOS dacă sunt disponibile; Playwright WebKit nu înlocuiește complet testul pe iPhone real. Testați zoom 200%, text cu diacritice, acces tastatură, contrast, translația hitboxurilor după resize, scroll mobil, mod reduced motion, încărcare lentă și progres după refresh. Simulați 3 greșeli, drag anulat, pointercancel, click dublu, țintă ocupată, reload; toate trebuie să rămână coerente.

**Definition of Done pentru o piesă:** rutele funcționează, datele și asset-urile sunt corecte și documentate, instrucțiuni clare, feedback explicat, mouse/touch/tastatură, responsive, teste relevante trec, nu apare eroare în consolă, colegul poate folosi independent produsul, există revizuire reală după feedback.

## 15. Lucrul în echipă fără conflicte

Se recomandă o singură persoană pentru inițializare și shell (de exemplu S1, prin acord), apoi fiecare își asumă folderul. Toți aprobă contractele comune înainte de implementare. Separarea responsabilității individuale se păstrează chiar dacă infrastructura comună este dezvoltată colaborativ.

| Membru | Folder propriu | Asset-uri | Teste proprii |
|---|---|---|---|
| S1 | features/bones | assets/bones | SkeletonGame/LabelGame, bones.spec |
| S2 | features/muscles | assets/muscles | jointKinematics, SimulatorPage, muscles.spec |
| S3 | features/hygiene | assets/hygiene | firstAidRules, BackpackPage/FirstAidPage, hygiene.spec |
| S4 | features/adaptations | assets/adaptations | adaptationRules, AdaptationGame, adaptations.spec |
| Comun | app, components, core, progress, styles, pages, docs | brand | matchReducer, storage, navigation și accessibility |

Workflow Git:
```powershell
git clone <URL-REPO>
cd bio-motion
npm ci
git switch -c feature/oase
# Implementare în folderul asumat
npm run lint
npm run test
npm run build
git add src/features/bones src/assets/bones tests
git commit -m "feat(bones): jocul de reconstruire a scheletului"
git push -u origin feature/oase
```

Folosiți branches feature/oase, feature/muschi, feature/igiena, feature/adaptari și o branch scurtă chore/shell pentru infrastructură. Integrați prin pull request după code review. Nu faceți force push pe main și nu introduceți node_modules/dist în repo. Când modificați o componentă comună, discutați contractul cu echipa, actualizați testele și PR-ul. Observație: `git add tests` trebuie folosit numai după verificarea propriilor fișiere modificate (ideal adăugați căi exacte). Nu includeți nume de elevi sau feedback privat în Git. Păstrați jurnal minimal al deciziilor și reviziilor pentru IAC.

## 16. Etape și livrare

| Etapă | Livrabil verificabil |
|---|---|
| 1 — 12–15 dec | Confirmare cerințe, Connect real, contracte TypeScript, wireframe, date surse |
| 2 — 16–18 dec | Shell, rute, tokens, motor asociere, progres, prototip câte o interacțiune |
| 3 — 19–25 dec | S1–S4 dezvoltă independent toate activitățile, ilustrații verificate |
| 4 — 26–28 dec | Integrare, testare cross-browser, conținut L2/L6, ghid și surse |
| 5 — 29 dec–3 ian | Testare cu colegi/profesor/elevi dacă disponibil, feedback real, revizii |
| 6 — 4–5 ian | Build final, publicare, URL/QR verificate, completare fișă |
| 7 — 6 ian 2027 | Predare, conform termenului din documentul IAC |

### 16.1. Publicare (fără backend)

```powershell
npm ci
npm run lint
npm run test
npm run build
npm run test:e2e
npm run preview
```

Build-ul produce dist/. Dacă testele E2E sunt configurate cu webServer, Playwright pornește serverul automat; altfel porniți-l într-un terminal separat. `npm run preview` este server pentru verificare locală, nu server de producție. După testare, publicați conținutul dist/ pe hosting static HTTPS (de exemplu GitHub Pages printr-un workflow de deploy autorizat sau alt serviciu al echipei). Pentru GitHub Pages, verificați cum este configurat proiectul și permisiunile înainte de instituirea deploy-ului; HashRouter și base relativ mențin rutele în subdirector. Nu publicați un link fictiv și nu pretindeți că site-ul este disponibil înainte de testul live.

Verificați URL publică pe un alt dispozitiv fără cont GitHub, rute directe, hard refresh, toate jocurile, asset-uri, ghid și accesibilitate. Generați QR **numai după stabilizarea URL**. Predați link, cod QR, fișa de proiect și mini-ghid; dacă profesorul cere și cod sursă, arhivă fără node_modules. O variantă offline poate fi livrată separat ca build servit local; dublu click pe index.html nu este garantat (module ES și politici de origine). O alternativă PDF trebuie pregătită și verificată efectiv, nu doar promisă.

## 17. Reguli finale de implementare

1. Un singur set de stiluri comune; fiecare modul își adaugă CSS izolat (prefix .bones-, .muscles-, .hygiene-, .adaptations-).
2. Separare date / geometrie / logică / vizualizare. Nu includeți conținutul integral într-un App.tsx uriaș.
3. React state local pentru sesiunea de joc, provider doar pentru progres. Evitați Redux dacă nu aveți o nevoie demonstrabilă.
4. TypeScript strict, fără any folosit ca scurtătură; verificați ID-urile la granițele datelor.
5. Nu importați fișiere între folderele features decât prin contracte comune aprobate. Modulele pot comunica prin navigare și progres.
6. SVG original, text explicativ, ancorare corectă și testare pe dispozitive. Nu folosiți efecte spectaculoase în detrimentul clarității.
7. Nicio telemetrie, date personale sau resurse terțe încărcate automat. Atenție la licențe și instrucțiuni medicale.
8. Toate deciziile empirice (testare, feedback, procent de succes) se documentează numai după realizare. Nu inventați rezultate în fișa Connect–Reflect–Affect.

## 18. Checklist de integrare

- [ ] Patru produse și rute prezente, fiecare membru are PR-uri/dovezi proprii.
- [ ] Jocurile P1: trei vieți, restart și final, regiuni și etichete verificabile.
- [ ] P2: patru articulații, control unghi, acțiune activă, pauză/reset, explicații.
- [ ] P3: rucsac și postură temporară; curbe descriptive; trei cazuri și trusă cu reguli sigure validate.
- [ ] P4: trei medii, 30 animale, tranziții accesibile, joc de asociere cu răspunsuri valide.
- [ ] Ghid, credite/surse, progres, fallback storage și resetare funcțională.
- [ ] Mouse, touch, tastatură, reduced motion, fără flash; mobil și desktop.
- [ ] Toate testele, lint și build trec; erorile rămase documentate.
- [ ] Link HTTPS și QR testate; niciun document sursă protejat redistribuit.
- [ ] Feedback și revizuire reale, fișele IAC actualizate pe baza dovezilor.
