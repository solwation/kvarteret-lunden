# #378: geometrikopior släpps efter uppladdning i hela scenen

Källa: original `b5202a0ca` (#3320). Bas: `c52d2f7`. Chromium headless shell/SwiftShader på Surface, fryst klocka
(`page.clock`, 2026-06-15 12.00). Promenad genom alla tolv platser i menyn med `tools/geofree378browser.cjs`,
cirka sju bildrutor per plats (`FRAMES_MS=120`). Dator 640 × 400, telefon Pixel 7-profil (`lowMemory`).

| Körning | CPU-geometrikopior i scenen efter promenaden | normal / color / uv | Kanarie | Läsning av frigjort attribut | Sidfel |
|---|---|---|---|---|---|
| Dator, `&keepgeo` (före) | 102,5 MB | 29,8 / 19,2 / 11,4 MB | – | – | 0 |
| Dator | 50,8 MB | 3,2 / 3,7 / 1,7 MB | 0 | 0 | 0 |
| Dator, `quality=0` | 50,8 MB | 3,2 / 3,7 / 1,7 MB | 0 | 0 | 0 |
| Telefon, `&keepgeo` (före) | 93,5 MB | 27,8 / 16,8 / 11,6 MB | – | – | 0 |
| Telefon | 46,3 MB | 2,4 / 3,8 / 2,9 MB | 0 | 0 | 0 |

`position` (34,9 respektive 32,9 MB) och `index` är oförändrade. Det som är kvar av normal/color/uv tillhör geometri
som aldrig ritats (dold eller utanför promenaden), dynamiska attribut och `keepCpu`. Ritanrop och trianglar per plats
är desamma med och utan `&keepgeo` på båda profilerna, frånsett ankor och djur som rör sig (högst ett ritanrop och
några hundra trianglar vid bilbron och hästhagen).

Bilder (frigjort, `&keepgeo`, avvikande pixlar > 8 av 255 i vitt):

- [Dator, Klocktornet](desktop-clocktower.png): 487 av 256 000 pixlar, bara i trädkronornas vind och ballongen
  (tidsberoende, inte geometri).
- [Dator, L1201](desktop-l1201.png): 0 pixlar. Även L1007, garaget och området: 0–1 pixel.
- [Telefon, garaget](phone-garage.png) med alla 75 garagegeometrier packade: 0 pixlar. I promenaden skilde sig
  garaget, eftersom rörelsesensorns ljus hann olika långt. Det riktade provet med samma klocka visar samma bild.
- [Telefon, L1007](phone-home.png): 0 pixlar (största avvikelse 3 av 255).

Nodeprov: `tools/desktopgeofree.test.mjs` (normaler förblir flyttal och frigörs vid uppladdning, `keepCpu` och dynamisk
geometri lämnas, återställd kontext laddar om även på dator) och `tools/lowmemcanarytest.mjs`. `npm test` och
`npm run test:node` är gröna.

Inte provat: en riktig förlorad och återställd WebGL-kontext i webbläsaren (bara Nodeprovet ovan), riktig
telefonhårdvara och JS-heap (headless shell saknar `performance.memory`).
