# Public #369: spegelbild i besökslägenheternas speglar

Publik bas `bb3f2bf`. Egen implementering i det här repot (originalets [#3110](https://github.com/solwation/lunden-3d-apartment/issues/3110)
har sin webbdel opublicerad på en annan dator; inget av den är importerat). Lösningen är den befintliga delade `src/reflections.js`
(`addReflector`, en gemensam 512²-bild, högst en aktiv spegel).

Ändring:

- `src/standardinterior.js`: `mirrorImage` lägger en `addReflector`-yta över den vanliga spegelns glas i `bathroom` (L1004:s badrum
  på båda planen) och `wetRoom` (L1201:s badrum och WC/dusch), 0,8 m hög från 1,15 m, med spegelns egen bredd och riktning.
- `src/world.js`: `buildVisitFlat` ger lägenhetens nya speglar nivån `<id>:<plan>` (`L1004:0` … `L1201:1`), så de väljs efter
  besökslägenhetens egen våning. L1007:s två speglar behåller sina sifferplan.
- `src/main.js`: anropar `updateReflections` varje bildruta före renderingen. Nivån är besökslägenhetens `<id>:<plan>`, annars
  L1007:s plan inne i L1007, annars `-1` (utomhus, trapphus, garage, tak: ingen spegel). Visningen anropade tidigare aldrig
  `updateReflections`, så även L1007:s befintliga speglar saknade spegelbild; de får den nu med samma lösning.
  Skuggomritningsbildrutor behåller förra spegelbilden. `MIRROR_IMAGE` (`src/config.js`): varje bildruta, varannan i
  lågminnesläget (*guess*). `?nomirror` eller `?quality=0` stänger av. `lundenViewer.reflectors` finns för tester.

Kontroll: `tools/mirror369browser.cjs` mot byggd `dist/` (Chromium/SwiftShader, 960×600, fast klocka), rådata i [browser.json](browser.json).
För varje besöksspegel: 0,7 m framför glaset (1,3 m hamnade bakom motsatta väggen i de smala badrummen), 15° snett.

| Spegel | Bild | Aktiva speglar | Ritanrop med spegel / `?nomirror` | Vänd bort: aktiva, ritanrop / `?nomirror` |
|---|---|---|---|---|
| L1004 entréplan | [L1004-0.jpg](L1004-0.jpg) | bara `L1004:0` | 911 / 231 | inga, 627 / 627 |
| L1004 övre plan | [L1004-1.jpg](L1004-1.jpg) | bara `L1004:1` | 898 / 225 | inga, 607 / 607 |
| L1201 entréplan | [L1201-0.jpg](L1201-0.jpg) | bara `L1201:0` | 773 / 607 | inga, 115 / 115 |
| L1201 övre plan | [L1201-1.jpg](L1201-1.jpg) | bara `L1201:1` | 801 / 564 | inga, 180 / 180 |

Bilderna visar rummet i spegeln: dörren mitt emot (L1004 båda planen, L1201 övre plan) och tvättmaskin/torktumlare med kakel (L1201
entréplan). Utomhus framför Hus L är ingen spegel aktiv. Inga sidfel, inga externa anrop. `npm test`, `npm run test:node` och
`npm run build` gröna.

Hus kontrollerade: L1004 och L1201 (de besöksbara lägenheterna, `standardinterior.js`) och L1007 (`interior.js`, två speglar, nu
aktiva). Hus A/B/C har inga modellerade badrum eller speglar.

Begränsningar: L1007:s speglar är kontrollerade som att de finns med sina plan, inte fotograferade. Spegelbilden har den delade
reflektorns ljusa grå ton (`0xc6ccd0`) som L1007:s speglar. Ingen avatar finns i visningen, så spegeln visar bara rummet.
Mobil är inte provad på fysisk enhet; lågminnesläget ritar spegelbilden varannan bildruta.
