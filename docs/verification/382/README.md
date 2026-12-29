# Väglagningen vid butiken (#382)

| Plats | Före (c0fc9b8) | Efter |
|---|---|---|
| Låg vy mot butiken, x 24,6 och z −4 | ![Lagningskanten framför sockeln](https://raw.githubusercontent.com/solwation/kvarteret-lunden/7933747da2162de67da817690c5244f5158ce383/docs/verification/382/shop-before.jpg) | ![Lagningen på vägbanan](shop-after.jpg) |
| Plan kontrollsträcka, x 26 och z −12 | ![Plan lagning före](https://raw.githubusercontent.com/solwation/kvarteret-lunden/7933747da2162de67da817690c5244f5158ce383/docs/verification/382/flat-before.jpg) | ![Plan lagning efter](flat-after.jpg) |

I Chromium var höjden före ändringen +16 mm i båda ändarna av lagningen vid butiken.
Efteråt är ändarna på −207 respektive −261 mm i modellens koordinatsystem.
Mitten har alltså sänkts 25 cm. De åtta andra lagningarna ligger kvar på +16 mm.
Strålprovet kontrollerade nio punkter per lagning, 81 totalt.
Alla låg 4 mm över asfalten. Varje lagning har fortfarande två trianglar.

## Upprepa kontrollen

Bygg före och efter med `npm run build` och kör de båda dist-katalogerna på lokala HTTP-servrar.
Provet använder Chromium, 960 × 600, fast klocka 15 juni kl. 10 UTC och
`?keepgeo&month=6` för att kunna läsa hörnen efter uppladdning. Inga externa anrop eller sidfel registrerades.

```sh
node --test tools/streetweartest.mjs
node tools/street382browser.cjs http://127.0.0.1:8382 http://127.0.0.1:8383 docs/verification/382
```

Även `npm test` (193 moduler), `npm run test:node` (108 filer) och `npm run build` passerade.
