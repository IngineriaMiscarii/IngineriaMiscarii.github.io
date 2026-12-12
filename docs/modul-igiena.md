# P3 — Igienă: implementare și verificare

Data: 12.12.2026. Acoperire: §5.1–5.5 din specificația funcțională și §11 din arhitectură.

## Activități și criterii de completare

| Rută | Activitate | Completare |
|---|---|---|
| `/#/igiena` | Selector, patru carduri și obiceiuri de protecție | Agregă cele patru misiuni |
| `/#/igiena/rucsac` | Fără rucsac, umăr stâng, umăr drept, ambii umeri; încărcare opțională, destinații pe personaj și selector echivalent | Toate patru pozițiile explorate + răspuns corect |
| `/#/igiena/coloana` | Patru modele comparate din spate și lateral, patru situații cotidiene și rolul specialistului | Patru descrieri + patru situații + întrebarea despre specialist |
| `/#/igiena/traumatisme` | Trei cazuri fictive, noțiune și conduită de protecție | Ambele răspunsuri corecte pentru fiecare caz |
| `/#/igiena/trusa` | Patru acțiuni de siguranță, contextul adultului, șase obiecte și confirmare explicită | Selecție validă pentru toate trei cazurile |

Cazurile se amestecă fără repetare în set. Trecerea dintre seturi evită repetarea imediată. Linkul din Traumatisme către Trusa păstrează cazul prin `?caz=sprain|dislocation|fracture`. O valoare invalidă revine la un caz valid. `Caz nou` resetează doar formularul local al cazului. Reîncercările păstrează realizările anterioare.

## Reguli pedagogice și medicale

- Simulatorul Rucsac prezintă compensare temporară a întregului trunchi, nu o deformare structurală a coloanei. Scolioza idiopatică nu este atribuită rucsacului sau posturii incorecte.
- Cifoza toracică și lordoza lombară sunt curburi fiziologice; hipercifoza și hiperlordoza desemnează accentuarea lor. Scolioza este descrisă ca tridimensională. Vederea laterală a cardului este orientativă și nu o caracterizează singură.
- Nu se cer examinarea colegilor, autodiagnostic sau alegerea unui sport drept tratament universal.
- Diagnosticul fictiv/suspiciunea sunt oferite de scenariu. Elevul învață noțiunea și conduita; nu diferențiază leziunile reale după imagine.
- Entorsa ușoară deja evaluată cere în model rece învelit cu ajutorul adultului; fașa și suportul sunt opționale și cer adult instruit. Telefonul este opțional și nu presupune apel 112 de rutină.
- Cazurile urgente descriu explicit durere severă, deformare și imposibilitatea folosirii membrului. Telefonul pentru solicitarea ajutorului medical urgent este necesar în simulare; suportul rămâne opțional, condiționat de adult instruit. Nu se impune copilului aplicarea unei atele rigide.
- Nu se aleg căldură/masaj în aceste leziuni recente, bandaj strâns, îndreptare, tragere sau mers forțat. Nu se recomandă medicamente.
- Obiectele devin disponibile după bifarea celor patru acțiuni de protecție. Alegerile nepotrivite primesc explicație imediată; confirmarea listează toate omisiunile și condițiile neîndeplinite. Nu există vieți, cronometru sau număr arbitrar de obiecte.
- Telefonul este virtual. Nu există link `tel:` sau apel real.

**Validarea cu un profesor/specialist înainte de publicare este cerută de specificație și nu a fost efectuată.** Verificarea surselor și testele software nu reprezintă o revizuire clinică. Nu s-a publicat modulul în această etapă.

## Organizare tehnică și stil

Date: `hygieneData.ts`, `injuryData.ts`. Evaluator pur: `firstAidRules.ts`. Scene: `PostureScene`, `SpineComparison`, `InjuryScene`, `AidIcon`. `useInjuryCases` gestionează setul de cazuri, iar `useHygieneProgress` validează ID-urile și persistă progresul în `biomotion.hygiene.v1`, cu fallback în memoria sesiunii inclusiv la scriere blocată. Nu se colectează date personale.

CSS izolat `.hygiene-`, tokenuri pink/baby blue, fonturi locale, butoane de minimum 44px, mesaje text și feedback semantic. Tranziția posturală durează 350ms și este oprită prin prefers-reduced-motion. Pe mobil există alternativa prin atingere/selectare; nu trebuie derulat în timpul unui drag. Escape și pointercancel anulează mutarea rucsacului.

## Verificări

- Build TypeScript/Vite și lint.
- Teste unitare pentru cele trei cazuri: selecție minimă, toate omisiunile, alegeri nepotrivite, suport și fașă condiționate, telefon în funcție de urgență, duplicate, obiect necunoscut, unicitatea regulilor și amestecarea cazurilor.
- Integrare: patru configurații ale rucsacului, încărcare/reset, asocierile coloanei și reluarea lor, cazuri fără repetare, feedbackul imediat al trusei și corectarea selecției.
- E2E pe Chromium desktop și emulare mobilă: parcurgerea întregului P3, persistență după refresh, adult instruit/neconfirmat, opțiune nepotrivită, reset, fără apel real, reduced motion, lipsa depășirii orizontale la 360px și storage blocat.
- Inspecție vizuală în browser: pagina de întâmpinare, rucsac, comparații ale coloanei, scena de accidentare și trusa la 360×800. Mutarea rucsacului cu mouse-ul către opțiunea umărului stâng a fost verificată. Consola nu a arătat erori.
- Regresii pentru P1 și P2 după integrarea rutelor.

Nu s-a efectuat testare cu elevi/profesor sau pe iPhone fizic. Fișierele goale de testare pentru modulele încă neimplementate nu reprezintă teste finalizate.

## Asset generat și prompt

Instrument: **OpenAI imagegen încorporat**, fără CLI. Asset final: `src/assets/hygiene/hygiene-hero.png`. Folosit decorativ și inspectat pentru paletă, compoziție și context; anatomia și obiectele interactive sunt SVG originale în cod. Registrul de surse este în `surse-si-licente.md`, iar activitățile au referințe specifice în interfață.

Prompt final:

> Use case: illustration-story. Asset type: decorative hero for BIO-MOTION, a Romanian biology website for students aged 12–14. Primary request: two fully clothed middle-school students enjoying a calm break beside an outdoor school sports court. One student wears a neatly adjusted baby-blue backpack using BOTH shoulder straps; the other holds a small pink sports bag. An adult teacher stands nearby in the background. Friendly, healthy everyday scene, no injuries or medical treatment. Style: polished playful soft 3D clay and paper editorial illustration, subtle texture, rounded forms, contemporary and appropriate for teenagers, same powder pink #F28AB5 and baby blue #91CEF3 identity, ivory, off-white #F7FBFF and navy accents. Square composition with all subjects comfortably inside margins, soft daylight. Natural anatomy and hands. No text, letters, logos, watermark, emergency cross emblems, anatomical overlays or diagnosis imagery.

## Comenzi de regresie P3

```powershell
npm run lint
npm run build
npx vitest run tests/unit/firstAidRules.test.ts tests/integration/BackpackPage.test.tsx tests/integration/FirstAidPage.test.tsx tests/integration/SpinePage.test.tsx
npx playwright test tests/e2e/hygiene.spec.ts
```


Rezultatul ultimei verificări: build și lint trecute; 45 de teste unitare/de integrare și 20 de teste E2E trecute pentru P1 + P2 + P3. Modulul P3 are 23 de teste unitare/de integrare și șase execuții E2E (trei scenarii pe desktop și mobil).
