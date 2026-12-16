# Public #371: skarpa spegelbilder

Granskad originalkälla `8d9fd6da7083e7723c18ea9ad488200299a9f008`
([original #3138](https://github.com/solwation/lunden-3d-apartment/issues/3138)). Överfört till `src/reflections.js`:
spegelpasset ritar bara spegelns egen rektangel på skärmen (`mirrorRect`, beskuren projektion) med kanvasens
pixeltäthet i ett hörn av den delade bilden. Tidigare spreds en 512²-bild över hela skärmen. En spegel räknas som
synlig när någon del av glaset syns, inom `MIRROR_VIEW.maxDist` 6 m (`src/config.js`, *guess*, var 4 m).

Anpassat: publiken har ingen kvalitetsnivå (`QUALITY.mirror`). Taket är därför fast, 1024² på datorer och oförändrat
512² i lågminnesläget (telefoner). Originalets `SCREEN_OUTPUT_MIRROR` och imma (`mist`) finns inte i publiken och
importeras inte.

Kontroll: `tools/mirror371browser.cjs` mot byggd `dist/` (Chromium/SwiftShader, 1280×720 vid pixeltäthet 1,5, fast
klocka), 1,0 m rakt framför L1007:s två speglar, och 43° åt sidan så att bara en del av glaset syns.

| Spegel | Före | Efter | Ritad bild efter (px) | 43° åt sidan |
|---|---|---|---|---|
| L1007 entréplan | [före](before/mirror-0.jpg) | [efter](mirror-0.jpg) | 429×759 | aktiv, 477×1024 |
| L1007 övre plan | [före](before/mirror-1.jpg) | [efter](mirror-1.jpg) | 426×595 | aktiv, 497×994 |

Före gav samma spegel ungefär 150 texlar på bredden (512² över hela kanvasen). Besöksspeglarnas kontroll (L1004) hann
inte köras klart under processorlasten; de använder samma `addReflector` och samma kod, och #369:s kontroll
(`tools/mirror369browser.cjs`) gäller fortfarande valet av spegel. `npm test`, `npm run test:node` och `npm run build`
gick igenom.
