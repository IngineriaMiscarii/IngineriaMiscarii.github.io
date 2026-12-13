# P4 — Mișcarea în natură

Intrarea din Acasă duce la `/#/adaptari`. Fiecare mediu are atlas la `/#/adaptari/:mediu` și joc la `/#/adaptari/:mediu/joc`. Valorile acceptate sunt `aerian`, `terestru` și `acvatic`. Animația selectorului se poate sări, iar preferința de mișcare redusă deschide mediul imediat.

Cele 30 de fișe, explicațiile și referințele zoologice sunt în [catalog](../src/features/adaptations/animalData.ts). Ilustrațiile schematice sunt SVG originale. Jocul folosește două runde de câte cinci animale. Fiecare răspuns corect rămâne fixat, iar corectarea păstrează separat rezultatul primei încercări. Finalizarea fiecărui mediu se salvează la cheia `biomotion.adaptations.v1`. Resetarea din pașaport se aplică numai modulului P4.

## Ilustrația de intrare

[Peisajul celor trei medii](../src/assets/adaptations/expedition.webp) a fost creat cu instrumentul integrat OpenAI imagegen. Promptul folosit a fost:

> Scientific-educational website illustration for a Romanian biology atlas, ages 12–14. A square original cut-paper field guide landscape in three clear horizontal layers: one barn swallow soaring across a pink-cloud baby-blue sky, a rabbit leaping across the grassy central shore, one green sea turtle swimming underwater in the blue lower layer. Distinct plausible anatomy, elegant warm ink outlines, softly textured paper, rose pink and baby blue with sage green accents. Full bleed composition, all three animals visible, no lettering, borders or logos.
