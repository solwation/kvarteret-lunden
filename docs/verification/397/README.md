# Djuren från Realism Foundry 3D, #397

Foundry v0.40.1 (`8a2ab8d7049b875eac4cbdc79bf25e74c9345533`). Före = `67f405e`. `tools/animals397browser.cjs` kör den riktiga appen med
samma kameraregler i båda versionerna. Kostnaden är bilden med djurgruppen minus bilden utan den, i den visade vyn.

| Vy | Dator: ritanrop före → efter | Dator: trianglar före → efter | Telefon: ritanrop före → efter | Telefon: trianglar före → efter |
|---|---|---|---|---|
| Fyra änder vid vattnet | 4 → 4 | 5 248 → 48 088 | 4 → 4 | 5 248 → 9 480 |
| Ett andpar på stranden | 2 → 2 | 2 624 → 24 044 | 2 → 2 | 2 624 → 4 740 |
| Ekorre som letar | 1 → 1 | 3 118 → 7 262 | 1 → 1 | 3 118 → 7 262 |
| Ekorre som äter | 1 → 2 | 3 118 → 7 318 | 1 → 2 | 3 118 → 7 318 |
| Fiskar och vak | 1 → 4 | 822 → 1 660 | 1 → 4 | 822 → 1 660 |
| Två ponnyer | 1 → 4 | 5 304 → 23 764 | 1 → 4 | 5 304 → 9 476 |
| Två ponnyer med täcken | 2 → 6 | 5 444 → 25 636 | 2 → 6 | 5 444 → 11 348 |

Hela bilden är som mest 900 000 trianglar i vyerna, så djuren är en liten del. Änderna och ponnyerna har Foundrys lättare kropp på
telefon, och ponnyerna även på mer än 14 m avstånd på dator. Ekorrarna har en lättare kropp (1 604 trianglar) längre bort.

- `desktop-*.jpg`, `phone-*.jpg`: före till vänster, efter till höger. `*-fore.json`, `*-efter.json`: mätvärdena.
- "Telefon" är appens telefonläge i samma Chromium med programvaruritning. Ingen fysisk telefon är provad och ingen bildhastighet är mätt.
- Änderna är mindre än före: de har nu en gräsands verkliga mått.
- `tools/paddock-check.mjs` passerar alla kontroller i den riktiga appen. Nodproven, `npm test` och `npm run build` passerar.
  Den byggda filen växer från 1 906 till 1 956 kB.
