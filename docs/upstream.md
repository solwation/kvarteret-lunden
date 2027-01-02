# Förbättringar från originalet

## Väglagningen vid butiken, #382

Granskad [originalkälla 606be4cab](https://github.com/solwation/lunden-3d-apartment/commit/606be4cab23276d79461c765ef01411f73dbbb36) från [original #3427](https://github.com/solwation/lunden-3d-apartment/issues/3427).
Vi förde över höjdsättningen i `src/street.js` och strålprovet i `tools/streetweartest.mjs`.
Promenadens egen `bridgeheadGroundRect` bygger varje lagning med samma markhöjd som brunnarna.
Det befintliga materialet med höstlöv och gångunderlaget är oförändrade.
Fordonskod och spelprov ingår inte. [Publikens egna bilder och mätningar](verification/382/README.md).

## Tätare modelldata på mobiler, #381

Källrevision [`74f171f5d`](https://github.com/solwation/lunden-3d-apartment/commit/74f171f5d), [original #3404](https://github.com/solwation/lunden-3d-apartment/issues/3404).
Överfört: `packSceneShaderData` i `src/lowmemory.js` och dess enhetstest. Fasta färger, texturkoordinater inom ±1 och
vinddata lagras i färre byte per hörn på mobiler, före första uppladdningen. Datorer berörs inte.
Ej tillämpligt: buffertsiffran i kraschrapporten (molntjänst) och de sammanslagna möbelmodellernas versionskontroll (finns inte här).
[Mätning och bilder](verification/381/README.md).

## Frigör och återläs mobilens grafikdata, #385

Granskade [källan c67741274](https://github.com/solwation/lunden-3d-apartment/commit/c67741274227aed5980e5eb828def0cb04f33b9b)
och [integreringen 1ff3a1538](https://github.com/solwation/lunden-3d-apartment/commit/1ff3a1538e540661dd8e0bcf7b0d675eaab9c957)
från [original #3418](https://github.com/solwation/lunden-3d-apartment/issues/3418).
Visningen använder samma väntetider och samma skydd för geometri och texturer i Three r170.
Den följer bara vilken hörnbuffert som är bunden vid uppladdningen. Minnesmätningen ligger i det
lokala webbläsarprovet. Ingen felrapportering, ny lagring, spelkod eller extern tjänst ingår.
[Egna prov och återbesök](verification/385/README.md).

## Mindre grafikminne på iPhone och iPad, #380

Granskade [original #3390](https://github.com/solwation/lunden-3d-apartment/commit/f7d79187dad8a1ac5513553bc424593e21ec0a57)
och [original #3391](https://github.com/solwation/lunden-3d-apartment/commit/99ecd08b7280c5ef638733d14342fb9b591ce26b).
Promenaden känner igen iPadOS även när webbläsaren presenterar sig som Macintosh med flera samtidiga pekpunkter.
Skärmen och den gemensamma spegelbilden får då ingen flersampling, precis som på iPhone.
Efter återställning begränsas pixelkvoten till 1 och spegeln till 128² under nästa sidvisning.
Tidskontrollen läser enbart promenadens befintliga nyckel för omladdning i samma flik.
Ingen ny lagring, felrapportering eller extern anslutning behövs.

Promenaden saknar originalets förkompilering av grafikprogram (#3391) och dess justerbara skuggkartor.
Den ritar den aktiva vyn direkt. Spegeln behåller sitt befintliga färgformat och sin beskärning (#371).
Android och datorer utan pekskärm behåller sina tidigare inställningar.

## Geometrikopior släpps efter uppladdning i hela scenen, #378

Granskad [originalkälla b5202a0ca](https://github.com/solwation/lunden-3d-apartment/commit/b5202a0caab34d76c72f5b3b37ffca3d29a36135)
([original #3320](https://github.com/solwation/lunden-3d-apartment/issues/3320)).
`src/main.js` anropar nu `freeSceneGeometryCopies(scene, renderer)` precis före animationsloopen. Det publika
repot hade funktionen men inget produktionsanrop (se #256 nedan). Normaler, uv, vertexfärger och växtvind lämnar
därför CPU-minnet efter första uppladdningen, på dator och telefon. `position` och `index` finns kvar för
strålar, gångyta och kanter. Telefoner packar dessutom normalerna till 4 byte. Datorer behåller flyttalsnormaler
som i originalet. `freeGeometryAfterUpload` (även `merge.js`) gäller nu dator också. `reloadOnContextRestore`
laddar om även en dator efter en återställd WebGL-kontext. `&keepgeo` stänger av allt för A/B-prov.

Genomgången av publika moduler som läser vertexdata efter första ritningen hittade ett fall. Utomhuskatternas
sammanslagna rigg (`src/outdoorcats.js` `mergedRig`) skriver om normaler varje bildruta och har nu `keepCpu`.
Ankornas kölvatten, ponnyandedräkten, ådriften, takångan och hjärtana har dynamiska attribut eller är punktmoln
och hoppas redan över. `visitunit`, `walksupport`, arkitekturkanterna och södra markens färgfilter läser bara
under bygget. Inga nya beroenden, nätanrop eller lagringsnycklar.

Promenad med fryst klocka genom alla tolv platser i Chromium/SwiftShader (`tools/geofree378browser.cjs`):
geometrikopior 102,5 → 50,8 MB på dator och 93,5 → 46,3 MB i telefonprofil, med samma ritanrop och trianglar.
Det kom ingen kanarierapport, ingen läsning av frigjorda attribut och inga sidfel. Mätvärden och bilder finns i
[verifieringen](verification/378/README.md).

## Tegel upp till taket på L-husets gavlar, #375

Granskad [originalkälla 2b9c0e8d3](https://github.com/solwation/lunden-3d-apartment/commit/2b9c0e8d331690319a5037a0d96a0b7e47ac7c4f)
([original #3177](https://github.com/solwation/lunden-3d-apartment/issues/3177)).
Båda gavlarna i `src/exterior.js` får tegel från bröstningens ovankant till taket.
De två ytorna möts utan överlapp. Långsidornas puts, fönster, terrasser och räcken
är oförändrade. Inga nya beroenden eller ändringar av lagring eller nätanrop.

I komponentprovet med förenklade öppningar på långsidorna gav sex strålar på
9,60, 9,80 och 12,30 m en enda tegelträff var. Övriga 2 303 geometrier i provet
matchade d8d2cd8. I Chromium, 960 × 650, visades [östra](verification/375/east.png)
och [västra](verification/375/west.png) gaveln utan sidfel, externa anrop eller grafikavbrott.

## Färre höjdprov längs vägarna, #374

Granskad [originalkälla f8e061896](https://github.com/solwation/lunden-3d-apartment/commit/f8e061896082616ff54d189dead1e6aa46d0062b)
([original #3171](https://github.com/solwation/lunden-3d-apartment/issues/3171)).
Endast `terrainCuts` i `src/roads.js` är överförd. Varje vägbits provhöjder återanvänds
inom samma beräkning. Samma gräns på 1 cm, inga nya beroenden eller lagrade data.
De 7 954 trianglarna på 13 vägar matchade 3f617fb exakt. Antalet höjdanrop sjönk
från 2 240 800 till 350 620. Medianen för att bygga dessa vägstycken i Node 24 på
Surface var 1 368 respektive 615 ms under sju omgångar i växlande ordning.
[Sankt Lars väg](verification/374/road.png) i Chromium, 960 × 540 med ändringen
för #373. Inga externa anrop, sidfel eller grafikavbrott under provet.

## Snabbare beräkningar vid Höje å, #373

Granskad [originalkälla 6325899e6](https://github.com/solwation/lunden-3d-apartment/commit/6325899e6bcd96d31049210d70a2ab58150e9764)
([original #3170](https://github.com/solwation/lunden-3d-apartment/issues/3170)).
Endast förberedelsen av fasta åsträckor och sökningen i `src/riverbridge.js` är överförda.
Visningens startcache, data och beroenden är oförändrade. Inga nya nätanrop eller lagringsnycklar.
Alla 129 356 provsvar matchade den publika koden i 3f617fb. Medianen för 32 339 uppslag
i Node 24 sjönk från 150 till 71 ms under sju omgångar på en Surface.
[Ån vid gångbron](verification/373/river.png) i Chromium, 960 × 540, med även vägändringen
i #374 inläst lokalt. Inga externa anrop eller grafikavbrott under provet.

## Mittprick utan knapptext, #372

Granskad originalkälla [`54265a4d4fb9ed96f92b9336fee24aa3b78ae47b`](https://github.com/solwation/lunden-3d-apartment/commit/54265a4d4fb9ed96f92b9336fee24aa3b78ae47b)
([original #3154](https://github.com/solwation/lunden-3d-apartment/issues/3154)).
Visningens egen statusrad i `src/main.js` och `style.css` ger skärmläsare handlingens namn när målet ändras.
Vid mittpricken syns ingen uppmaning. Mus, E, pekknapp, hjälp och mätning använder samma kod som tidigare.
Inga nya beroenden, nätanrop, lagringsnycklar eller spelinslag.
Webbläsarprovet i `tools/click-browser-check.mjs` kontrollerar en dörr i fokus på dator och pekskärm.
[Dator](verification/372/door.png) och [pekskärm](verification/372/mobile.png) efter ändringen.

## Skarpa spegelbilder, #371

Granskad originalkälla `8d9fd6da7083e7723c18ea9ad488200299a9f008`
([original #3138](https://github.com/solwation/lunden-3d-apartment/issues/3138)).
Överfört: `mirrorRect` och den beskurna spegelpassagen i `src/reflections.js`, `MIRROR_VIEW` i `src/config.js`.
Anpassat: fast tak 1024² (512² i lågminnesläget) i stället för originalets kvalitetsnivåer. Originalets
skärmutgångsväg för telefoner och immade speglar finns inte här och importeras inte.
Kontroller: `npm test`, `npm run test:node`, `npm run build` och [webbläsarkontrollen](verification/371/README.md).

## Hisskorgens golv i Hus A, B och C, #363

Granskad originalkälla `42ca0da1ece5108e16586cd9f6d2e1394f923a9b`
([original #2600](https://github.com/solwation/lunden-3d-apartment/issues/2600)).
Överfört: djupet i `src/core.js` Lift räknas som absolutvärde. A, B och C bygger korgen mot −z
(`dz: -1`), så ett negativt djup gav golv, tak och sidoväggar vända ut och in och 10 cm för långa,
synligt som en ljus linje längs golvets långsidor. Hus L påverkas inte. Samma kod och samma
`dz` som i originalet, så inget annat behövde anpassas. Inget ändringsregister finns här.
Kontroller: `npm test`, `npm run test:node` och `npm run build`. Originalets bilder före och
efter i webben gäller samma geometri; ingen egen bild tagen här.

## Uttryckligt orkesterkommando på flera datorer, #362

Granskad originalkälla `50771900f58d75a979199b2206edfba9b25a1d69`
([original #2535](https://github.com/solwation/lunden-3d-apartment/issues/2535)).
Överfört: skillnaden mellan ett uttryckligt `/orkester` på den aktuella datorn och
automatiskt chattintag. Befintlig lokal körning återupptas; annars startas en lokal
dirigent även när andra datorer arbetar. Chattintag återanvänder aktiv dirigent.
Anpassat till publikens projektpolicy, kommandots ägarlänkar, AGENTS, CLAUDE och README.
Ordning, prioritet low, scope, timers och andra ägares anspråk/överlämningar behålls.
Originalets Unreal-/GPU-specifika kapacitetsbeskrivning behövs inte i publiken;
regeln använder de lokala verktyg och den maskin som faktiskt finns.
Ingen appkod, speldata, personlig uppgift, tjänst, Cloudflare eller originalhistorik
importeras. Instruktionstexten har ingen meningsfull resultatbild eller changelog.
Kontroller: diff/länkar/samstämmighet, `npm test`, `npm run test:node` och
`npm run build`; publicerad revision och Pages-resultat följs i [#362](https://github.com/solwation/kvarteret-lunden/issues/362).

## Blanka fasta ytor speglar rummet, #334

Granskad originalkälla `7adb45fd27ebec7fb811cb67fb09ae5d1a4bca69`
([original #2151](https://github.com/solwation/lunden-3d-apartment/issues/2151)).
Selektivt urval: neutral `roomprobe.js`, `ROOM_PROBE`, materialtaggar för redan
befintligt krom/stål/porslin/apparatglas/vitvaror/kakel och anpassade rena tester.
Egen publik loop använder enbart publika RoomMap/VisitUnit, fast dag och första
ordinarie bildrutan som startgräns. Inget original-main, lights.js, Quality/WarmUp,
WindowLight, personligt innehåll, bild, tjänst/spel eller originalhistorik importeras.
Senare `b85bd611` (#2179) granskades: det gäller fönster och lämnas utanför.
[Exakta filhashar och urval](verification/334/selection.json).

L1007 och de redan besökbara neutrala L1004/L1201 har rum och fasta ytor. A/B/C
har trapphus/exteriörer men inga motsvarande modellerade köks-/badrumszoner;
ingen sådan rumsdata uppfinns. Publicens redan valda lägenhetsfinish ändras inte.
Sonden använder 64 px, PMREM, sexzons-LRU och en kubsida per tillåten bildruta.
Mobil/lowMemory fångar en gång och frigör fångstresurser; `quality=0`/`noprobe`
lämnar material utan nya miljökartor, som före portningen. Fast publikt dagsljus
har ingen lamp-/nattcykel att trigga omfångst från. En procedurritad neutral
reservkarta används medan den första rumskartan saknas.
[Egen faktisk public-appverifiering, kostnad och begränsningar](verification/334/README.md).

## Ån porlar och avlägset stadsbrus, #352

Granskad originalkälla `f58e50a021517558cf272924397a1c342399553f`
([original #2190](https://github.com/solwation/lunden-3d-apartment/issues/2190)). Överfört: de rena hjälparna i `src/ambientbed.js`
(`distToPolyline`, `riverBabbleParams`, `trafficLevel`, `cityHumParams`), `AMBIENT_BED` (*guess*) i `src/config.js` och funktionstestet
`tools/ambientbedtest.mjs`. Anpassat: originalets separata `sfx.ambientBed()` ersätts av två extra loopar (bandpass för ån, lågpass för staden)
direkt i publikens `createWindGraph`, på samma delade bruskälla och master som vinden; knappen **Vindljud** styr dem (av = master 0 och pausad
kontext, ingen ny nod skapas vid uppdatering). `main.js` anropar `updateAmbientBed` i den befintliga 0,25 s-tickan med publikens `riverPath`
(`riverbridge.js`), spelarens plats, samma inomhustest som vinden och besökarens lokala timme. Inomhus: egen dämpning (gain och lågpass), ingen
dubbeldämpning via #348:s ocklusion (bäddarna är lyssnarbundna, som originalet).

Ej överfört / skillnader: originalets `main.js`, `sfx`-proxy, dygnscykel (`day.hour`) och trafikdata; publiken saknar trafik- och dygnssystem, så
stadsbruset följer den lokala klockan som ankornas natt (#344) medan dagsljuset förblir fast. Inga stenar/forsar, väder- eller fönstermodell.
Inget ändringsregister finns här. Befintliga nodräkningar i `tools/windsound336browser.cjs` och `tools/windowocclusion348browser.cjs`
justerades (3 källor, +2 filter), utan att köras om. Egen kontroll: `node --test tools/ambientbedtest.mjs` 6/6 och
`tools/ambientbed352browser.cjs` (produktionsgrafen i OfflineAudioContext, RMS per avstånd/timme/inomhus). [Mätningar](verification/352/README.md).

## Diskret ånga från skorstenar och takhuvar i kyla, #345

Selektiv källa `0638c8b1f6da01c372af58aac4178a2b5b6d0231`
([original #2204](https://github.com/solwation/lunden-3d-apartment/issues/2204)). Överfört: `src/roofsteam.js`
(utan originalets dygnscykel: publiken har fast dagsljus, så ingen ljusuniform), `ROOF_STEAM` i `src/config.js`,
utloppsmetadata (`steamOutlets`/`roofSteam`) i `campusfacades.js`, `schoolfacade.js`, `sitebackdrop.js` (platta
takenheter) och `surroundings.js` (husens takhuvar), samt `tools/roofsteamtest.mjs` och `tools/roofsteam345browser.cjs`.
Ingen geometri, kollision eller byggbudget ändras. Publiken saknar Weather/windsim: temperaturen är en neutral
månadstabell (`ROOF_STEAM.monthTemp`, *guess*; vald månad = `?month=`, standardscenen är juli, alltså ingen ånga) eller
`?temp=` och vinden är `SiteWind`s riktning och styrka (`windAtFull` m/s vid 1). Ingen kvalitetsnivå finns här: `?steam=0..3`
(0 = av), telefon (`lowMemory`) får den mindre budgeten. Originalets realväder, tjänster, Cloudflare, `main.js` och historik
hämtas inte. Hus L har ingen takhuv i byggarna och får ingen påhittad; skolans huvudbyggnads (`surroundings.js`) enkla
skorstenar saknade utloppsmetadata i originalet och lämnas. Alla värden och vilka utlopp som är aktiva är *guess*, ingen HVAC.
Färgen är ljus (linjärt `0.9/0.92/0.94`, sRGB-kodad vid utmatning) med en svag gråare kant (`edge`) för kontrast mot snö, alpha 0,4; originalet hade ingen kant.
Egna kontroller: [verification/345/README.md](verification/345/README.md).

## Ny Pages-körning efter dubbla artefakter, #350

Granskad publicerad originalkälla `03fd05e4c09cfe7cb52f6f2f671022a32e95493a`
([original #2236](https://github.com/solwation/lunden-3d-apartment/issues/2236)). Endast den
generella återställningsrutinen från leveransguiden överförs till README:s publiceringsavsnitt:
ny samordnad `workflow_dispatch`, kontroll av full avsedd revision, nytt run-id,
en artefakt och faktisk deployframgång. Anpassat till detta repos `publish`-jobb,
npm/test/build, `dist/`, workflowtitel och repo-adress.

Originalets incidentloggar, run-id, produktkod och historik importeras inte. Ingen
publik incident påstås, ingen provpublicering har startats och varken workflow,
publiceringspolicy, artefakter eller app ändras. Dokumentationsdiff/länkar/faktiska
workflowfält och CLI-help granskas; publicens vanliga `npm test`/`npm run build`
är gröna efter sista textändringen (190 moduler granskade, bygge `9786b118b9da3c35fd323000`).
Leverans `60a1c30688bad8752e260c9bf9e49583893f036f`, [Pages44773701959](https://github.com/solwation/kvarteret-lunden/actions/runs/44773701959) grön;
[slutkommentar](https://github.com/solwation/kvarteret-lunden/issues/350#issuecomment-7044832473).
Ingen meningsfull browserbild för en ren driftrutin.

## Dagsljus i trapphusen, #347

Granskad publicerad originalkälla `1da6a3c94adf3115a0b5845bd87c9106f73db987`
([original #2183](https://github.com/solwation/lunden-3d-apartment/issues/2183)). Överfört: `src/stairdaylight.js` (ett bakat
`dayK`-flyttal per hörn för hur mycket dagsljus från kärnans egna rutor som når dit, nyansbevarande mjuk skuldra nära glaset,
dämpat lampljus djupt i kärnan och en delad 64×64-detaljtextur i världskoordinater för målningskorn, slitageband i handhöjd och
blanka golvfläckar), `STAIR_DAYLIGHT` (*guess*) i `src/config.js`, krokarna i `src/core.js` (Hus L) och `src/corehouse.js` (Hus A-C)
och enhetstestet `tools/stairdaylighttest.mjs`. Anpassat: publiken saknar dygnscykel och väder, så `main.js` sätter `uDay` en gång från
den fasta klara dagen (`STAIR_DAYLIGHT.fixed`) och detaljtexturen saknar kvalitetsnivå (av bara på telefon, där inget patchas).
Originalets #2205 `PAINT_SURFACE` rör lägenheternas väggar (`interior.js`/`world.js`), inte trapphusmaterialen; ingen konflikt.
Egen browser (`tools/stairdaylight347browser.cjs`): oförändrade draw calls/trianglar/program, +1 textur; telefonen oförändrad.
[Bilder, mätvärden och gränser](verification/347/README.md).

## Ändparen vilar vid stranden på natten, #344

Granskad originalkälla `a5983bfa86849660315b1f2bbcfd1f5a9226463c` ([original #2202](https://github.com/solwation/lunden-3d-apartment/issues/2202)).
Överfört (endast neutral dygnsrytm): `src/ducklife.js` med `duckNight` (skymning 18-20, gryning 05-07, lokal timme) och en kroppsvilepose,
`DUCK_LIFE` (*guess*, utan ljud-/nackvärden) i `src/config.js`, `DuckHabitat.sleep` (torr, stödd strandpunkt per par, hanen en bit längre fram,
annars hemmet), vilolägen i `DuckBrain`/`DuckFlock` (`night`-vikt; båda partner behåller id och revir, ingen nattgruppering, ingen teleport),
`roosting`-grind i `duckmotion.js` och `duckkiss.js`. Publikens `Ducks` tar `hour` från besökarens lokala klocka (`main.js`, ingen DayCycle) och
lättar in en kroppsvila (sänkning, framåtlutning, andning) på den procedurala modellen i stället för originalets nackbenspår.
Ej överfört: kvack/vingljud/VoiceCap, `duckLureNear`, bröd, matning, belöningar, originalets GLB-spår, ändringslogg och bilder.
Egen verifiering: `node --test tools/ducklifetest.mjs` 4/4, `duckambienttest`/`duckmotiontest` gröna, npm test/build och browser före/efter
(`tools/ducklife344browser.cjs`). [Bilder och kostnad](verification/344/README.md).

## Rollerstruktur på väggar och sprutstruktur i takmaterialet, #346

Granskad originalkälla `2e3e2ec5b63a295d26565fe84695038475eecbc7`
([original #2205](https://github.com/solwation/lunden-3d-apartment/issues/2205)). Endast neutrala
`src/paintsurface.js`, `PAINT_SURFACE` och wrapper på publikens befintliga `world.js` `M.wall/ceiling`
överförs; även de modellerade standardlägenheterna använder dessa material. Originalets personliga
kökskåpa och `interior.js`, main/Quality-controller och ändringshistorik överförs inte.

Kart-, fade- och shaderfunktionskroppar bevaras från källan. Publik anpassning: en lokal ren
`paintDetailEnabled(search)` läser `?quality=0`/`?nopaint` för samma `paintDetail`-uniform,
utan lagring eller automatisk kvalitetsmodell. Övriga nivåer och lowMemory använder samma lilla
128² linjära RGBA8-karta, med originalets antagna rollerhöjd0,24mm/upprepning80mm och
takhöjd0,45mm/upprepning150mm. `rememberFragmentCompile` finns med samma API och registrerar
oförändrade vertexpositioner/skuggavtal. Färger, basroughness, alla geometrier, parkett/kakel och
andra material förblir oförändrade. Ingen personlig resurs, bild, spelkod, tjänst eller originallagring importeras.

Egen faktisk publik-app-browser använder samma frysta kamera/material med detaljen av/på och
oförändrat fast dagsljus. Väggen visar en fin detalj; det befintliga dagsljuset ger ingen synlig
skillnad på takets undersida. En separat uttryckligt diagnostisk strykljusbild verifierar det riktiga
takmaterialet, utan någon ljusändring i produkten. Oförändrade draw-/triangelantal, +1 delad karta
(65536basbyte,87380nominella byte inklusive mippar) och +2 programvarianter i den uppmätta normala
scenen; inga nya pass eller per-frameuppladdningar. [Urval, egna nativebilder, kontroller och begränsningar](verification/346/README.md).

## Fönstervind bakom innerhinder, #348

Granskad originalkälla `11995f35d32105d017be0d4efb0883b2ee8bef7f`
([original #2181](https://github.com/solwation/lunden-3d-apartment/issues/2181)), inklusive
hjälparnas första `18414a7451b072bb775dfbd8a5d898b92dffd9d0`. Bara ren
segmentkorsning, rum/cell-/vägg-/dörrskattning och neutrala OCCLUSION-värden
överförs selektivt. Originalets slutliga fönsterundantag granskas och bevaras:
**ingen extra fasadförlust genom själva det öppna fönstret**. Detta nya spår
avser bara mellanliggande modellerade innerhinder i samma bostad.

Egen publik anpassning använder verkliga RoomMap-celler, absoluta golv,
VisitUnit.walls/doors/throughSlab och dörrens fasta segmentAt(0) med live t.
Fönstrets befintliga normal anger rumssidan; högst en meter/5cm inåt söks i
befintlig rumsdata. Pannerns position ändras inte. Endast den befintliga
fönstergrenens filter/gain får nya mål var0,25s; vindbädden är kvar. En uttrycklig
konstnärlig cutoff-approximation kombinerar den redan låga vindfiltreringen med
hindrets uppskattning, utan att påstå fysisk ekvivalens till seriefilter.

L1007/L1004/L1201 har vardera sex verkliga vindfönster och omfattas. A/B/C har
inte motsvarande öppningsbara vindkonsumenter; inga läggs till. Inga generella
ljudeffekter, djurljud, playroom, personliga resurser, bilder, originalets
ljudmotor, väder/spel/tjänster eller lagring följer med. Default av/gestkontroll,
bruskälla, vegetationsvind, av/på och tysta övriga sfx bevaras.
[Exakta källhashar, numeriska app/offlinebevis och gränser](verification/348/README.md).


## Rum bakom grannfönstren, #337

Granskad publicerad originalkälla `dd7e6697d58465db68b2f3d1d61412e9b25707cb`
([original #2180](https://github.com/solwation/lunden-3d-apartment/issues/2180)). Överfört: `src/interiormap.js`
(interior mapping i det befintliga `neighborGlass`-fragmentshadern: golv, tak, väggar, möbelblock samt gardin/persienn/skir gardin/
rullgardin per fönster, deterministiskt från rutans mitt, bakat som tre vec4-attribut), `ROOM_MAP` (*guess*) i `src/config.js`,
valfritt `rooms`-argument i `paneTints`, anrop i `exterior.js` (Hus L:s grannar) och `surroundings.js` (Hus A-C:s loggia-/entréglas
samt de additiva kvällsrutorna formade som lampupplysta rum) och enhetstestet `tools/interiormaptest.mjs`.
Anpassat: publicen saknar `windowschedule.js`, så den 10 rader långa `keyRandom` (FNV-1a + mulberry32) ligger lokalt i
`interiormap.js`; kommentarer pekar på publicens egna fönsterlampor. Bakgrundsglas (`sitebackdrop`/`southbackdrop`) lämnas oförändrat
liksom `lowMemory`/mobil (ingen patch, inga attribut). Inga personliga resurser, bilder eller tjänster.
Egen browser (`tools/roommap337browser.cjs`): oförändrade draw calls/trianglar/texturer, +1 shaderprogram per vy.
[Bilder, mätvärden och gränser](verification/337/README.md).

## Höje å speglar himlen, #342

Granskad originalkälla `7e6b16b63e14bb419dfa80de3f2473c6105cbecd` ([original #2186](https://github.com/solwation/lunden-3d-apartment/issues/2186)).
Fresnelvägd himmelsreflektion, mörkare/grönare strandton och nedströms drivande närkrusningar i `riversurface.js` med `RIVER_SURFACE.sky/bank/flow`
(*guess*). Publiken saknar dygnscykel/`wetground`: egen fast himmel (bakgrund/hemisfärljus) och egen krusningsklocka (`stepRiverFlow`). Ingen ny draw,
textur eller pass. [Verifiering och bilder](verification/342/README.md).

## Orkesterkärnan v0.17.1, #365

Gemensamt underhåll med [original #2976](https://github.com/solwation/lunden-3d-apartment/issues/2976).
Den exakta [kärnversionen v0.17.1](https://github.com/solwation/dirigenten-och-orkestern/releases/tag/v0.17.1)
har källrevision `15efb27be2d46d47dc684ac7dd83a42cc43d7ef8`. Dirigenten stämmer av förälderns arbetsetikett när ett barn
slutar bearbetas och vid kökontroller. Etiketten tas bort när föräldern är ledig och
inget barn är aktivt eller väntar på integration.

## Orkesterkärnan v0.17.0, #364

Gemensamt underhåll med [original #2705](https://github.com/solwation/lunden-3d-apartment/issues/2705).
Det publika projektet hämtade den exakta kärnversionen från källprojektet; v0.16.0 ingår.
[v0.17.0, `c89a738ae9ef843ad30df524b8ff9629fca902d0`](https://github.com/solwation/dirigenten-och-orkestern/releases/tag/v0.17.0)

Dirigenten läser kärnan fram till en startmarkör och resten när en fas börjar.
Issueflow-kontrollen jämför först ändringscommiten. Kärnan har en frivillig kövakt,
som det här projektet inte använder, och en gemensam mätare för CPU-belastning och
ledigt minne som körs före varje ny tilldelning. Köordning, låg publik prioritet,
ägarskap och leverans direkt till `main` är oförändrade. Ändringen gäller de
gemensamma utvecklingsverktygen och det lokala versionslåset.

## Orkesterkärnan v0.15.5, #361

Gemensamt underhåll med [original #2538](https://github.com/solwation/lunden-3d-apartment/issues/2538).
Det publika projektet hämtade den exakta kärnversionen från källprojektet.
[v0.15.5, `8e8c6f560b07102c03d8a8e0fb7a983f9a3e3c4a`](https://github.com/solwation/dirigenten-och-orkestern/releases/tag/v0.15.5)

Städverktyget upptäcker ärendereferenser även på andra lokala grenar och skyddar
opublicerat arbete i nästlade Git-repon. Länkkontrollen hanterar kodblock i listor
och citat samt rubriker med kod, länkar och understreck. Ändringen gäller de
gemensamma utvecklingsverktygen och det lokala versionslåset.

## Orkesterkärnan v0.15.4, #358

Gemensamt underhåll med [original #2517](https://github.com/solwation/lunden-3d-apartment/issues/2517).
Kärnan är hämtad direkt från sitt neutrala källrepo: exakt release
[`80b3e276f04576a4ff128557eb4e54a5c452dff2`](https://github.com/solwation/dirigenten-och-orkestern/releases/tag/v0.15.4)
(v0.15.3 ingår). Endast `.orchestra/shared/` och lokal pin/proveniens ändras. Länkkontrollen
granskar båda målen i länkade bilder, hakparenteser i länktext, vinkelparentesmål med blanksteg
och mål med en nivå balanserade parenteser, med regressionstester. Inga regler, ingen
applikationskod, lagring, personligt innehåll eller tjänsteintegration.

## Orkesterkärnan v0.15.2, #354

Gemensamt underhåll med [original #2466](https://github.com/solwation/lunden-3d-apartment/issues/2466).
Exakt release
[`851689b7b6ecba35bf2a36a4032bf5998809019e`](https://github.com/solwation/dirigenten-och-orkestern/releases/tag/v0.15.2).
Endast `.orchestra/shared/` och lokal pin/proveniens ändras. Buggrättning: länkkontrollen
behandlar ett kodspann som bryts över radslut som ett spann, så en länk efter det granskas och
text inuti det ignoreras. Inga regler, ingen applikationskod, lagring, personligt innehåll
eller tjänsteintegration.

## Orkesterkärnan v0.15.1, #353

Gemensamt underhåll med [original #2301](https://github.com/solwation/lunden-3d-apartment/issues/2301)
(`c5e24c8f`). Kärnan är hämtad direkt från sitt neutrala källrepo, inte kopierad från
originalprojektet: exakt release
[`647b06c2964687aab93804944cd641a020fa988d`](https://github.com/solwation/dirigenten-och-orkestern/releases/tag/v0.15.1).
Endast `.orchestra/shared/` och lokal pin/proveniens ändras. Buggrättning: städskriptet
`prune-worktrees.sh --apply` raderar inte längre en submodul inuti en aktiv checkout;
länkkontrollen läser även radbrutna länkar. Inga regler, ingen applikationskod, lagring,
personligt innehåll eller tjänsteintegration. Verifiering: filvis trädidentitet mot
taggen, diff/länkar/regelkonsekvens samt `npm test` och `npm run build`.

## Orkesterkärnan v0.15.0, #343

Gemensamt underhåll med [original #2225](https://github.com/solwation/lunden-3d-apartment/issues/2225)
(`1326a2ffa6962eb0fb6ad613093a25e35c2dc7d9`). Kärnan är hämtad direkt från sitt
neutrala källrepo, inte kopierad från originalprojektet: exakt release
[`141aa62399af12b48fadd8dec38137b40d8a7be5`](https://github.com/solwation/dirigenten-och-orkestern/releases/tag/v0.15.0).
Endast `.orchestra/shared/` och lokal pin/proveniens/förtroenderad ändras. Säkerhetsrättning:
ärenden från konton utan skrivrätt väntar på betrodd acceptans (kommentar eller
`accepted`-etikett satt av betrodd aktör); agenter accepterar aldrig själva. Den publika
raden räknar ärenden som dirigenten skapar enligt hostreglerna som betrodda; här finns
ingen rapporttjänst. Ingen applikationskod, lagring, personligt innehåll eller
tjänsteintegration överförs; köregler, prioritet och timers är bevarade. Verifiering:
exakt Git-trädidentitet mot releasen (`3c7bb57f`), diff/länkar/regelkonsekvens samt
`npm test` och `npm run build`.

## Neutralt vindsus och öppna fönster, #336

Granskad originalkälla `26fa2762aa43792163904aa8721db95091b2e329`
([original #2177](https://github.com/solwation/lunden-3d-apartment/issues/2177)). Selektivt urval:
`windsound.js` kropp/band/inomhus-/fönsterparametrar och `treeNearness`, de neutrala `WIND_SOUND`-värdena,
principen med en brusloop/två filter samt de rena testfallen. Publikens `audio.js` var en tyst stub:
hela originalfilen överförs **inte**. Den nya lilla vindgrafen använder en delad procedural bruskälla,
två filter för utomhusljudet och en positionsdämpad filtergren per öppet fönster; uppdateringarna bygger inga noder.
Alla andra `sfx`-anrop förblir tysta, också djuren enligt AGENTS #235–238.

Anpassningar: styrka tas direkt från publikens `siteWind.power`, och byfasen använder exakt samma
`siteWind.time/dir` och `SITE_WIND.gust` som vegetationens shader; originalets `windsim.js`, väderkälla
samt separata byoscillation överförs inte. Bladtäckning kommer från publikens `floraMonth`/`SEASON`,
närhet från befintliga träd och inomhusdämpning från `Navigation.outdoors/below/inCore`.
`main.js` uppdaterar var 0,25 s; det redan befintliga `world.js`-anropet `sfx.wind(at)` får samma styrka.
Publikens fasta lugna bris och befintliga `?wind=power[,seconds]` är oförändrade.

En egen av/på-knapp i Hjälp börjar av varje besök, skapar AudioContext först vid tryck,
stänger av och pausar kontexten med samma knapp och sparar ingen inställning. Inga ljudfiler,
personliga resurser, djurljud, spel, originalnycklar, nätverksanrop eller tjänster överförs.
Originalets positional-falloffvärden återanvänds; alla ljudnivåer är konstnärliga antaganden.
Exakta käll-/publikhashar och urval finns i [#336:s verifiering](verification/336/README.md).

Portade funktionstester, npm test/build och eget browserpass med faktisk app/knapp/fönster och
numerisk OfflineAudioContext-verifiering redovisas där. Ljudresultatet visas som nivå-/spektrummått;
den nya kontrollen har en egen granskad bild. Ingen fysisk hörsel-/telefonprestanda påstås.
## Ponnyernas synliga andedräkt, #340

Granskad originalkälla `b0fb62601aa732a601b8bdd92ca284bc11de55eb`
([original #2188](https://github.com/solwation/lunden-3d-apartment/issues/2188)).
Endast `breathCold`/utandningsrytmen från `ponysound.js`, mjuka procedurala
punktpuffar/fade från `avatarbreath.js` och konceptet kort plym per näsborre från
`paddock.js` anpassas. Exakta hela källfilers SHA-256, numeriskt urval och undantag
finns i [selection.json](verification/340/selection.json).

Publicens `ponybreath.js` är en egen neutral pool med högst 24 punkter, utan
avatar-, ljud- eller väderberoenden. Den egna procedurala hästgeometrins
näsborrepositioner och samma huvud-/hals-/instansrotationer används i stället för
originalets riggben. Snömånadernas befintliga flagga ger källans `snowMin=0.7`;
ingen temperatur uppskattas. Sommar, kalender/default, fast middagsljus och
befintlig SiteWind lämnas kvar. En svag vinddrift är en explicit visuell gissning.

Inga ljud, originalmodeller/personliga resurser, avatarer, klappning/matning,
poäng, tjänster eller originalets lagring följer med. Befintlig attribution/licens
bevaras. Geometri/huvudshader, staket/kollision och main/season/wind är bytebevarade
utanför konsumentkopplingen, se [preservation.json](verification/340/preservation.json).

Egen faktisk publik appbrowser: granskad native 1000×650 tom/kall bild, 12 puffar,
37→38 draws och tillbaka till 37 tomt; sommar 0. Inga externa anrop, WebSockets
eller fel; syntetiska original-/oberoende lagringssentineller orörda utan åtkomst.
14 riktade Node-prov samt npm test/build gröna. +1 distinkt puffshader förväntas;
bildparets redan uppvärmda 66 program är stabila. 576 fasta attributbyte exkluderar
de högst 24 JS-puffobjekten. [Kontroller, bilder och begränsningar](verification/340/README.md).

## Orkesterkärnan v0.14.5, #335

Gemensamt underhåll med [original #2213](https://github.com/solwation/lunden-3d-apartment/issues/2213)
(`99f291b1d3296711ba2443a22944a96f881d744c`). Kärnan är hämtad direkt från sitt
neutrala källrepo, inte kopierad från originalprojektet: exakt release
[`0e7416bcb02ed5fb40ca503c8b02ac0a58d7a338`](https://github.com/solwation/dirigenten-och-orkestern/releases/tag/v0.14.5).
Endast `.orchestra/shared/` och lokal pin/proveniens ändras. Buggfix: städskriptet
behandlar inte längre en klon med bara en `git stash` som integrerad. Ingen
applikationskod, lagring, personligt innehåll eller tjänsteintegration överförs;
köregler och timers är bevarade. Verifiering: exakt Git-trädidentitet mot releasen
(`a9b72f93`), skriptets regressionstest, diff/regelkonsekvens samt `npm test` och `npm run build`.

## Solpanelernas celler och glas, #304

Granskad accepterad publicerad originalkälla `4c82da2a0cdd5fe2392a3c5eb8c3da6237952e38`
([original #2083](https://github.com/solwation/lunden-3d-apartment/issues/2083)). Bara neutrala
`solarsurface.js` (byteidentisk), deklarationen `SOLAR_SURFACE` med egen kommentar och tre
avsedda exteriorställen (import, pretiltUV, panelmaterial) överförs. Exakta granskade filhashar,
urval och egna verifierade publicbytes i [#304-verifieringen](verification/304/README.md).
Ingen annan originalconfig, bild, personlig resurs, avatar/spel-/tjänstekod eller historik hämtas.

L:s12befintliga boxar har diskreta cellmellanrum, tunna ledare och lugn glasroughness bara på
ovansidan; färgpalett/metalness, sidornas släta färg/Float32roughness, alla position/normal/index,
12tri/box, placering/lutning/lyft, takgång/kollision och batch är kvar. Detaljskalor är konstnärliga
gissningar, ingen verifierad panelmodell. A/B/C saknar konsumenten, Nordicboxar/villatakens quads
använder andra delade material och lämnas byteoförändrade. Effekten förblir mycket diskret i helvy.

Egna3nativefall, npm test157moduler/build och en egen faktisk public buildExterior-browser med
granskad native när-/hel takvy passerar. Sju originalnamnrymdssentineller orörda, noll lagringsanrop,
externa anrop och fel. Samma13/45calls och32397/85539ritade trianglar. Två cachedkartor256²/128²
tillför327680CPU/basbyte och436904nominella GPUbyte med mippar. Geometri/UVbyte och draw/pass/ljus
är oförändrade; inget per-frameupload. Ingen global FPS-/mobil-/fullappnavigationsverifiering påstås.


<a id="issue-303"></a>

## Stationära ljuskrusningar på ån, #303

Granskad accepterad publicerad originalkälla:
`c02d687594fd8c00ad1088f401c5ebd30d7222c2`
([original #2082](https://github.com/solwation/lunden-3d-apartment/issues/2082)).
Endast byteidentiska neutrala `src/riversurface.js`, namngivna `RIVER_SURFACE`-värden
med egen publik kommentar och två granskade materialwrappers/importer överförs.
Publicens tidigare config och alla andra källmoduler är bytebevarade;
[exakta urval och hashvärden](verification/303/selection.json).

Inga originalbilder, personlig data/inredning, spel-/simningskod, tjänster,
Cloudflare eller originalhistorik importeras. Befintlig attribution/licens behålls.
Publicens lokala vatten är fortsatt FrontSide, medan edge-land är DoubleSide;
originalets tvåsidiga lokala simyta importeras alltså inte. Egna färger,
vattenfall/nivåer/botten/stränder, navigering, vinter, äldre matthet och geometri
behålls. Endast vattenfärg på de två verkliga fortsättningsplanen får krusningar.

Egen faktisk buildRiverBridges + buildEdgeBackdrop-browser använder egna matchade
nativebilder och kontrollerar båda skarvar, fjärravtoning, undersida, vinter och
lagrings-/nätverksisolering. Stationär effekt: ingen tidsuniform, extraloop,
texturkarta, ny geometri/draw/pass eller per-frameuppladdning. Shaderarbete och
program redovisas uttryckligt; ingen gratis GPU-/FPS-effekt påstås.
[Egna resultat, bilder, budget och gränser](verification/303/README.md).


## Flackare södra broanslutning, #301

Granskad publicerad originalkälla `bc00a3e5b30fbacec71ec8ea76142ba9b16391eb`
([original #2079](https://github.com/solwation/lunden-3d-apartment/issues/2079)). Endast neutrala
`src/southbank.js` (byteidentisk) och deklarationen `SOUTH_BRIDGE_APPROACH` överförs; publicens
configkommentar pekar på eget #301. Inga övriga originalconfigvärden, bilder, personlig data,
spel-/simningskod, tjänster eller historik hämtas. Exakta hashvärden/urval i
[egen källbunden verifiering](verification/301/README.md).

Den gamla antagna femmetersanslutningen gav en cirka2,66m hög vägg efter broänden.
En lokal Hermite-profil z147..203,9 /halvbredd8m/fade18m förenar oflyttat brodatum−3 med
befintligt krön och sluttangent. Alla nya profilval är guess; LM-kontrollerna mäter mark och
behålls råa. A/B/C/L ligger utanför korridoren. Publicens egna bro-/botten-/vattenmått,
roadGround/refined-grid, connectPavement/trimApproach, byggnadspads och WalkSupport bevaras.

Egna12scopade nativefall, npm test/build och en egen faktisk public buildSurroundings-browser
passerar. Neutral Navigation når road/GC-mål båda håll vid gång/sprint; sju lagringssentineller
för originalnamnrymden är orörda, noll lagringsanrop/externa anrop/fel. Tre egna matchade
nativebilder öppnade och granskade. Samma43/47/41calls och10texturer; −367trianglar/−35352
geometribyte i komponenten genom befintlig adaptiv vägtriangulering. Inga nya ljus/pass eller
per-frameuppladdningar. Ingen global FPS-/mobil-/surveyverifiering påstås.


<a id="issue-300"></a>

## Smal fasadtrottoar vid Realgymnasiet, #300

Accepterad publicerad originalkälla: 3c5d527608439a40c3c68f0221cc1549eca220fc
([original #2078](https://github.com/solwation/lunden-3d-apartment/issues/2078)).
Selektivt urval: enbart det neutrala blocket roads.js:facadeWalkGeometries
(byteidentiskt, SHA256 f409afebb3d39702130d6c868c943cf346e1ba4985e247cb0fc2c5ecc35e6759), facadeWalks-parametrarna med egen publik kommentar
och helperimport/spridning i publicens befintliga walkingPaving-batch.
[Exakta källhashar, urval och bevarande](verification/300/selection.json).

Publicens source 130681301/fasadkant 3→4 styr remsan vid Realgymnasiet 20.
Bredd 1.1 m, lift 0.028 m och gavelreturer är uttryckligt guess, inte uppmätta.
Båda ändar ansluter till befintlig trottoar; hus/vägar/entréer/korsningar/gångstöd
och tidigare A/B/C/L/HepCat-data är kvar. Befintliga egna sydjoin-/markrefinement-/
bro-/gåstödsimplementationer är bytebevarade. Bara Sankt Lars-asfalt täcks lokalt;
övriga körvägar klipps som tidigare.

Inga originalfoton/rapportbilder, personliga resurser, gameplay, tjänster,
Cloudflare, annan originalconfig eller originalhistorik kopieras. Befintlig
attribution/licens behålls. Egen publik komponentbrowser med faktisk
Realgymnasiet 20-backdrop visar nära/normal/båda gavlar/snö; fem egna granskade,
nativeaspekta bildpar. 0 externa anrop/Storagecalls, sentinels oförändrade.
+56064 attributbyte/+584 trianglar, inga nya draws/texturer/material/meshes/ljus/pass.
npm test (156 moduler) och npm run build (fcf9a0ba382b4010a052bbad) passerar.
[Kontroller, bildpar, budget och begränsningar](verification/300/README.md).


## Diskret betongyta på åbroarna, #298

Granskad publicerad originalkälla:
`bcbfbf27db9bd5785c36ec9845c915103f8ef5b9`
([original #2076](https://github.com/solwation/lunden-3d-apartment/issues/2076)).
Endast `src/bridgeconcrete.js` (byteidentisk hjälpare), exakt `BRIDGE_CONCRETE` och
byggarens import-, betong-UV- och materialrader överförs. Originalkällans helper-SHA256:
`d0d939e319bd861e0c30a36b7b81cfd845caa25331436ebf4000ff71471cf548`.
Granskade hela originalfiler: `src/config.js`
`374c2cd734ea05cb22ec1a17cf6de73fd549acbd936ba346518058dca0b8aed1`,
`src/riverbridge.js`
`c1b4ed0224449182fe1965783cec7d228f9f55ddc6c7b1854e0f8a95153ef3a8`.
Hashar och exakt urval är redovisade i [egen verifiering](verification/298/README.md).

En delad 128×128 linjär RGBA-karta ger låg betongporstruktur i R och en smal
matthetsmultiplikator i G. Befintliga UV projiceras i lokala meter före brorotation.
Granitkantstenarnas konstant-UV pekar på en flat del av samma karta, så reliefen är
noll och ursprunglig roughness 0,95/kulör behålls. Båda road/GC-varianterna omfattas;
A/B/C/L:s byggnadsytor omfattas inte. Materialvärden är konstnärliga antaganden.

Publicens egna botten-/pelarmått, vattenbarriär, approachGround/trimApproach-hooks,
broregister och queries bevaras; inga originalpoolmått, simning, spel-/tjänstekod,
personliga resurser, full konfiguration eller historik importeras. Inga nya externa
anrop, lagringsnycklar, ljus/pass eller per-frameuppladdningar. Geometri/buffertantal
och fyra ritanrop behålls; en textur tillkommer: 65 536 CPU-byte och 87 380 nominella
GPU-byte inklusive mippar, drivrutin oräknad. Standard bump/roughness ger fragmentarbete.
Ingen FPS-förbättring eller kraftig bildskillnad påstås: yteffekten är mycket subtil.

Egen kontroll: `npm test`, `npm run build`, 13 riktade geometri-/bro-/underpassfall och
en avgränsad browserkörning av riktiga publika `buildRiverBridges` med egna oförminskade
när-/gång-/helbilder och sourcehashar. Komponentfixturen använder produktionsformeln
för approachGround men default identity för trimApproach; stora surroundings-ytans
pavementjoin och fullvärld/navigation ingår inte. README är publicens ändringsnotis.

## Målad träyta på skärmväggar, #297

Selektivt granskad, publicerad originalkälla:
`a95e1719379f73593c0b6e7ffeb8bfd3d9626484`
([original #2075](https://github.com/solwation/lunden-3d-apartment/issues/2075));
publicerad produkt `e3aa442f364f4611b4c4bbf2d13448f555b66c4e`; dess källhashar i `docs/verification/297/source.json` är verifierade mot den commiten (#332).
Urval: enbart neutrala `screenwallsurface.js`, dess tre Node-kontrakt,
`SCREEN_WALL_SURFACE`, färgfibrernas rader i publicens egen `screenwall.js`
och ett materialanrop/import i `World.M.fence`. Hjälparen är byteidentisk med
källan bortsett från ärendekommentaren.

Publicens eget seed214, alla basfärger, bräd-/rammått, RNG-ordning och
`screenWallParts`-geometri/UV är bevarade. Böjda och delvis förgrenade fina fibrer
ersätter de raka färgränderna. En delad linjär 256×512 RGBA8-karta ger låg
fogrelief i R och matt variation i G. Ram/stolpar använder den befintliga plana
UV-remsan. Relief ≈0,595mm och ytsträvhet ≈0,85 på brädor/ram, 0,96 i fogar är
konstnärliga antaganden, inte uppmätt utförande. Alla tidigare configbytes utanför
det namngivna blocket och hela `exterior.js` är exakt bevarade.

Ingen övrig originalconfig, historik, bild, personlig resurs/inredning, namn,
gameplay, tjänst, lagring eller Cloudflare kopieras. Inga nya beroenden eller
externa resurser; befintlig attribution/licens gäller. Public saknar originalets
opaqueRects-system: det importeras inte. Dess egna kollisionssegment, takterrasser,
materialkonsumenter och nät-/lagringsgränser bevaras. Hus A/B/C saknar konsumenter
av den här byggaren; ingen huslayout ändras. Ingen separat publik besökarändringslogg
finns; README beskriver förbättringen.

Tillägg: exakt en cachekarta, 524288 basbyte / 699052 byte med samtliga mippar.
Ingen ny geometri, draw, pass, lampa eller texturuppladdning per bildruta;
Standard-shaderns bump-/roughnesssampling ökar fragmentarbetet. Egen publik
verifiering: tre deterministiska yt-/maskkontrakt, exakt config-/World-/geometribevarande,
`npm test` (154 moduler), `npm run build` samt en egen browser med riktiga publika
mark- och takterrasskonsumenter i matchade när-/normalvyer. Noll fel, externa anrop
eller lagringsanrop; alla geometridata/kollisioner och per-vy ritanrop/trianglar lika.
Inga originalbilder används. [Egna bilder, exakta källhashar, budget och begränsningar](verification/297/README.md).

## Näckrosor med mjuka former, #295

Granskad, publicerad originalkälla: `75a21fdbe599186d738ab414b88e4b4c2c8cd4f0`
([original #2073](https://github.com/solwation/lunden-3d-apartment/issues/2073)).
Urval: enbart `lilyPadGeometry` (här `lilyGeometry`), `lilyPetalGeometry`,
`flowerGeometry` och formkonstanterna `LILY_SURFACE`. Bladen får låg kupning och tunna
radiala nerver; de befintliga åtta + sex kronbladen blir rundade och överlappar.
Originalets granskade hela `src/riverfloraview.js` har SHA-256
`1354410306c12a8310c3b136e569a6691d06d5885e9a0871cee4dbd48b19d366` och
`src/config.js` har `3cb371ea536db94f81a040dd9df31d501e44a30775be3b502b1166ecb38569c3`.

Publicens hela klass `RiverLilies` är byteidentisk med basen
`49af0d2c85eb75f7a45987481c3527c1b93981d9`: den behåller egen vattenlinjeplacering,
likformig radieskalning, årstider, räckvidd, två batcher och inga stjälkar. Den använder
inte originalets djupskalning. Därför är publik `cup` 0,025 och `veinHeight` 0,0025:
bladkanten höjs bara 2,75–5 mm ovan befintligt 12 mm vattenlyft. Art/form är fortsatt
konstnärliga antaganden. Alla färgkonstanter, radier och matrisplaceringar behålls.
Inga stenar, bottenväxter, stjälkar, simning, spelkod, originaltjänster, lagring,
Cloudflare eller personliga resurser förs över. Inga nya nätanrop eller beroenden.

Egen publik kontroll: `npm test`, `npm run build`, sju geometri-/placerings-/årstidstest
och en avgränsad browserkontroll av riktiga `RiverLilies` med tre jämförbara vyer.
Originalets bilder återanvänds inte. Geometriökning +29 376 råbyte, samma två ritanrop;
[egna bilder, källhashar, exakta budgetar och begränsningar](verification/295/README.md).
Ingen separat publik besökarändringslogg finns; README beskriver förbättringen.

## Små stenkorn i den lokala asfalten, #294

Selektiv originalkälla `a6bc5b371e52e8bf4d8cba500bcd2790ab9a8858`
([original #2072](https://github.com/solwation/lunden-3d-apartment/issues/2072));
publicerat kod-/bildpaket `f825773e60e33a7d8af2ba914336d61707ec0a5b`.
Endast neutrala `asphaltsurface.js`, dess tre material-/UV-/säsongstest,
`ASPHALT_SURFACE` och anropet för publicens egen `walkingRoad` överförs.
Helper och Node-test är byteidentiska med vald källa. Befintliga publika
`seasons.js`/`vertexcompile.js` ger redan de nödvändiga API:erna och ändras inte.
Inga originalplaner, bilder, personlig data, möbler, gameplay, lagring, tjänster,
Cloudflare, changelog eller historik kopieras. Befintlig attribution/licens gäller.

Publicens lokala asfalt behåller baspaletten `COLORS.asphalt`; delade deterministiska
korn färgas kring den. Två 512² RGBA-kartor ger sRGB-färg och linjär packad höjd (R)/
absolut roughness (G). UV är vägens X/Z-meter, samma 1,6 m repeat över remsor/fillets.
Ungefär 7 mm korn, 0,45 mm bump, roughness 0,69–0,88 och två svaga metriska sinustermer
med ±3,5% färgvariation är visuella antaganden, inte uppmätt slitning, lagning eller skada.
Trilinjära mippar/anisotropi 4 dämpar korn på håll. Fragmenthooken behåller native vertex-
policy, bounds och skugggeometri. Originalets övriga vägmaterial förs inte över.

Befintlig `flat`/`registerSnow` äger fortsatt vinterfärg och färgkarta. Bara det nya
materialet tar via befintlig `registerSeasonal` bort bump/roughness och återgår till
roughness 0,7 under snö; sommar återställer exakt samma cachekartor. Bred tonvariation
ligger under `USE_MAP` och försvinner också. Ingen delad vinterfunktion ändras.
Publicens vägkoordinater, höjder, fogar, markeringar, `walkingRoad`-referens till
walkingSupport och navigering består; bro-/fjärrväg och trottoarmaterial ändras inte.

Exakt tillägg: två texturer, 2 097 152 basbyte / 2 796 200 byte med alla mipnivåer.
Befintlig UV ersätts med samma byteantal; position/normal/index är identiska. Ingen ny
geometri, draw, lampa, pass eller uppladdning per bildruta. Native bump-/roughnesssampling
och två fragmentsinusberäkningar ökar arbetet; inget FPS-påstående.
Egen verifiering: npm test/build, tre riktade Node-test + befintliga publika roadends,
en matchad faktisk publik vägbyggare vid närvy/gånghöjd/avstånd/vinter/återställd sommar,
budget och nät-/lagringsisolering. [Egna granskade bilder, källhashar och gränser](verification/294/README.md).

## Grunda kakelfogar och mattare fogytor, #292

Selektiv exakt källa `0fd6db633ed861c1f8cf3d1f1829630b3b5963df`
([original #2070](https://github.com/solwation/lunden-3d-apartment/issues/2070));
produktkoden börjar i `d37b0be271ed7cb4dddd89167b524eaba4660b37`.
Endast den neutrala `tilesurface.js`, dess tre strukturella tester, `TILE_SURFACE`
och materialanropen i publicens egna interior/standardinterior överförs. Hjälpare och
Node-test är byteidentiska med vald källa; inga originalfärger, planfiler, inredningsval,
bilder, changelog, historik, personliga resurser, gameplay, lagring eller tjänster kopieras.
Befintlig källattribution och licens gäller. README är publicens ändringsnotis.

Publicens sju kakelmaterial behåller sina egna parametrar: palett, platt-/fogmått,
förband, seed, marmorering, UV-repeat och nominell keramisk roughness. Färggeneratorn
flyttas till hjälparen; dess kantkorrigering ritar även fogens andra halva på motsatta
repeatkanten. Färgdata är därför avsiktligt inte byteidentiska just vid den kanten.
En extra packad linjär RGBA-karta per material ger strukturell höjd i R och absolut
roughness i G; bump/roughness delar samma karta, meterrepeat, upplösning och anisotropi.
Höjden följer bara fog/förband, aldrig färgbrus. Canvas-/DataTexture-Y är registrerade
även för halvförband. 0,8 mm bump, 1,2 mm mjuk plattkant (minst 0,75 texel) och fogroughness 0,96
är visuella antaganden, inte uppmätt materialprofil eller verifierade standardval.

Ingen geometri, kollisionsyta, öppning, fast inredning, ny lampa, pass eller uppdatering
per bildruta tillkommer. Sju extra kartor kostar 1 544 000 basbyte / 2 058 192 byte med
alla mipnivåer; StandardMaterial bump/roughness ökar fragmentarbetet, utan FPS-påstående.
L1007:s egen publika finish och L1004/L1201:s standardfinish bevaras. A/B/C använder
andra fasta byggare; inga husmått eller motsvarande byggnadsgeometrier ändras.

Egen kontroll: npm test/build, tre riktade strukturella Node-test och en matchad browser
med publicens faktiska två inredningsbyggare, delade L1004-plan och L1201:s egen plan/fit.
Nio vyer per fas, exakta geometribufferhashar, oförändrade draws/trianglar, ingen extern
trafik och orörda lagringsmarkörer. Kontrollerad produktionskomponent, inte full World
eller fysisk mobil. [Egna granskade bilder, källhashar, budget och begränsningar](verification/292/README.md).

## Trapporna i hus A/B/C går på stegen, #290

Granskad källa: `314e8d246f6049c69e3b17f1644f3bd171918cfe`
([original #2029](https://github.com/solwation/lunden-3d-apartment/issues/2029)).
Endast gånghöjden i `CoreHouse.heights` överförs: de två `out.push`-raderna (raka steg,
vinkel-/solfjäderstegen och hus C:s −1-lopp) ger nu stegets ovansida via
`treadTop(y0, s) = y0 + RISE × (⌊s⌋ + 1)` i stället för ramplinjen (upp till ~9 cm fel).
`stairY` och räcken behåller ramplinjen. Ögat jämnas redan ut i publika
`Navigation.update` (exponentiell lutning, takt 14/s), så ingen ny utjämning behövs.
Originalets avatarer/fot-IK, bilder och verktyg ingår inte.
Egen kontroll `tools/stairtread290-check.mjs` (numerisk per hus + ögonspår) och
`tools/stairtread290-view-check.mjs` (riktig Navigation i browsern):
[verifiering](verification/290/README.md).

## Mätbara lägenhetsytor i mellannivån, #289

Granskad källa: `3f7c3d0b1983bec2cde7fd44855c1c0af19744ba`
([original #1999](https://github.com/solwation/lunden-3d-apartment/issues/1999)).
Endast raycast-raden i `VisitUnit.buildMid` överförs: synliga sammanslagna Mesh-ytor
behåller native raycast, LineSegments förblir render-only. Publicens eget measureAt
och synlighetsfilter används oförändrade; originalets Measure-klass importeras inte.
Ingen geometri, detaljgräns, dörrlogik, lagring, tjänst eller spelkod ändras.
L1004/L1201 delar implementationen; A/B/C/L:s Core/CoreHouse använder inte VisitUnit.
Egen avgränsad publik browserkontroll använder exakt funktionstext ur main.js med
syntetiska provytor, före-/efterpunkter och oförändrat renderantal; npm test/build.
[Källhashar, resultat och begränsningar](verification/289/README.md).

## Besöksbara lägenheter enklare på håll, #288

Granskade källor: `f61ad598d0e6d22eee8c16fa837ebe183edcf8df`
([original #1965](https://github.com/solwation/lunden-3d-apartment/issues/1965))
och gallringsanropet från `302a3c79e15a0337d18ff351d2b75e9975984724`
([original #574](https://github.com/solwation/lunden-3d-apartment/issues/574)).
Urval: `VisitUnit.buildMid`, dess hjälpfunktioner, cull-utökning och `STANDARD.lod`.
Den publika World-byggaren anropar buildMid efter att lägenheten är färdig; main
anropar cull varje bildruta. Publik Navigation ger samma away-villkor:
`(inFootprint() && !aloft) || below`; besök i L1004/L1201 döljer inte den egna besökslägenheten.

Insidan slås ihop per material/skuggflaggor i lägenhetens koordinater. Speglade
trianglar vänds rätt; materialens egna shaderfunktioner delegeras; djupdither har
samma centrum/räckvidd. Fulla delar inom 5 m, eller 12 m med öppet/rörligt blad;
sammanslagen insida tonas bort över 24–28 m på dator, 9–12 m med lowMemory.
`?nolod` behåller de gamla två nivåerna med det nu aktiva gallringsanropet.
Avstånden är visuella antaganden.

Anpassning: public saknar originalets smådetaljgallring, VisitLights/lampwash och
interaktionskonturens materialsymbol. Dessa importeras inte; befintlig geometri
och linjer behålls även i telefonpolicyn. Inga personliga resurser, originalets
lagring, spel-/tjänstekod, teststyrning, ändringslogg eller historik förs över.
Den publika visningen har ingen separat besökarändringslogg; README beskriver ändringen.
Egen riktig appverifiering och begränsningar: [#288](verification/288/README.md).

## Pergolans ljusslingor enklare på håll, #287

Granskad källa: `b9973faab2f376983f37707390855ee8fc09612e`
([original #1968](https://github.com/solwation/lunden-3d-apartment/issues/1968)).
Urval: enbart pergoladelen i `src/courtyard.js` – lamporna blir ett sammanslaget nät per
pergola, och på dator tonar hela pergolan med `BatchLod` (#285) till oktaedrar (8 i stället
för 80 trianglar per lampa) mellan 18 och 24 m från pergolans box; tändningen går till alla
lampmaterial – och `COURTYARD.bulbLod` i `src/config.js`. Telefonläget och `?nolod`
behåller en nivå. Takterrassernas dekor och originalets ändring i `ceilingbatchgate.js`
(som gällde terrasserna) ingår inte. Ny kontroll `tools/pergolalod-check.mjs`; mätt i
[verifieringen](verification.md#pergolans-ljusslingor-enklare-på-håll-287).
## Orkesterkärnan v0.14.4, #286

Gemensamt underhåll med [original #1993](https://github.com/solwation/lunden-3d-apartment/issues/1993)
(`fc052812005bf17519dc476f465c775698fc00a4`). Kärnan är hämtad direkt från sitt
neutrala källrepo, inte kopierad från originalprojektet: exakt release
[`91156fc91cdb0e065821f27baf1cd15458a5aadf`](https://github.com/solwation/dirigenten-och-orkestern/releases/tag/v0.14.4).
Endast `.orchestra/shared/` och lokal pin/proveniens/städpolicy ändras. Plattformens
checkoutmappar ska också ignoreras och ingå i städrötterna. Ingen applikationskod,
lagring, personligt innehåll eller tjänsteintegration överförs; köregler och timers
är bevarade. Verifiering: exakt Git-trädidentitet mot releasen, relativa länkar,
diff/regelkonsekvens samt `npm test` och `npm run build`.

## Östra campus byter till lätt geometri på håll, #285

Granskad källa: `bf3002ec0cac708a2924d33927899c2f3e654ea0`
([original #1969](https://github.com/solwation/lunden-3d-apartment/issues/1969)).
Urval: `src/lod.js` som den ser ut i källcommiten – med `BatchLod` (två nivåer av ett
sammanslaget nät, tonas som helhet efter avståndet till nätets begränsningsbox) och
`centre`-läget i `patchDitherLod`/`lodDepthMaterial` som `BatchLod` bygger på (det kom
med original #1966; dess användare, andra spelares figurer, finns inte här och ingår inte);
i `src/sitebackdrop.js` byggs de tre detaljerade `east-modern*`-satserna en gång till med
`lite` (CAMPUS_LOD) som fjärrnivå, bara på dator; `SITE.east.lod` (30–42 m) i
`src/config.js`. `tools/campus-budget-counter.mjs` räknar bara närnivåerna (fjärrnivån ritas
aldrig samtidigt med den fulla utanför övergångszonen; telefonläget bygger ingen fjärrnivå).
Ny kontroll `tools/campuslod-check.mjs`. Originalets ändringslogg, bilder och HTML-prov
ingår inte. Mätt i [verifieringen](verification.md#östra-campus-byter-till-lätt-geometri-på-håll-285).

## Ditherad LOD-övergång för träd på håll, #284

Granskad källa: `af7da30696fd737fd1c1f99c715657d8d0775bfa`
([original #1958](https://github.com/solwation/lunden-3d-apartment/issues/1958)).
Urval: det delade stödet `src/lod.js` och nodtestet `tools/lodtest.mjs` oförändrade från
källcommiten; i `src/foliage.js` `makeLeafMaterial`, `lodLeafMaterial`, fjärrstammen i
`trunkGeometry(far)`, `lodBarkMaterial` och `lodFarTrunkMaterial`; trädbygget i
`src/surroundings.js` (`trees()`: varje cell behåller sitt fullständiga nät, ett fjärrnät per
sort för kronor och stammar, `InstanceLod`); `crown.userData.lod?.sync()` i
`src/seasons.js`; `FOLIAGE.lod` och `trunk.farSides` i `src/config.js`; och ett anrop
`updateInstanceLods(camera)` före varje rendering i `src/main.js`.
Övergången (Bayer 4×4-dither, komplementära nivåer, skuggor med samma fade) går mellan
46 och 54 m på dator och 30–38 m på telefon (`lowMemory`); `?nolod` ger en nivå överallt.
Originalets senare tillägg i `lod.js` (`centre` för andra spelare, #1966, och `BatchLod`
för campus, #1969) ingår inte här; `BatchLod` kommer med #285. Originalets
ändringslogg, bilder och `foliagetest.html`-ändring ingår inte (den testsidan finns inte här).
Mätt i [verifieringen](verification.md#ditherad-lod-övergång-för-träd-på-håll-284).

## Kantlinjer som mjuka skuggfogar, #283

Granskad källa: `27c217ba89c96ffd1e5291aea9fea3c2389c24d2`
([original #1957](https://github.com/solwation/lunden-3d-apartment/issues/1957)).
Urval: shaderändringen och linjematerialets blandning i `src/architectureedges.js`,
samma ändring i den lokala kopian `src/architectural-edges.js` (som behåller sin egen
djupförskjutning utan 0,4 %-termen) och gruppen `EDGE_LOOK` i `src/config.js`.
Linjerna multiplicerar det som redan är ritat (`CustomBlending`, destination × linjefaktor,
utan dimma och tonmappning): en fog blir aldrig ljusare än sin yta – i L1007:s kök gav
ytfärgen över de upplysta gröna luckorna ljusa konturer – och följer dag, natt och lampor
av sig själv. Ytfärgen ger bara fogens nyans; mörkningen tonar från 2,5 m till 45 % vid
10 m (`EDGE_LOOK`, visuella gissningar). Originalets ljusnivå-uniform från #1592
(`setEdgeLight`, `LIGHTING.edgeRef`) fanns aldrig här, så inget behövde tas bort.
Prov: nya fall i `tools/architectureedgestest.mjs` för båda byggarna. Originalets
ändringslogg, bilder och HTML-prov ingår inte. Inga nya beroenden, material, ritanrop,
trianglar eller linjer (mätt i tre vyer, se [verifieringen](verification.md#kantlinjer-som-mjuka-skuggfogar-283)).

## Näckrosor på Höje å, #282

Selektiv källa `e311a070b0278c7d4851a5f54e19e732f76d1ddc`
([original #1956](https://github.com/solwation/lunden-3d-apartment/issues/1956)).
Överfört och anpassat: näckrosdelen av de rena placeringsreglerna som `lilyLayout`,
`floraWindow` och `floraSeason` i `src/riverflora.js` med nodtestet
`src/riverflora.test.mjs`, blad- och blomgeometrin samt en egen klass `RiverLilies` i
`src/riverfloraview.js`, gruppen `RIVER_FLORA` (bara `lilies`) i `src/config.js` och en
kroklinje i `src/main.js`: `riverLilies?.update(camera.position, navigation.below, floraMonth)`.
`?noflora` följer publicens `debugParams`-mönster. Scenen är sommar om inte `?month=`
anger annat, så bladen syns maj–september och blommorna juni–augusti enligt den månaden.

Beroenden granskade mot publicens kod: `driftRiver()` (mittlinje, vattenlinje, pelarhinder)
och `driftHash` finns redan från #280; inga nya exporter eller ådata behövdes. Originalets
`swimBedY`/`swimWater` används inte: bladen läggs på vattenlinjen inom den öppna fåran och
kontrolleras mot den ritade marken i `tools/riverflora-check.mjs`.

Bortvalt: stenar och vattenväxter på botten, näckrosornas stjälkar och växternas vajande
shader (syns bara för en dykare), simning, dykning och all annan spelinteraktion,
originalets `tools/riverfloratest.cjs` med testkit/spelarstyrning, changelog och historik.
Art, antal, storlek och färg är visuella antaganden (*guess*).

Högst två extra ritanrop inom 80 m från åns mittlinje och inget längre bort eller under
november–april: två instansierade nät (ursprunglig form: blad 14 trianglar, blomma 50; uppdaterad i #295), ingen textur,
inget ljus, ingen skugga, ingen nedladdad resurs. Ingen lagring eller nätverksåtkomst.

## Drivande fläckar på Höje å, #280

Selektiv källa `661ba70f06c0faac9fb6768a32877d42c44fc147`
([original #1952](https://github.com/solwation/lunden-3d-apartment/issues/1952)).
Överfört och anpassat: de rena reglerna `src/riverdrift.js` med nodtestet
`src/riverdrift.test.mjs`, ytdelen `RiverDriftSurface` med `driftRiver`/`dotTexture`
i `src/riverdriftview.js`, gruppen `RIVER_DRIFT` i `src/config.js` och en egen
kroklinje i `src/main.js`: `riverDrift?.update(dt, camera.position, navigation.below)`.
`?nodrift` följer publicens befintliga `debugParams`-mönster.

Beroenden granskade mot publicens kod: `SITE.river` (`upstream.boundary`, `widths`,
`path`, `downstream.path`), `riverPath`, `waterYAt` och `pierBoxes` i
`src/riverbridge.js` finns redan med samma form; inga nya exporter eller ådata behövdes.
Farten är literalen 0,35 m/s i stället för originalets simström; fart, antal, storlek,
färg, kantmarginal och pelaravstånd är fortsatt visuella antaganden (*guess*).

Bortvalt: `RiverDriftUnder` och `RIVER_DRIFT.under` (undervattensdelen), hjälparen
`driftDepth`, simning, dykning, musslor, fiskmatning, haj och all annan spelinteraktion,
originalets `tools/riverdrifttest.cjs` med testkit/spelarstyrning samt lagring,
Cloudflare/tjänster, changelog och historik. Publicen har ingen besökarchangelog.

Högst ett extra ritanrop inom 75 m från åns mittlinje och inget längre bort: ett nät
med 300 platta fyrhörningar (600 trianglar), en genererad 32 px-textur, inget ljus,
ingen skugga och ingen nedladdad resurs. Ingen lagring eller nätverksåtkomst.
Befintlig attribution och Three.js MIT-licens bevaras; inga nya externa licenser.
[Egna bilder, uppmätta värden och begränsningar](verification/280/README.md).

## Sex passiva åfiskformer i en instansbatch, #274

Selektiv neutral livekälla `8743e7d07e6a2e6b743710f27bd06d6027bd287d` (original #1922).
Endast `fishsurface.js` och relevanta generiska anatomi-/formdata anpassas till egna
`riverfishsurface`/`riverfishmodel` och publicens befintliga instansrenderer. Fem packade
artmål, basposition/okt-normal och art/fas ger 14 aktiva attributplatser av uppmätta 16.
Alla sex liveytors buffertar är källidentiska före normalisering/kvantisering;
nuvarande 18 fiskar/6 arter, mått/färger/seed/rörelse/ringar/vatten och 45 m-gate består.

En fiskbatch och en ringbatch består: publicens befintliga `forceSinglePass=true`
ger en transparent fiskpass plus en ringpass, före och efter. Originalets två
fiskpass är inte importerade och ingen passbesparing påstås. Fiskens 433 trianglar
blir 411; hela unika retainedunionen inklusive artmål och fisk/ring-instansdata
blir 26 979 B från 20 370 B, under låsta 30 555 B. Befintliga två material består; inga
texturer, ljus eller externa modellassets tillkommer. Ingen per-framegeometri byggs.

Bortvalt: originalets hela RiverFish/config/targetshader, GLB/loader, fångad/hållen/
kokt fisk, ghost, haj, fiske/poäng/ljud/personresurser, pärm/cache, lagring,
Cloudflare/tjänster och historik. Den egna avgränsade materialpatchen väljer art,
billig flex och dess normal inom befintlig batching/ytpolicy. Befintlig attribution
och Three.js MIT-licens bevaras; inga nya externa licenser.
[Egna hela arter, faktisk publik vatten-/uppstigningsvy, resurser och kontroller](verification/274/README.md).

## Sammanhängande neutrala gräsandsytor, #270

Selektiv originalkälla `a963287ffaacad8fa405f91c086752255aefcb2d` (#1921).
Enbart de neutrala loftytorna för kropp/hals/huvud/näbb, låga vingar/stjärt,
simfötter och vertexfärgad könsdräkt anpassas till publicens egen `duckModel`.
Nya visuella antaganden och tätheter ligger i `DUCK_SURFACE`; gamla `DUCKS`,
fyra anonyma ankor, passiva par/seed/mark/vatten/gång/pussankare och culling är orörda.
Originalets rigg/skin/mixer, GLB/loader, pärm/cache (#1931), spelinteraktion,
ljud, namn/bilder, lagring och Cloudflare/tjänster/historik är bortvalda.

Fyra kroppar är fortsatt fyra draws med två delade könsgeometrier/ett material.
#266:s historiska 3 712 trianglar blir 5 248 (+1 536); unionen av kvarhållna rågeometribuffertar
är 68 592 B (tidigare 67 512 B, +1 080 B/1,60 %). Exakta befintliga Float32-näbbankare består.
Inga nya assets, texturer eller ljus tillkommer. Befintlig källattribution och
Three.js MIT-licens i THIRD_PARTY_LICENSES.txt bevaras; inga nya externa licenser.
[Egna hela former, faktisk å-/land-/kontakt-/returvy, kostnader och isolering](verification/270/README.md).

## Neutral sammanhängande kattform, #268

Selektiv källa `8e226fa183ade3ccc1bfb638427bc75e2120d7b6`
([original #1918](https://github.com/solwation/lunden-3d-apartment/issues/1918)),
`src/catmodel.js` och `CAT_SURFACE` i `src/config.js`. Bara generiska kropps-/huvud-/
mulprofiler, plattare ögon, kurvade öron och smalare ben anpassas till publicens
`catpuppet`/`mergedRig`. Publika posepivoter och huvudskala behålls; bib-/blazebollar
är dolda på den befintliga enfärgade pälsen. Nosens källbundna ankare följer den
grundare mulen, medan kontaktens 6 mm radie och passiva sociala förlopp består.

Inga originalprofiler, namn, GLB/loader, foton, metadata, gameplay eller tjänster
överförs. Tolv färger/seeds, rutter, tider och 7/32/18-meters-/vinter-/nocatsgränser
är oförändrade. En draw per katt består; varje faktisk near/sit/walk-geometri är
nu 2 728 tri/294 624 råbyte (förr 2 040/220 320), inom det låsta 1,5×taket.
Detta ersätter de äldre kattavsnittens geometribudget, inte deras daterade resultat.
Geometrikällor cachelagras, men poser/renderbatcher förblir publicens egna.
Källhänvisningar bevaras; ingen extern modell eller ny tredjepartslicens tillkommer.
Befintlig Three.js r170/MIT och dess medföljande licenstext består.
[Egna hela/vanliga vyer, verkliga kostnader och begränsningar](verification/268/README.md).

## Laststyrd aktiv agentkapacitet, #273

Selektiv lokal instruktionskälla `f464576038ded33b6ca8919c5ebb4699db7fcab5`
([original #1935](https://github.com/solwation/lunden-3d-apartment/issues/1935)).
Bara värdens aktiva kapacitetsregel förs över: dirigenten räknar aktiv root,
implementerare, hjälpare och granskare, bedömer faktisk runtime, CPU/minne/swap,
APItryck och browser-/integrationskö, och skalar autonomt upp eller ned.
Färdiga integration-ready-överlämningar och föräldrasammanfattningar tar ingen
aktiv slot. En integrator, serialiserad dyr browser och ordinarie prioritet/
ägarregler består. Fyra runtimeslots är ett exempel, inte ett permanent tak.

Den granskade gemensamma releaseimporten och chatt-/köautostart följer separat
#272; denna ändring patchar inte shared, version eller proveniens. Ingen
originalappkod, rapporttjänst, personlig data, gameplay eller lagring importeras.
Befintlig instruktionsattribution består; ingen ny resurs eller licens tillkommer.
[Scenarier, diff-/länkkontroll och avgränsning](verification/273/README.md).

## Tydligare generiska gräsänder, #266

Selektiv originalkälla `2482f29e1e624e9948b6055e4efdc1a0328569e0` (#1909).
Enbart mindre ögon, avsmalnande låg svans, hoplagda vingar/vingspegel, korta ben
samt hanens vita halsring/bruna bröst anpassas till publikens procedurala duckModel.
Hona/hane, exakta näbbmått och passiv social gång/simning består; inga GLB, personliga
resurser, spelinteraktioner, ljud, lagring eller tjänster importeras. Fyra kroppars
budget är nu3712tri (tidigare2560), fortfarande fyra draws/två könsgeometrier/ett material.
Detta ersätter #244:s historiska lika-topologi/2560-beskrivning, inte dess beteende.
[Egna hela bilder, riktig publik scen och kontroller](verification/266/README.md).

## Princip

`lunden-3d-apartment` är källan till gemensamma förbättringar. `kvarteret-lunden` behåller en ren historik och ett mindre innehåll. Originalets ändringar ska föras över löpande efter granskning, inte genom en blind merge eller en automatisk kopiering av hela projektet.

En GitHub-fork skulle inte heller uppdatera sig själv. Fördelen med denna struktur är att vi kan återanvända relevanta förbättringar utan att publicera originalets personliga historik här.

## Orkesterinstruktioner v0.12.0, #265

Den gemensamma kärnan importeras direkt från den officiella stabila releasen v0.12.0,
`9e7c6e388df0ebdd25c0ba76d3debc73de3c41fa`, med publicens egen squashsubtree och
bevarade mergeföräldrar/trailers. Motsvarande originalunderhåll spåras i
[original #1904](https://github.com/solwation/lunden-3d-apartment/issues/1904).
Hela diffen från v0.11.2 `6151b2e887ce4587285271708affc07af09fddb6` är granskad:
generella bildhostingsexempel, HTTPS/Markdown med bild i eget stycke samt en valfri
expertpanel vid avslut. Hostingsexemplen ändrar inte värdens befintliga bildpolicy
eller behörighet; alternativa resursgrenar införs inte. Panelen blir inget nytt krav.

Vid införandet av v0.12.0 bestod original före public, public low, ägarskap,
det dåvarande tvåarbetartaket, timers och publicerings-/stängningsgrindar.
Kapaciteten ersätts senare av [#273:s laststyrda regel](../.orchestra/project.md#dynamic-active-capacity). Ingen originalappkod, personlig historik,
lagring, gameplay eller tjänst kopieras. Dokumentarbete utan produktbild eller
spelarnyhet; [källor, kontroller och begränsningar](verification/265/README.md).

## Unik uppdateringsadress vid versionsomladdning, #258

Källa: `d01728d6c77bb6896c1488c5ef54589d985a974b`
([original #1878](https://github.com/solwation/lunden-3d-apartment/issues/1878)).
När en ny version laddas om via `src/updates.js` förses navigations-URL:en med en
unik `_update`-parameter utöver `?v=<version>`. Webbläsarens och CDN:ens HTTP-dokumentcache
(`max-age=600`) förbigås därmed vid sidomladdningen, så att ett äldre cachat HTML-skal inte
återanvänds. Publicens befintliga HTML-tillgänglighetskontroll och builtAt-skydd behålls.
Ingen originalappkod, personlig historik, gameplay, lagringsnycklar eller tjänster importeras.

## Normalriktning före bytepackning, #256

Selektiv källa: `0f6ecb6a2acbb6c28d912471d3ff3e42d356820b`
([original #1875](https://github.com/solwation/lunden-3d-apartment/issues/1875)).
Endast normalisering av icke-nollvektorer före Int8×4-konvertering samt precisionskommentaren
förs över till publicens befintliga `packNormals` i `src/lowmemory.js`. Nollnormaler,
delning, undantag, positions-/UV-/indexdata och 4 byte per vertex behålls.
Ingen ny biblioteksversion eller beroendekedja införs.

Publicens `freeSceneGeometryCopies` hade då **inget produktionsanrop** (sedan #378 anropas den, och telefoner packar normalerna). Detta var förebyggande
underhåll av hjälpfunktionen; global packning aktiveras inte. De anonyma katternas
befintliga `mergedRig` normaliserar redan sina normaler. Direkta prov använder endast
generiska vektorer och den egna anonyma kattproducenten, utan originalets modeller eller
bilder. Aktuell publik scen påstås inte få ny ljussättning eller prestandavinst.

Egna lågminnesbilder, bygge med fasta versionsvärden, nät-/lagringsmarkörer, nativeprov,
`npm test` och `npm run build` redovisas i [verifieringen](verification/256/README.md).
Originalets personliga resurser, gameplay, changelog, historik och tjänster har inte importerats.

## Kortare orkesterinstruktioner och rättad länkkontroll, #257

Den gemensamma kärnan importeras direkt från den officiella releasen v0.8.2,
`5a67f022cea5ec2a81fcadb99b727d9f3482e26a`, med publicens egen squashsubtree
och bevarade mergeföräldrar/trailers. Motsvarande originalunderhåll spåras i
[original #1877](https://github.com/solwation/lunden-3d-apartment/issues/1877);
ingen originalappkod, personlig historik, gameplay, lagring eller tjänst kopieras.

Hela diffen från v0.8.1 `264e867d17b4f938b09cdb01794025e7b0113c5d` är granskad.
Den kortar upprepade instruktioner med länkar till auktoritativa avsnitt, skiljer
sessionsläsning från fasläsning och rättar länkkontrollen för nästlade kodstaket,
infotext på avslut och kolliderande rubrikankare. Tio regressionstester följer med.
Projektets köordning, låga publicprioritet, ägarskap, timers, bildkrav och
publiceringsgrindar består; ingen migrering eller ny behörighet införs.
[Avgränsade kontroller och dokumentundantag](verification/257/README.md).

## Orkester v0.8.0 och integrationsväntan, #251

Granskad gemensam källa: `solwation/dirigenten-och-orkestern` v0.8.0,
`6ee6dd23ed85e5a91641d1939d553e4f789027d4`, importerad direkt som squashsubtree
med bevarad mergeancestry. Motsvarande originalinförande är
[original #1861](https://github.com/solwation/lunden-3d-apartment/issues/1861),
levererad instruktion `6378fa67` och avslut `c98270bb`.
Publics egna hostinstruktioner har anpassats för bevarad integrationsägare, separat
väntkö utan aktiv kapacitet samt korrigering/återhämtning. Ingen originalappkod,
personligt innehåll, historik, lagring, gameplay eller tjänst har kopierats.
Den medföljande ikonflytten ingår endast i den gemensamma instruktionsträdet.
[Avgränsade kontroller och begränsningar](verification/251/README.md).

## Snabbare kantlinjeberäkning, #254

Selektiv källa `b01c076c0e607cf2dbd8b5977cdf33b921d22f89`
([original #1871](https://github.com/solwation/lunden-3d-apartment/issues/1871)).
Endast den MIT-licensierade `src/vendor/three/EdgesGeometry.js` från Three.js r187
samt licensen återanvänds. Importbytet anpassas i publicens båda egna moduler
`architectureedges.js` (hus/interiör) och `architectural-edges.js` (garage/kärnhus).
Det nya Map-uppslaget behåller kantordning, trösklar och geometri exakt. Renderer
förblir Three.js 0.170.0/WebGL; detta aktiverar inte meshlets eller automatisk LOD.
Ta bort den lokala hjälparen efter en verifierad r187+-uppgradering.

Licensen läggs också i den publicerade `THIRD_PARTY_LICENSES.txt` så att den följer
med bundlad kod. Inga originalbilder, personliga resurser, spelmoment, lagring eller
externa tjänster har kopierats. Egna komponent-/browserprov jämför verklig publik
bygggeometri mot r170, med originalets lagringsnycklar som orörda kontrollvärden.
[Egna resultatbilder, mätgränser och verifiering](verification/254/README.md).

## Första importen

1. Välj och dokumentera ett exakt commit-SHA i originalet.
2. Importera endast granskad kod och resurser för området, byggnaderna, fast inredning och visningens styrning. Kontrollera även transienta beroenden och innehåll i fasta skåp.
3. Dokumentera ursprungliga filvägar och nödvändiga anpassningar. Behåll tillämpliga licenser och källhänvisningar.
4. Kontrollera i webbläsare att visningen fungerar utan originalets data, spelmoment och Cloudflare. Granska även publiceringspaketet.
5. Registrera importerad version och verifiering i denna fil.

Första granskade importen utgår från `c079371f6782225e29e9dac51518c509ed8c37e6` i originalet. Världsbyggaren, fast inredning, navigation, garage/trapphus och hjälpfunktioner har anpassats. `data/plan.json` är det geometriska underlaget. Inga personliga bild-, ljud- eller fontresurser har importerats.

`src/world.js` bygger arkitekturen; `src/interior.js` och `src/standardinterior.js` bygger enbart fast inredning. `src/navigation.js` är anpassad från originalets förflyttning. `src/config.js` är ett beskuret arkitektururval. `src/patio.js` innehåller enbart markmaterial. Garage och trapphus har separata `architectural-settings.js`, `architectural-edges.js` och `fixed-racks.js` för fasta byggdelar.

Nästa import ska granskas mot dessa anpassningar. Ersätt inte nedströmsfilerna med originalets fullständiga versioner.

## Löpande uppdateringar

```sh
git remote add upstream https://github.com/solwation/lunden-3d-apartment.git
# Behövs bara en gång per lokal klon.
git fetch upstream main
git log --oneline <senast-granskade-original-SHA>..upstream/main
git show <original-SHA> -- <relevanta-filer>
```

- Bedöm förbättringar av geometri, fasader, trappor, dörrar, fast inredning, rendering, prestanda, navigation och mobilstöd för överföring.
- För över enbart relevanta delar. Anpassa blandade commits; kopiera inte automatiskt `main.js`, `config.js`, `interior.js` eller hela resurskataloger.
- Ta aldrig med Cloudflare-konfiguration, Workers, WebSocket-tjänster, originalets delade data, personliga resurser eller spelinslag. Granska nya beroenden och nätverksanrop.
- Verifiera berörda funktioner i webbläsare och att originalets lokala lagring inte används eller ändras. Två GitHub Pages-projekt under samma värd delar origin.
- Ange originalets commit-SHA i importens commitmeddelande och uppdatera registret nedan. Skilj mellan senast granskad commit och faktiskt importerade ändringar.

Automatisk publicering till GitHub Pages är aktiverad vid varje push till detta repos `main`, efter godkända tester och bygge. Automatisk import från originalet är inte konfigurerad. Om uppdateringarna blir frekventa kan gemensam arkitektur och navigation brytas ut till en delad komponent, med en separat ändring och verifiering i båda projekten.

## Lägsta prioritet för portningar, #109 (historisk regel, ersatt av #252)

Granskad källa: original `9a2dac315d328ca47dedbebe521bf5415ce0ffa4`
([originalärende #1422](https://github.com/solwation/lunden-3d-apartment/issues/1422)).
Enbart användarens arbetsflödesregel i `CLAUDE.md` och `.claude/commands/orkester.md`
har anpassats. Överföringar hit, även buggfixar och deras implementations-, test- och
stödärenden, ska alltid ha `priority: low` om användaren inte uttryckligen anger annat.
Originalets prioritet höjer inte portningen. Regeln tillämpas vid skapande och köval,
med bevarat ägarskap, beroenden och föräldratak. Den historiska avgränsningen till portningar ersätts av #252 nedan:
alla publika ärenden har nu låg prioritet. Befintliga öppna portningar har granskats
och sänkts; ingen appkod, resurs, lagring, spelmekanik eller tjänst har importerats.
Verifiering: granskad dokumentdiff, `git diff --check`, `npm test` och `npm run build`.

## Sammanhängande asfalt vid hållplatsen, #110

Importerad från `1c03dca9a42567a8cbcb1f749535e789175fb7fb` (original #1417): `busStopApron` i `src/busstopgeo.js`, dess selektiva koppling i `src/southbackdrop.js` och tre tester i `tools/busstopgeotest.mjs`. Gräsbandet mellan hållplatsens kerb och de tre bussvägarna (`95035967`, `189432572`, `36918923`) fylls med asfalt; utbredningen mellan kartlagda element är ett visuellt antagande. Plattform, kerb och kollision är oförändrade. Originalets paddock-, spel- och dokumentändringar har inte importerats.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` och Chromium-bilder (dator och mobil) mot hållplatsen.

## Register

- Senast granskade originalversion: `212dd610` (enbart trädkronornas fjärrlober #193); tidigare `e649a763` + `d46872fc` (enbart omförsök och stalldetektor för startimporten #170); tidigare `397ce2652aca30e7a2787dbb48a3b227741ae98e` (enbart hållplatsens plattform/taktila ytpartition #113); tidigare `a0c66ef68ee78dcae68f5c3dd0aeb1a5d7bd59bc` + `9eb4ccfadfdf0ffd26ae7a20dfc1e3e50c22d1b8` (enbart bank/GC-anslutning och generisk triangelkrok #99); tidigare `1c03dca9a42567a8cbcb1f749535e789175fb7fb` (enbart hållplatsasfalt #110); tidigare `9a2dac315d328ca47dedbebe521bf5415ce0ffa4` (enbart prioriteringsregeln #109); tidigare `03d4c5201004540769c51cf62b7272f0a2c3caaf` + `662f1030389006d785a633352f5856f06e11fd21` (enbart GLO/markstöd #105); tidigare `15f9b00569e194bfcc4382fa66955b974dbcc134` (enbart neutral vägbelysning#96); tidigare `90d1632c17fa66ceb0e29e99c65c145fac2fa0aa` (enbart neutral täckgeometri/säsong#103); tidigare `bcd8c24655cf87244df9b8d405db678c8e94b6c2` (enbart placering av vindskydd/vattenho#102); tidigare `e6f5ce4e20b319e864e42be487820ffb09319171` (enbart parkbelysning#95); tidigare `ba5db2f9ad167ee69c68a5be85b209e5c6c5a648` (enbart de rena prestandadelarna för#94); tidigare `24e72f89` + `8cd6788` (för #92); tidigare `f2330dde`, `53c46cd8`, `350c5196`, `0a934ac2` (för #81); tidigare `937ac17e` (för #80); tidigare `d884dbb9` + `b61bf377` (för #79); tidigare `90a1f669` + `2fa7e79c` (för #76); tidigare `778e174b` (för #69); tidigare `bfa0bc75` (för #68); tidigare `fd6c9f74` + `f76c7cc9` (för #67); tidigare `af78fcf2` (för #64); tidigare `dd9927ef` (för #65); tidigare `49e897d` (för #60); tidigare `e749b076` (för #59); tidigare `df3ad2c` (för #58); tidigare `1e6b988` (för #20; mobilstyrningen `82fde3f` för #31; övriga områden enligt respektive avsnitt).
- Importerade ändringar: första rensade arkitekturimporten; se filkartan ovan. Verifiering beskrivs i README och docs/verification.md.


## Skolmuren och växthuset är solida från marken, #146

Importerad från `bfc4ed380078c411b7a78eaabe9a8be1e6bf0c39` (original #1542): `farSegments()` i `src/farwalk.js` får skolmurens (`SITE.school.wall`, x −26…30, z −32,15, tjocklek 0,3 m) och växthusets (`SITE.school.greenhouse`) rektanglar, eftersom `surroundings.js` ritar dem utanför `WALK`-väggen och bara takpromenaden kände dem. Ingen ny geometri eller renderkostnad. `tools/farwalk-check.mjs` ersätter originalets `farwalktest`: vägen till Klockhuset går nu runt murens östra ände (x 31) och två nya kontroller visar att muren stoppar mitt på sträckan och vid östra änden. Ändringslogg ingår inte (projektet har ingen).

## Startåterhämtning, #1065

Importerad från `502404a25063b954349a858edf72a74eaa02d14e`: avgränsad hämtning av planritningen med högst två försök, 15 sekunder per försök och 250 ms mellanrum. Ett tillfälligt nätfel, timeout eller HTTP408/429/5xx får ett nytt försök utan att läsa ett cachat felsvar;404 och felaktig JSON avbryter direkt. `src/startup.js` innehåller endast den rena hämtningsfunktionen, med parametrar i `src/config.js`. Originalets felrapportering och sessionStorage-diagnostik har inte importerats.

Verifiering: `npm test`, bygg och hela Chromium-kontrollen för dator/mobil med en injicerad första plan503. Den verkliga scenen startar efter exakt två hämtningar, inga externa anrop sker och originalets sparade markörer är orörda.


## Fungerande klocktorn, #1067

Importerad från `ac413b321681ba7fcc2dfb24b2339cce5b64e693`: `towerclock.js`, de avgränsade ändringarna i `campusfacades.js`, `sitebackdrop.js` och `surroundings.js` samt enbart `TOWER_CLOCK`-parametrarna. Tidigare rensningar av omgivningarna är bevarade. Tornets plats, storlek och urtavlornas radie är oförändrade.

I originalet får alla fyra sidor samma simulerade tid som köksklockan. Här finns inga personliga klockor eller spelkontroller; tornet följer besökarens lokala klocka och uppdateras även före Börja. Inga nätverksanrop, molntjänster eller sparade klocktillstånd har tillkommit. Originalets mellanliggande kattändring är inte tillämplig på den opersonliga visningen.

Verifiering omfattar den riktiga visningens klocka vid start och vid ändrad lokal tid, samt dator-/mobilvyer, gång, dörrar, ursprunglig lagring och nätverkskontrollen. Originalets komponentprov i WebGL täcker alla fyra urtavlorna, båda detaljnivåerna och köksklockans tidskontroller.


## Golvbrunnar, #14

Importerad från `6ddb7ba` (original #1072): `floorDrain`, `showerDrainAt` och `laundryDrainAt` i `interior.js`, anropen i duscharna och framför tvättmaskinerna i `interior.js` och `standardinterior.js` samt enbart `FLOOR_DRAIN` i `config.js`. Alla mått är antaganden; golvet förblir plant i kollisionen. Originalets ändringslogg och dokumentation har inte importerats.

Verifiering: `npm test`, bygg och Chromium-bilder av duscharna i L1007 (Badrum, WC/dusch), Tvätt, L1004 och L1201 (båda planen). Ritanrop vid samma vyer ökade med 0–3.


## Radiatorer under fönstren, #15

Importerad från `5ced7a8` (original #1071): `addRadiator` och dess anrop i fönsterloopen i `src/world.js` samt enbart `RADIATOR` i `src/config.js`. Varje fönster får en vit kompakt panelradiator centrerad under fönsterbänken, med termostatventil och två rör ned i golvet, i L1007 och de besöksbara L1004/L1201. Peabs planförklaring anger radiator under fönster; alla mått är antaganden. Radiatorn utelämnas över skåp, över bjälklagsöppningar (L1201:s fönster över det öppna rummet) och där bröstningen är för låg. Den använder fönsterkarmarnas material, ger inga extra ritanrop och ingen kollision (den sticker ut 6,5 cm, inom besökarens väggavstånd).

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` samt skärmbilder i Chromium av L1007 (kök, vardagsrum, sovrum), L1004 och L1201 med oförändrat antal ritanrop per vy före/efter.


## Mjuka hörnskuggor på väggarna, #17

Importerad från `e80203f2` (original #1074): `buildWallAO` i `src/ao.js`, dess anrop i `buildLevel` (`src/world.js`) och enbart `AO.wall` i `src/config.js`. Väggarna får ett multiplicerande överlägg per plan med mjuka band mot golv och tak och i innerhörn; glas, dörröppningar och speglar mörkas inte och trapphålet får inget golvband. Inga nya beroenden, resurser eller nätverksanrop.

Verifiering: `npm test`, bygg och den riktiga visningen i Chrome (vardagsrum, hall, sovrum 1 med och utan överlägget), utan webbläsarfel.


## Fönster i smygar, #18

Importerad från `703e1b5` (original #1076): `reveal`, `mass` och `recessed` i `src/exterior.js`, karmplanet `HUS_L_REVEAL.frame` i `src/world.js` (samma 0,1 m som förut) och enbart `HUS_L_REVEAL` i `src/config.js`. Alla fönster i Hus L på gatu- och gårdssidan sitter indragna i smygar av fasadens eget skikt (tegel eller puts), med ett plåtbleck under. Grannarnas förenklade volymer lämnar smygfickorna öppna, och L1007, L1004 och L1201 får smygar in till sina egna karmar. Dörrar och gavelfönster är oförändrade. Alla mått är antaganden. Originalets ändringslogg har inte importerats.

Verifiering: `npm test`, bygg, `tools/browser-check.mjs` och skärmbilder i Chrome av gatan, gården, våning 3 och terrassen före och efter. Ritanropen är oförändrade, med cirka 6 300 fler trianglar.


## Utebelysning med eluttag, #19

Importerad från `d29a218` och `ce72fb1` (original #1078): `patioLamps` och dess anrop i `src/exterior.js`, `loggiaLamp` med lamp-meshar och uppdatering i `src/surroundings.js` (plus `door`-öppningens extra fält i `loggiaOpenings`) samt enbart `HUS_L.patioLamp` i `src/config.js`. Peabs byggbeskrivning anger utvändig belysningsarmatur med integrerat eluttag vid uteplats, balkong eller terrass; modell, höjd, sida och mått är antaganden. Lampor finns vid Hus L:s 8 altandörrar och 9 takterrassdörrar (enbart geometri i entrélampornas befintliga meshar) och vid hus A/B/C:s 52 loggiadörrar (tre meshar, inga ljus). Visningen är alltid dagsljus, så lamporna syns släckta; nattvägen är densamma som för entrélamporna. Originalets ändringslogg, test och strömavbrott har inte importerats.

Verifiering: `npm test`, `npm run build` och Chromium-bilder av Hus L:s altan och takterrass samt Hus A:s loggior i dagsljus och med påtvingad natt (31 väggsken i entrélampornas mesh = 8 + 6 + 17, 52 loggialampor, inga sidfel).


## Lampsken utanför glaset, #25

Importerad från `195cf9b` (original #1092): `washGeometry` i `src/groundglow.js` tar `holes` och skär bort väggens öppningar, och `src/exterior.js` skickar fasadens öppningar för entrélampornas och altan-/terrasslampornas väggsken samt sparar hörn per lampa i `userData.parts`. Skenet ligger därmed på teglet runt fönster och dörrar i stället för på glaset. Inga nya meshar, material eller ljus. Loggialamporna i hus A/B/C ändras inte (glaset står framför skenet). Originalets ändringslogg och test har inte importerats.

Verifiering: `npm test`, `npm run build` och Chromium-bilder av en granne på Hus L:s gårdssida och gatusida med påtvingad natt före/efter (skenet syntes före över altandörrens överruta och fönstrets vänstra ruta, efter ingen glöd på glaset); dagsljuset oförändrat (skenet släckt).


## Markskuggor under träd och vid husfötter, #20

Importerad från `65dc724` och `1e6b988` (original #1079): `src/groundao.js`, insamlingen av trädkronor och väggslingor i `src/surroundings.js` (`aoTrees`, `siteGroundAO`), Hus L-rektangeln från `src/world.js` och enbart `GROUND_AO` i `src/config.js`. Ett multiplicerande mesh ger mjuka skivor under 344 trädkronor och tunna band vid fasadfötterna på 89 väggslingor (A/B/C, Hus L, gamla S:t Lars-husen och bakgrundshusen). Originalet tonar bort skuggorna där solens skuggkarta täcker; här finns ingen skuggkastande sol, så `bindGroundAOShadow` anropas inte och skuggorna visas överallt. Alla värden är antaganden.

Verifiering: `npm test`, `npm run build` och Chromium-bilder (GPU) av området uppifrån, gatan och parken före/efter. +1 ritanrop per vy, ca 24 000 trianglar, inga sidfel eller externa anrop.


## Tydligare sol- och skuggsida, #16

Anpassad från `e77fe5e2` (original #1073). Originalet blandar i sin dygnscykel ett jämnt mulet ljus mot ett klart (mindre himmel/ambient/fyllnad, sol 3,0, exponering 1,5) och förlitar sig på en skuggande sol. Den här visningen har varken dygnscykel eller skuggkarta, så originalets värden och `DayCycle` har inte importerats. Enligt användarens beslut balanseras i stället de fasta ljusen om, utan skuggkarta: `LIGHTING.sky` i `src/config.js` (läses i `src/main.js`) har halverat flat ambient och lägre fyllnad, samt en starkare sol, skalade så att rummen behåller ungefär samma ljushet. Exponeringen är oförändrad, så sken och glödande material påverkas inte. Ljusens färger och riktningar är oförändrade.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` och medelluminans (Y′, 0–255) i Chrome på riktig GPU i samma vyer före/efter: gata 139,0 → 140,5, innergård 112,9 → 117,8, L1007 vardagsrum 212,4 → 207,7 (−2,2 %), kök 192,6 → 194,8 och 199,7 → 202,1, L1004 223,3 → 218,3, L1201 232,6 → 229,2. Tegel på solsidan (gården, söder) mot skuggsidan (gatan, norr) gick från 1,07 till 1,29. En solvänd innervägg i vardagsrummet blev 1 % ljusare (237,0 → 239,6), så solen lyser inte märkbart igenom väggarna.


## Mobilspakens storlek och riktning, #21

Avgränsad överföring från `e3d2873` (originalets #1087): spaken skalar med skärmens kortsida (`clamp(96px, 30vmin, 168px)` i `style.css`), knoppens rörelse följer den renderade storleken (32 % av bredden, som tidigare 36 px vid 112 px) och kanten lyser svagt i visningens gröna färg åt det håll man drar. Originalets glasutseende, vilo-hint (spaken är redan alltid synlig här), knappkluster och sprintläge är inte tillämpliga och har inte förts över.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` (mobil 390×844: spaken 117 px, framåt och avbrott) samt skärmdumpar med beröring i 844×390 (117 px) och 1180×820 (168 px).


## Gårdsträdens kronor utanför fasaderna, #22

Överförd från `8f251e7` (originalets #1083): `fitCrown` i `src/surroundings.js` smalnar av en trädkrona vars lövkort annars skulle nå närmare än `FOLIAGE.wallClearance` (0,2 m, *guess*) ett hus fotavtryck i `SITE.blocks` på samma höjd. Stammarnas placering och kronornas höjd är oförändrade. Originalets dokumentation, ändringslogg och testkörningar har inte förts över.

Verifiering: `npm test`, `npm run build` och Chrome på riktig GPU: lövkort inne i Hus A/B/C:s fotavtryck 10 kronor (upp till 1,56 m) → 0, inga sidfel; före/efter-bilder inifrån Hus B:s fönster mot de två träden.


## Mobilspakens dödzon och responskurva, #23

Avgränsad överföring från `211e0e9` (originalets #1088): `steer()` i `src/main.js` ger ingen rörelse inom 10 % av knoppens väg (en vilande tumme driver inte), därefter `t^1,5` upp till 90 % och full fart därifrån; riktningen behålls och kantens glöd följer utfallet. Värdena ligger i `TOUCH.stick` i `src/config.js` (*guess*). Originalets följ-läge förutsätter en flytande spak och är inte tillämpligt på den fasta spaken här; spaksprint finns inte i visningen. Originalets utjämnade titta-dragning fördes över separat i #28 (nedan).

Verifiering: `npm test`, `npm run build` och `tools/browser-check.mjs` med ny kontroll i mobil 390×844 (2 px från mitten → 0, halv väg → 0,35, förbi kanten → 1).


## Hörnskuggor ovanför dörrar och fönster, #24

Överförd från `da02d90` (originalets #1084/#1085), uppföljning av #17: `buildWallAO` i `src/ao.js` vänder nu varje fyrhörning mot rummet oavsett väggstyckets polygonriktning. Tidigare ritades överstyckena över dörrar och fönster (rektanglar med motsatt riktning) och större delen av L1201:s väggar baksidesvända och syntes inte. Takets kontaktskugga (`buildAO` i `src/world.js`) räknar även dörröverstycken och fönster som väggar, så bandet bryts inte över öppningar. Originalets test och ändringslogg har inte förts över.

Verifiering: `npm test`, `npm run build` och Chrome på riktig GPU: alla väggskuggans trianglar i L1007, L1004 och L1201 vetter mot rummet (före 24/43/24/27/220/278 vända in i väggen, efter 0), före/efter-bilder av hallens dörr i L1007, entrédörren och L1004; ritanropen oförändrade (552/157/381), inga sidfel.


## Stuprör på Hus L, #26

Importerad från `ecd94dd` + `d3cd84b` (original #1077): `downpipes()` och dess anrop efter `patioLamps` i `src/exterior.js` samt enbart `HUS_L_DOWNPIPES` i `src/config.js`. Fyra rör på gatusidan under loftgångens fascia och tre på gårdssidan (terrassernas krön och L1205-loftet vid portiken), med klämmor, regnvattenhuvud och utkastare vid mark; alla mått och lägen är *guess* efter Peabs gårdsillustration. Originalets frihållning kring entréplanteringarna utgår eftersom planteringarna inte finns här.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` utan fel eller externa anrop samt skärmbilder i Chromium från gatan och gården före/efter med oförändrat antal ritanrop (536/689/448).



## Ventilationsdon i taken, #27

Importerad från `23d5242` (original #1080): `ceilingVents`, `tint`, `ourCeilingThings` och anropen i `buildVisitFlat`/`buildWorld` (`src/world.js`) samt enbart `VENTS` i `src/config.js`. Vita runda FTX-don: tilluft i sovrum, allrum och vardagsrum, frånluft i badrum, WC/dusch, tvätt och kök, i L1007, L1004 och L1201. De placeras från rummets mitt bort från väggar (takets AO-band), skåp/köksfläkt, våtrummens spotlights och tvättens taklampa, trapphålet och sofittkanter. Originalets pendlar och brandvarnare finns inte här och är borttagna ur undvikandelistan. Ett vertexfärgat mesh per plan, ingen skugga, kollision eller klickyta. Alla mått och lägen är antaganden; originalets ändringslogg har inte importerats.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` och Chromium-bilder före/efter av L1007 (vardagsrum, sovrum, badrum, kök), L1004 och L1201 utan z-fighting; ritanrop +2 per vy (ett per plan i bild).


## Handlingsknapparna vid högra tummen, #29

Överförd från `38d2196` (original #1089): enbart tumbågens placering, anpassad till publicsidans två knappar i `style.css` för `body.touch`. `#action` (Öppna/Stäng) är ett högerförankrat piller i nedre högra hörnet under den vilande tummen, 16 px (12 px vid låg höjd) från kanten och säkra området. `#measure` (Mät avstånd) sitter på bågen rakt ovanför pillrets rundade högra ände och mätstatusen ovanför den, med minst 8 px mellanrum. Hjälpknappen och platsmenyn ligger kvar uppe; datorvyn är oförändrad. Originalets hopp-, huk-, stå-, jetpack-, spindelnäts- och övriga spelknappar, valrutor och `touchlayouttest` är inte tillämpliga och har inte förts över.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` (som nu kontrollerar hörnbandet, bågläget och ≥8 px avstånd mellan pillret, mätknappen, mätstatusen, styrspaken, hjälpknappen och platsmenyn på 390×844 och 844×390 med touch) och `tools/click-browser-check.mjs` i Chromium samt granskade skärmbilder i stående och liggande läge och oförändrad datorvy.


## Utjämnad titta-dragning på mobil, #28

Avgränsad överföring från `211e0e9` (originalets #1088), delen ”eased drag-to-look”: titta-dragningen (`$('viewer')` pointermove i `src/main.js`) samlas i stället för att vrida vyn direkt i eventet, och `easeLook` matar in den mjukt i `frame()` med tidskonstanten `TOUCH.look.smooth` (30 ms som i originalet, *guess*). Känsligheten ligger i `TOUCH.look.sens` (`src/config.js`), samma 1,3 som tidigare fasta värde, så den totala vridningen för en dragning är oförändrad. Väntande rörelse nollställs när visningen inte är aktiv eller hjälpen är öppen. Mus och pointer lock på dator är oförändrade. Originalets spaksprint och flytande spak/följ-läge är inte tillämpliga på den fasta spaken här; ändringslogg och test har inte förts över.

Verifiering: `npm test`, `npm run build` och `tools/browser-check.mjs` med ny kontroll i mobil 390×844 via CDP-touch (120 × 30 px dragning: ingen vridning i eventet, första bildrutan ≈ 43 %, totalt exakt −0,4056/−0,1014 rad som förut), samt en körning med animationsloopen igång i 844×390 (150 px → 0,507 rad, som förut) och dator där musens vridning fortfarande sker direkt (100 px → −0,26 rad).


## Egna touchknappar, #30

Anpassad från `1af9b39` (original #1090/#1082): `src/touchlayout.js` (normalisering, lagring, mätning mot säkra området och redigeraren), redigerarens stil i `style.css` och enbart gränserna som `TOUCH_LAYOUT` i `src/config.js`. Bara publicsidans tre reglage ingår: styrspaken `#joystick`, `#action` och `#measure`; mätstatusen följer Mät avstånds förflyttning. Ingången är knappen Anpassa touchknappar i hjälpdialogen, som bara visas på pekskärmar. Standardlayouten är tumbågen från #29 och skriver inga inlinestilar. Layouten sparas per enhet under den egna nyckeln `kvarteret-lunden.touch-layout` (originalets `lunden.touchLayout` läses aldrig) och gäller under besöket om lagringen är blockerad. Den fasta spaken skalas med `scale`; `steer` i `src/main.js` flyttar knoppen i spakens egna enheter så att den följer kanten. En pågående redigering räknas som upptagen för automatisk uppdatering. Originalets spelknappar, flytande spak, pausmeny och `touchcustomtest.cjs` har inte förts över; `tools/verify.mjs` tillåter `localStorage` enbart i `touchlayout.js` med den nyckeln.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs`, `tools/click-browser-check.mjs` och nya `tools/touchcustom-check.mjs` i Chromium med CDP-touch på 390×844/844×390: flytt, storlek med reglage och nyp, opacitet, spegling, Spara, ✕ Avbryt, Esc, Återställ standard, kvar efter omladdning, omplacering vid rotation inom säkra området, skalad spak som går, blockerad lagring, ingen ingång på dator och orörd originalnyckel. Skärmbilder granskade.


## Gå och svänga samtidigt, och originalets spak, #31

Anpassad från originalets `src/touch.js` och `src/hudicons.css` vid `82fde3f` (spakens utseende från #1087, `e3d2873`; flerfingerstyrningen med separata `stickId`/`lookId`). Tittdragningen på `#viewer` i `src/main.js` avvisade alla icke-primära pekare, så ett tittfinger som landade medan tummen redan höll spaken ignorerades. Nu följs ett beröringsfinger per id även som andra pekare (mus och penna håller sig till den primära), mätningens tryck följs per id, och avbrott nollställer bara sin egen pekare. Spaken tas inte över av ett andra finger och nollställs bara när dess eget finger släpper.

Spaken har originalets lugna glasfamilj i `style.css`: mörk genomskinlig bas med vit kant, fyra diskreta pilar, ljus knopp med inre ring och vit kantglöd åt det håll man drar (tidigare grön). Storleken är originalets 2 × väg + 12 px med vägen `clamp(48px, 15vmin, 84px)` och knoppen 0,9 × vägen; `steer` låter knoppen nå kanten som i originalet. Spaken ligger fast i nedre vänstra hörnet, 20 px från kanten och säkra området, där originalets vilande spak visas. Originalets flytande spak/följ-läge, sprint, vilo-hint och spelknappar är inte tillämpliga och har inte förts över. Egen layout (#30), tumbågen (#29) och den utjämnade tittdragningen (#28) är oförändrade.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` (ny tvåfingerkontroll i båda ordningarna), `tools/click-browser-check.mjs`, `tools/touchcustom-check.mjs`, `tools/places-browser-check.mjs`, `tools/place-picker-check.mjs` och `tools/icons-browser-check.mjs` i Chromium, samt skärmbilder av båda apparnas spak i vila och framåtdragen vid 844×390 med touch.



## Trapphålets bjälklag ut till väggarna, #33 (och dubbletten #34)

Överförd från `8f1562f86e91dfa543405361bd05a160fd0d34b8` (original #1119), enbart `src/world.js`. Övre planets trappkontur `STAIR.hole` ligger ~6 cm innanför trapphålets väggytor, så bjälklaget, övre planets golvplatta och nedre planets takplatta lämnade en kant runt hålet i bjälklagsnivå. `slabOpening(hole, floors)` vidgar öppningen till väggytan på varje sida där en vägg täcker hela kanten på båda planen (för L1007: x1 5,49 → 5,551, z0 5,77 → 5,704, z1 7,54 → 7,604; x0 oförändrat). Bara bjälklaget i `buildStructure`, golv-/takplattorna i `buildLevel` och deras AO använder den; trappa, räcke, kollisioner och lamputplacering behåller `STAIR.hole`. Den generiska `buildStructure` för besöksbara L1004 (samma ritning) får samma öppning; L1201 har eget hål som redan möter väggarna och är oförändrat. Inga mått i lägenheterna ändras. Originalets changelog-post har inte förts över.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` och skärmbilder före/efter i Chromium av trapphålet i L1007 (uppifrån och nedifrån) samt i L1004 och L1201, med oförändrat antal ljus och skuggkastare.

## Ingen golvlist över trapphålet, #36

Överförd från `744d16ab5aa63bc76a268efec51c69c21221695f` (original #1135), enbart `src/interior.js`, `src/standardinterior.js` och `src/world.js`; originalets changelog-post har inte förts över. `skirting()` lade den 7 cm höga golvlisten längs varje väggyta med fritt golv framför, men planen känner inte till trapphålet. Väggarna som fortsätter ner i trapphuset fick därför en svävande list i övre planets golvnivå, som fångade solen och bröt ljuset på väggen vid bjälklaget. `skirting` tar nu nivåns golvöppning (`opening` i `buildLevel`, för övre planet: `slabOpening` från #33 för L1007/L1004 och L1201:s eget hål) och kapar varje lista exakt vid den; `buildInterior`/`buildStandardInterior` får öppningen som sista parameter. Golvlisten utanför öppningen är oförändrad. Kontrollerat: L1007 (öst-, nord- och sydväggen), L1004 (samma ritning) och L1201 (gaveln, norrväggen och den indragna väggen); hus A/B/C/L:s trapphuskärnor har ingen golvlist. Konturlinjerna i bjälklagsnivå (original #1164) ingår inte.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` mot `dist/`, och skärmbilder före/efter i Chrome (`--use-angle=gl`) av trapphålets väggar vid bjälklaget uppifrån och nerifrån i L1007, L1004 och L1201.

## Flytande spak under vänster tumme, #32

Anpassad från originalets `src/touch.js` och `src/touchlayout.js` vid `1af9b39` (egen layout utan spakposition, original #1090) och `211e0e9` (följ-läget `TOUCH.stick.follow`, original #1088), jämförd mot aktuell `origin/main`. En pekning på spaksidan av vyn (vänstra 45 %, `TOUCH.stick.zone`, eller högra vid spegling) under hjälpknappen och platsmenyn placerar `#joystick`:s bas under tummen (`grabStick` i `src/main.js`, klassen `floating` i `style.css`), begränsad till säkra området. Med `follow` glider basen efter en tumme som dras förbi kanten. När tummen lyfts återgår spaken till sin vilande plats i hörnet, som visar var man ska trycka. Tittfingret, tumbågens knappar och tvåfingerstyrningen från #31 är oförändrade; under mätning mäter ett kort tryck på spaksidan fortfarande. I egen layout (`src/touchlayout.js`) har spaken bara storlek, opacitet och spegling; en sparad spakposition från före #32 ignoreras. Originalets sprint, spelknappar och övriga spelinslag ingår inte.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` (nya kontroller via CDP-touch i 390×844 och 844×390: basen under tummen på tre ställen inklusive hörnet där den begränsas, gång framåt/höger/bakåt, återgång vid lyft, följ-läget och att högersidan tittar utan spak; dödzon, responskurva och tvåfingerkontrollerna går nu från en flytande bas), `tools/touchcustom-check.mjs` (spaken flyttas inte i redigeraren, speglad skalad spak flyter på högersidan, gammal sparad spakposition ignoreras) och `tools/click-browser-check.mjs` i Chromium, samt skärmbilder bredvid originalet i 844×390.


## Möblerade grannuteplatser, #35

Importerad från `2190e170962e15b9019fbca8c2926d76fa1ef190` (original #1120, som bygger på #888/#605): `src/patiodecor.js` (stilarna, den seedade utdelningen, speglingen, förskjutningen och grinden), `PATIO_DECOR` i `src/config.js` och anropet i slutet av `buildExterior` (`src/exterior.js`). De generiska modellerna (`Parts`, `DECOR_BUILD`, `rng`, `fitCrown`, `CROWNS`) kommer från originalets `src/terracedecor.js` och de enkla palm-, banan- och agaveformerna från `planter` i dess `src/patio.js`; här samlade i `src/outdoordecor.js` utan takterrassernas byggare, ljusslingor, lyktor och räckeslådor. Växtvinden (`plantwind.js`) är inte importerad: visningen saknar väder och öppningsbara fönster som driver den, så bladen står stilla. Bladens nyansvariation `hue` ligger i `PATIO_DECOR` i stället för originalets `TERRACE_DECOR`.

Grannarna L1001–L1006 och L1008 får var sin stil (bistro, matgrupp, lounge, solstolar, grill, odling, grönska) med seedade färger. Allt är generiska vertexfärgade modeller i två sammanslagna meshar, utan kollision eller klickmål; grinden döljer dem från gatan bakom Hus L och längre bort än 140 m. L1007:s uteplats lämnas tom, liksom den omöblerade lägenheten; originalets egna möbler (Åborg, Verona, Randers, dynbox) eller personliga föremål har inte förts över. Alla placeringar och färger är antaganden. Originalets ändringslogg har inte importerats.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` mot källkod och `dist/` utan fel eller externa anrop samt nya `tools/patio-decor-check.mjs` (anpassad från originalets `tools/patiodecortest.html`): sju möblerade uteplatser med sju olika stilar, deterministiska layouter, fri dörr, passage och häck, kronor innanför skärmväggarna, stolar mot bordet, 2 meshar och cirka 17 300 trianglar, grinden från gatan, gården, ovanifrån och långt bort. Skärmbilder i Chromium ovanifrån och från gården framför varje uteplats granskade; +2 ritanrop där uteplatserna syns.


## Steg och Försök igen vid startfel, #37

Avgränsad överföring från `87abb571` (original #1132), med stegnamnen från `d9d9abb` (#1130); stoppvarningen `397d1cd` (#1131) har inte förts över. Ett beroendefritt inline-skydd i `index.html` laddar `src/main.js` med `import()` och exponerar `window.kvarteretStartup` (steg, `finish`, `fail`). `main.js` namnger stegen ”Startar 3D-grafiken” (före `WebGLRenderer`), ”Hämtar planritningen”, ”Bygger huset” och ”Bygger trapphus och garage”; före det gäller ”Hämtar programfilerna”. Orsaksklasserna `import`, `network`, `webgl` och `scene` och felmeddelandena följer originalets `causeOf`. Kortet visar ”Fel i steget ”…”: …” ovanför startknappen, som blir Försök igen (`location.reload()`). CSP:n tillåter skyddet via dess hash; `tools/build.mjs` räknar om hashen för den byggda sökvägen och `npm test` kontrollerar att varje inline-skript finns i CSP:n. Originalets kraschlogg, `sessionStorage`-post, laddningsruta med stegrad, 120-sekundersgräns och Cloudflare har inte förts över.

Verifiering: `npm test`, `npm run build`, `tools/startup-error-check.mjs` mot `dist/` och källkoden (dator och 390×844) samt `tools/browser-check.mjs`.

## Grafiken tillbaka efter krasch på mobil, #38

Anpassad från `903818ff5d3dcb3c95954e0beceeaccc69a0ba67` (original #1128) och originalets tidigare `reloadOnContextRestore` i `src/lowmemory.js`/`src/main.js` (#628), granskat vid `903818f`. På telefon (`lowMemory`) släpps ytornas normaler/uv och de engångsritade canvastexturerna efter uppladdningen, så en återställd WebGL-kontext skulle ladda upp tomma buffertar: väggarna blir svarta eller genomskinliga kanter och skyltarna tomma. `reloadOnContextRestore` i `src/lowmemory.js` laddar därför om sidan efter `webglcontextrestored`; `saveResume` i `src/updates.js` sparar plats och vy i den befintliga engångsåtertagningen (`kvarteret-lunden.update-resume`). Spärren `claimContextReload` (`kvarteret-lunden.gl-reload-at`, 60 s) hindrar loopar; när den spärrar visas rutan `#gl-lost` (”Grafiken tappades efter en krasch.” med **Ladda om**) i appens mörkgröna notisstil. Datorn påverkas inte. Originalets felrapportering, sessionsdiagnostik, spelvärld och ändringslogg har inte importerats; geometrikopiorna frigörs som förut.

Verifiering: `npm test` (lagringskontrollen godtar enbart de två egna nycklarna), `npm run build`, `tools/browser-check.mjs`, `tools/update-check.mjs` och en Chromium-körning mot `dist/` med telefonprofil (390×844, touch, iPhone-UA): `WEBGL_lose_context` lose + restore i L1007 → automatisk omladdning till samma plats och blickriktning med normalt ritade väggar; en andra förlust inom 60 s → ingen omladdning, trasig scen bakom rutan, tryck på Ladda om → normal scen på samma plats. Inga sidfel eller externa anrop.

## Laddningssteg, livstecken, stoppmeddelande och uppdelat bygge, #39

Överförd från original #1123 (delar #1130–#1133), utöver det som redan kom med #37 (felkortet från `87abb5719c5c2462c85075e05b0d053e3e8b7652`):

- `d9d9abbdc5cf2453fafb73891fbb9ee73e477fbe` (#1130): inline-skyddet i `index.html` (`window.kvarteretStartup`) får stegloggen `steps`, `last`/`beat` (performance.now), `fraction` och `progress()`. Välkomstkortet visar under `#load-status` stegraden `#load-step` (puls, stegnamn, sekunder) och förloppsstapeln `#load-progress`; pulsen och sekunderna drivs av `requestAnimationFrame` och fryser när huvudtråden hänger sig. Ny `src/loadingstep.js` (`loadingStep`, `loadingYield`) med `STARTUP.stepYield` (50 ms, *guess*). De mellanliggande `#load-status`-texterna ersätts av stegraden.
- `397d1cdee37b679b1a7607aa5a30c58bc2558cf4` (#1131): när ett steg varat `stallMs` (40 s, `STARTUP.stallSeconds`, *guess*) visas ”Det här tar ovanligt lång tid.” med en egen Försök igen (`location.reload()`) medan laddningen fortsätter; tid i dold flik räknas inte. Felkortet och en klar start döljer stegraden och meddelandet. Originalets 120-sekundersgräns finns inte här.
- `673b78d00d0505f5e8fa434070b86b5f101aeafb` / `21048b6ef81fbdadb633b918ec32d1f9a9a610ce` (#1133): `buildWorldSliced` (generatorn `worldParts` i `src/world.js`), `surroundingsParts`, `southBackdropParts` och `leafAtlasParts` (CPU-ritad canvas med `willReadFrequently`) yieldar mellan delarna; startup målar en bildruta däremellan. `buildWorld`/`buildSurroundings`/`buildSouthBackdrop`/`leafAtlas` finns kvar som synkrona omslag. I headless Chromium (SwiftShader) sjönk det längsta blocket under ”Bygger huset” från ~9,2 s till ~2,5 s. Originalets `longtasks`-mätning, kraschlogg och molnrapportering har inte förts över.

CSP-hashen för det ändrade inline-skriptet är uppdaterad i `index.html` (bygget räknar om den).

Verifiering: `npm test`, `npm run build`, `tools/startup-error-check.mjs` (utökad: stegordning, rörlig stapel inne i husbygget, livstecken som rör sig och fryser under en verklig 3 s blockering, stoppmeddelandet med fungerande Försök igen) mot källkoden och `dist/` på dator och 390×844, samt `tools/browser-check.mjs`. Skärmbilder granskade.

## Buckliga häckar med mörkare fot, #41

Granskad överföring från `71473503e88bd0183abb306032637d76976ab150`
(originalets #1143). `src/hedgeform.js`, `src/patiohedge.js` och
`src/boxwood.js` är exakt dessa källfiler. I `src/config.js` har bara `HEDGE`
och häckarnas `cell`/`dent` samt entrébyggarens `footScale` förts över.
Brus ger små bucklor, en smalare/mörkare fot och tonvariation. En shader visar
stamskymtar i lövatlasens mörka luckor, bara när kartan används. Mått, brus och
färger är visuella antaganden; höjd och kollisionsrektanglar är oförändrade.
Inga nya resurser, beroenden, ljus, nätanrop, lagringsnycklar eller tjänster.

Den faktiska offentliga scenens åtta uteplatshäckar i Hus L, inklusive L1004
och L1007, förblir en sammanslagen mesh: 2 400 → 12 448 trianglar utan fler
ritanrop. Hus A/B/C:s prydnadsbuskar använder andra byggare och ändras inte;
L1201 har takterrass utan denna häck. Entréhäckens `boxwood`-byggare finns
sedan tidigare men anropas inte av den mindre offentliga scenen. Originalets
StreetLife har därför inte importerats. Visningen är också fast dagsljus och
saknar automatiska årstider/väder; inga sådana funktioner läggs till här.

`CHROME_PATH=… node tools/hedge-check.mjs BASE OUT` bygger den riktiga
källappens World och tar nära/långväga uteplatsbilder. Befintlig `applySeason`
anropas diagnostiskt för sommar, vinter/snö och återgång (ingen ny väderkontroll
för besökaren). Den faktiska `boxwood`-byggaren kontrolleras separat i en liten
scen: öppning, fotavtryck, ändliga koordinater och en sommarbatch/två vinterbatcher
med befintligt snötäcke. Entrébilderna är komponentbevis, inte en entréhäck i
den publicerade områdesvisningen. Ursprunglig lagring och endast samma origin
kontrolleras. Det faktiska paketerade `dist/` laddas dessutom och kontrolleras
nära/på avstånd. Slutkörningen klarade 24/24, utan browser-/shaderfel eller
externa anrop; `npm test` och `npm run build` godkända. Chromium/SwiftShader
är inte fysisk Surface-/mobilprestanda.

## Streck i skuggningen ovanför dörrarna, #40

Överförd från `24d00b7d187f89daa5242e55accbf74bf4b667a0` (original #1129): `buildWallAO` i `src/ao.js`, som före ändringen var identisk med originalets `24d00b7^`. Dörrsmygarna fick väggskuggans takband ända upp till taket, inne i överstycket, och överläggets polygon offset drog fram det genom överstyckets yta som smala mörka streck ovanför dörrarna på övervåningen. Där ett överstycke går över ett litet väggblock (mellan Sovrum 2 och Allrum) lades bandet dessutom två gånger. Delvägghöga bitar (överstycken, fönsterfyllningar) blockerar nu bara över sin egen höjd, ytan delas i höjdband där en sådan bit börjar eller slutar, och en delbits yta hoppas över där den ligger an mot en hel vägg. Originalets `tools/wallaotest.cjs`, dokumentation och ändringslogg har inte förts över (testkitet saknas här).

Verifiering: `npm test`, `npm run build` och google-chrome `--use-angle=gl` på riktig GPU (Iris Plus 640) mot källkoden. Före/efter-bilder från övervåningens hall mot Sovrum 2/Allrum i L1007 och L1004 (originalets `?at=3.5,5.3,175,22,3.25`): strecken ovanför dörrarna är borta. En portning av originalets kontroll i `tools/wallaotest.cjs` (kördes ad hoc, inte incheckad) gav per plan i L1007/L1004/L1201 före 20/22/20/20/4/9 trianglar inne i en solid och 0/2/0/2/0/0 dubbla, efter 0/0/0/0/0/1 respektive 0. Ingen triangel vänd in i väggen, ritanrop oförändrade (194), inga sidfel. Den kvarvarande triangeln i L1201:s övre plan spåras i #45.

## Fönster mot parken i garagets stödmur, #42

Avgränsad överföring från `cc2212110e19a3f2a8a3d7f3fba5b163207c5aa7` (original #1151): `SITE.terrain.boxWindows` och tillägget `boxWindowOpenings` i `src/surroundings.js`. Den befintliga fönsterbyggaren delas till `siteWindowTrim` så att stödmuren återanvänder samma vita foder, spröjs, tätningar och opaka reflekterande glas som hus A/B/C. Inga andra originalfiler, resurser, spel- eller tjänstefunktioner förs över.

Fem fönster ligger på den södra muren mellan C och B (z 52,5), tre mellan B och A (z 33,3). Hus L har ingen motsvarande parkvänd stödmursrad; dess fönster är oförändrade, liksom hus A/B/C:s befintliga fasadfönster. Antal och horisontella lägen följer källans avläsning av våning −1, sida 46 (cirka ±0,1 m). Bröstning 1,1 m och överkant 2,2 m över marken utanför är **antaganden**, eftersom planen saknar fönsterhöjder. Detta är utvändiga opaka fasaddetaljer: befintlig garagevägg, terräng, invändig vägg, kollision och ljusmodell behålls.

Verifiering: `npm test`, `npm run build` samt `tools/park-windows-check.mjs` mot den riktiga källappen före/efter. Kontrollen räknar tre glasrutor per fönster i produktionsgeometrin, stråltestar alla åtta fönster från parken och motsvarande väggar från garaget, kontrollerar opakt glas och sparar kollisionssegment för jämförelse. Skärmbilder av båda mursträckorna utifrån och inifrån sparas. Föreläget laddar tidigare `6b3af42:src/surroundings.js`; efterläget använder ändrade produktionsmodulen.

Slutkontroll även mot publiceringsbyggets riktiga bundle efter rebase på `6d9a353`: åtta fönster med sex glastrianglar vardera, glas först från parksidan, ogenomskinlig vägg först från garageinsidan och 131 identiska kollisionssegment före/efter. Fem granskade vyer täcker fyra västra fönster, det smalare vid trappan, de tre mellan B och A samt båda invändiga mursträckorna. `npm test` granskade 67 moduler; bygget och Chromium/SwiftShader-kontrollen passerade utan browserundantag. Ingen fysisk mobil- eller GPU-prestanda påstås.


## Glas i Hus A/B:s parkdörrar, #43

Avgränsad överföring från `d14123544924eed61869e31634ca3a32bf09d696`
(original #1152): endast `leafGeo` för parkbladen, gemensam genomskinlig
`parkGlass`-instansbatch och dess matrisuppdatering i `src/garage.js`, samt
`GARAGE.parkDoorGlass` i `src/config.js`. Övriga delar av originalets stora
Garage/config har inte importerats. Befintliga karmar/beslag, dörrmått,
gångjärn, utåtgående rörelse, pickmål, nivågrindar och kollisionssegment
behålls. Glasets ton och profiler är visuella antaganden, inte inmätta
konstruktionsdetaljer. Inga nya ljus, texturer, beroenden eller nät-/lagringsanrop.

Endast de två parkbladen i A/B berörs. De 30 interna stålbladen behåller sin
solida geometri (252 trianglar per instans); C:s källarkoppling är intern och
L saknar motsvarande parkdörr och har redan glas i portikporten.

Även kommentarerna om "steel finish" vid A:s parkdörr ändras som i källan, eftersom bladet inte längre är helt i stål.

Verifiering: `npm test` (67 moduler), `npm run build`, `tools/browser-check.mjs` mot `dist/` och `tools/parkdoor-glass-check.mjs` före/efter. Föreläget (oförändrad `garage.js`) har opakt blad i öppningen; efter importen träffar en stråle genom bladmitten glaset men ingen metall, glasets instansmatris är identisk med bladets stängt/öppet, dörrvinkeln når 1,55 rad, kollisionssegmentet följer bladet från oförändrat gångjärn och pickmål/nivågrindar och originalets lagringsmarkörer är orörda. Glaset kostar ett ritanrop och 24 trianglar för båda dörrarna; de 30 interna stålbladen har kvar 252 trianglar. Kontrollen körs även mot publiceringsbyggets riktiga World för A och B, utifrån/inifrån, öppen/stängd, utan shaderfel, browserundantag eller externa anrop. Skärmbilderna togs med google-chrome `--use-angle=gl` på riktig GPU (Iris Plus 640, `ANGLE=gl`) och granskades: glas med synlig garagekorridor respektive park genom bladet, och det öppnade bladet visar ram, glas och handtag. Ingen fysisk mobil eller uppmätt prestanda påstås.
 
 
+## Hela källarhörn där loggior ligger under marken, #44
+
+Överföring från uppströms `67abfa1ce29a8a631c19551c6c5a0ec7b9499849`
+(original #1153): I Å-husens källarplan (våning −1 i Hus A och B) ligger
+hörnloggior under marknivån (`y < g - 1.2`). Där ska ytterhörnen vara hela
+tegelväggar i stället för indragna balkonghål med räcken/innerväggar under marken.
+
+Ändringar i `src/surroundings.js`:
+• `outline(b, st)` genererar hela rätvinkliga hörn `[0, 0]` för våningar där
+hörnloggian är nedgrävd (`buriedLoggia`).
+• `aHouse(b)` inkluderar `buriedLoggia` i sin extruderingsnyckel så att källarvåningens
+hela hörn extruderas separat från ovanliggande våningars loggiahål.
+• `loggias(blocks)` startar pelare och vitputsade innerväggar från första våningen
+ovan mark (`y0 = b.base + st0 * S.storey`), så att inga onödiga pelare eller
+innerväggar skapas under marknivå.
+
+Verifiering: `npm test` (67 moduler), `npm run build`, samt automatiserad kontroll
+i `tools/loggiabasement-check.mjs`. Kontrollen verifierar att inga vitputsade innerväggar
+genereras under markytan i källarhörnen och sparar en granskad skärmbild av Hus A:s nordöstra hörn.

## Full bredd på parktrappan mellan Hus C och Hus B, #46

Överföring från uppströms `81992225dcbd0c9ca12e2c108dde6b16de6d1b41`
(original #1204): Våning −1 och våning 1 ritar TRAPPA mellan Hus C och Hus B,
från nivålinjen vid z 52,5 ner till parken, som x −47,4…−44,4 (≈ 3,0 m, grafisk
avläsning ±0,15 m). Modellen hade 1,5 m (x1 −45,9).

Ändringar endast i `src/config.js`: trappan i `SITE.terrain.stairs` får x1 −44,4
med källkommentar, och trappfotens platta i `SITE.basementPaving` blir
`{ x0: -47.4, x1: -44.4, z0: 58.6, z1: 59.0 }`. Steghöjd, vilplan och räcken
är oförändrade *guess* (inte måttsatta). Räckesöppningen i gårdsboxens kant,
kollisionsavbrottet och de gångbara trappstegen följer automatiskt av
trappans x-intervall i `src/surroundings.js`. Originalets changelog-rad
överförs inte. Hus A:s östra trappa och Hus C:s NV-trappa stämmer redan med
våning 1; Hus L saknar parktrappa.

Verifiering: `npm test`, `npm run build`, `tools/browser-check.mjs` mot `dist/`,
`tools/park-windows-check.mjs` och nya `tools/parkstair-check.mjs`. Den senare
går i den riktiga World ner och upp på västra (x −46,9) och östra (x −44,7)
halvan: båda når parknivån −3 resp. gården 0 på 5,25 s utan sidoförskjutning
eller fall (största fall per bildruta 0,028 m). Med `--before` (källkonfigurationen
före ändringen) fastnar östra halvan vid trappkanten. Skärmbilder från parken
norrut mot trappan och från gården söderut ner mot parken granskades: trappan,
fotplattan och räckesöppningen är lika breda och gångvägen på gården möter
hela trappan.
## Ingen loggiaplatta vid hela källarhörn, #47

Överföring från uppströms `ea65674d00a44cb743702e208e8f816e5daf9ee7` (original #1203):
i `loggias()` i `src/surroundings.js` läggs ingen platta (`slabs.push(BoxGeometry(lx, 0.22, lz)…)`) vid eller under det solida begravda hörnets topp (`st > st0` i stället för `st > 0`). Plattans sidor låg i plan med hörnets tegel och z-fightade till en vit list vid Hus A:s nordöstra källarhörn vid östra utetrappan (och motsvarande hörn i Hus B). Originalets changelogpost hör till originalet; det finns ingen changelog här.

Verifiering: `npm test`, `npm run build`, skärmdump före/efter med google-chrome `--use-angle=gl` (riktig GPU) vid Hus A:s NE-hörn: före syns en bred vit list i tegelväggen, efter bara en tunn kvarvarande ljus linje, som originalets #1212 jobbar på (ej landat vid importen, därför ej med här). Pages och live kontrollerade efter push.


## Skuggrutor för områdesvida trädbatcher på mobil, #48 — granskad, inte tillämplig

Granskad mot `d0e1e44f16378d93b8faf90f1bfe4ef3db299501` och dokumentationen `9f3ef9cc571f1642de16f0567843e8e2ba43ec4e` (original #1195): på `lowMemory` slutar instansade skuggkastare bredare än 40 m att kasta skugga och får 32 m-rutor som bara syns under `renderer.shadowMap.render`, så att originalets ±14 m skuggbox gallrar bort de avlägsna rutorna. Här finns ingen skuggkarta: `src/main.js` aktiverar aldrig `renderer.shadowMap`, och ingen ljuskälla har `castShadow` (jfr #16 och #20). Trädens `castShadow`-flaggor saknar därför verkan och det finns inget skuggpass att avlasta. `src/shadowtiles.js`, `SHADOW_TILES` och `&noshadowtiles` har inte förts över; att lägga till dem skulle bara ge död kod. Originalets parkerade bilar finns inte här.

Verifiering i Chromium (iPhone 14 Pro-profil, `?lowmem`, och dator 1000×700) mot byggd `dist/`: `shadowMap.enabled` falskt, 0 skuggkastande ljus, en påtvingad rendering ritar 455 (mobil) respektive 505 (dator) anrop med 0 anrop till ett renderingsmål, dvs. 0 skuggpass-trianglar både före och efter. Fyra instansade batcher är bredare än 40 m (träd 973/1 195 instanser över ~695 m, 193 över 59 m, 8 över 132 m); de skulle bli aktuella först om en skuggande sol införs, och då ska #1195 föras över tillsammans med den. `npm test`, `npm run build` och `tools/browser-check.mjs` gröna.
## Ingen tunn sockelplatta på hela källarhörn, #49

Överföring från uppströms `37b3768db19b7ebf6cf374d438b317317a8dd658` (original #1212, uppföljning till #47): plattan ”över sockeln” (0,06 m, `else if (kind === 'ground' …)`) i `loggias()` i `src/surroundings.js` byggs bara när `st0 === 0`. På ett solitt begravt hörn (`st0 > 0`) stod dess sidor i plan med teglet och gav en tunn ljus linje vid Hus A:s nordöstra källarhörn. Originalets changelogpost hör till originalet; det finns ingen changelog här.

Verifiering: `npm test`, `npm run build`, skärmdump före/efter med google-chrome `--use-angle=gl` (`tools/loggiabasement-check.mjs`) vid Hus A:s NE-hörn: före syns en tunn ljus diagonal linje i tegelväggen, efter är den borta. Pages och live kontrollerade efter push.

## Överljus över grannentréer, #51

Importerad från `82423761f6a10d84bdde6bfd05a70422aeeb8b16` (original #1230): överljuset ovanför hus L:s grannentréer på markplan följer dörrens ytterkarmar i stället för bara öppningen. En rads ändring i `src/exterior.js`, ingen ny geometri. Verifiering: `npm test`, `npm run build` och Chromium-vy av norrfasaden (överljuset lika brett som dörren).


## Brantare å-slänt och tätare växtlighet, #52

Importerad från `622b0268` (original #1233, del 1): `SITE.river.bankScale` (0,55, *guess*) i `src/config.js` multiplicerar varje strandspann i `riverAt` (`src/riverbridge.js`), så marken faller mot vattnet på ungefär 6-8 m i stället för 11-15 m. `SITE.riverPark.treeDensity` (1,45), `treeSpacing` 6, `shrubCount` 190 och `shoreCount` 380 (alla *guess*) ger tätare skog, buskar och strandtuvor; `parkTreeSpots` i `src/riverpark.js` skalar varje fläcks `n` med `treeDensity`. Inga nya meshar eller material. Originalets ändringslogg, miljödokument och `riverparktest.html` är inte importerade (provet finns inte här). Originalets övriga delar av #1233 (cykelväg, gångytor) ingår inte.

Verifiering: `npm test`, `npm run build` och Chromium-bilder före/efter av åstranden och bron. Ritanrop oförändrade (40/96/37), trianglar +ca 30 000 per vy (cirka +10 %), inga sidfel.

## Å-parkens stigar: asfalt och grus, #53

Importerad från `c7d1796f` (original #1235, del 2 av #1233): 13 fler OSM-kartlagda stigar i `SITE.riverPark.paths` (`src/config.js`), ett `surface`-fält per stig (`asphalt` för asfalt/belagd, annars `gravel`, från OSM-taggen) och `SITE.riverPark.surfaces` med färgerna (*guess*, liksom bredderna för de tillagda stigarna). `buildRiverPark` i `src/riverpark.js` bygger två sammanslagna meshar, asfalt 3 mm över grus mot z-fighting, med `renderedTerrainY`; remsor utanför terrängen eller på vägar hoppas över. OSM har ingen `highway=cycleway` längs ån i området, så asfaltsstigarna är den delade gång-/cykelvägen. Originalets ändringslogg, miljödokument och `riverparktest.html` är inte importerade. Större gångyta (#1236) ingår inte.

Verifiering: `npm test`, `npm run build` och Chromium-bilder före/efter. Ritanrop +1 (t.ex. 73 till 74 i översiktsvyn), trianglar +718 (stigmeshen 1646 till 2364), inga sidfel.

## AO-hörn och kantlinjer i trapphuset, #54

Importerad från `446a7afc` (original #1228): `CORNER_TRIM` (1 mm) och ändringen i `quad()` i `src/ao.js`, så väggarnas AO-överlägg stannar 1 mm före innerhörnet och hörnet inte mörknas två gånger. Dessutom från `bd4c4f16` (original #1247, enbart `src/architectureedges.js`): kantlinjernas djupförskjutning är 1 mm plus 0,4 % av avståndet, så en hörnlinje sedd snett på några meters håll inte bryts upp i prickar. Originalets changelogposter är inte importerade (ingen changelog här).

Verifiering: `npm test` och `npm run build` gröna; Chromium (SwiftShader) före/efter från trappans topp i L1007 (kamera 3,3 / 4,85 / 6,2 mot öster och nedåt): hörnlinjen är hel. Hårlinjen utan AO syns inte längre dubbelmörk. Ingen sidfel.

## Källarentréer A och B med glasat sidoljus, #57

Importerad från `bf96c9ec` (original #1258): källarentréerna på plan −1 från parken till Hus A och Hus B har nu ett glasat sidoljus bredvid dörrbladet, med samma mörkgrå profilfärg (`0x3b4247`) på karm och dörrblad som entréerna i markplan.
- `src/config.js`: `side`-intervall på källarnischerna i Hus A (`[41.46, 42.25]`) och Hus B (`[46.10, 46.80]`), samt rektanglarna `parkASide` och `parkBSide` i `GARAGE.rects`.
- `src/surroundings.js`: `walkIn()` beräknar nischväggens öppning (`cut`) över både dörr och sidoljus.
- `src/garage.js`: karmprofiler för sidoljuset i `parkFrameBoxes`, kollisionssegment, mörkgrå profilkulör på glasade dörrblad/karmar samt `parkSideGlass`-mesh med parkdörrglasets material.

Originalets ändringslogg (post 981) hör till originalet och ingår inte här. Inga personliga resurser eller nätverksanrop.

Verifikation: `npm test` och `npm run build` gröna, samt visuell verifikation.


## Vinklade solpaneler på Hus L, #58

Överförd från `df3ad2c` (original #1232): `tiltedPanelGeo()` och `solarRise()` i `src/exterior.js` (panelerna är 10° uppvinklade mot söder, nordkanten höjd; stegöveryta på panelens högsta kant) samt enbart `HUS_L.solar.tilt/thickness/lift` i `src/config.js`, alla tre *guess*. Originalets `tools/rooftest.html`, dokumentation och ändringslogg finns inte här och har inte förts över.

Verifiering: `npm test`, `npm run build` och Chromium (headless, SwiftShader): panelerna syns uppvinklade på Hus L:s tak; gång över en panelrad på x = 3 går upp på 13,01 m (takets nivå 12,75 m + 0,26 m, inom `stepUp` 0,45 m); inga sidfel. Antalet meshar är oförändrat (ett box per panel i samma sammanslagna mesh).
 
## Karterade innergårdar, parkeringar och vägar i skolområdet och söder om ån, #59

Importerad från `e749b076` (original #1262): karterade innergårdar, parkeringar, kantstenar, parkeringsrutor och servicevägar i skolområdet och söder om Höje å från OpenStreetMap.
- `src/config.js`:
  - `SITE.east.access`: tillagda skolgårdar och parkeringar (OSM-vägar 145221623, 44447969, 145221566, 145221567, 145221572, 145221740, 94054863, 145221570) med markmaterial (asfalt/grus/plattor).
  - Rättelse (#204): den första importen hade fel polygoner för 145221566, 145221567, 145221572, 145221740, 94054863 och 145221570. De har nu originalets polygoner, namn och ytor (originalets main `60d560e1`, samma värden som i `e749b076`); `yard`-fältet på 145221572 ingår inte (#203). Parkeringsposterna 145221623/44447969 är oförändrade.
  - `SITE.south.access`: 8 karterade servicevägar söder om ån (OSM-vägar 850235114, 850235115, 36918923, 189432572, 30633544, 30633545, 145221590, 145221588).
  - `SITE.south.parking`: karterade parkeringsytor (145221619, 850235113, 145221624, 145221626, 145221628, 145221629) och 6 vinkelräta gatuparkeringsfickor längs Sankt Lars väg (1379042014, 1379042106, 1379042188, 1379042235, 1379043164, 1379043165).
- `src/sitebackdrop.js`:
  - Sluten/öppen ringhantering i `shape()` via `ring()`.
  - `onEastAccess()` hanterar både polygoner och linjestigar.
  - Per-objekt markmaterial (`asphalt` -> `0x5f6164`, `gravel` -> `0xb5ac90`, `paved` -> `0xa7a397`) sammanslaget med vertexfärger i befintlig mesh `east-access`.
- `src/southbackdrop.js`:
  - Sluten ringhantering i `shape()` via `ring()`.
  - `onParking()` och `onAccess` uppdaterade; träd exkluderar parkeringsytor.
  - Parkeringsrutor med vita skiljelinjer (`0xeeeeea`) och betongkantsten (`0xb0aba2`) via `lineQuad()`.
  - Sammanslaget i befintlig mesh `south-land` med vertexfärger; inga nya draw calls eller texturer.

Originalets ändringslogg, provfiler och personliga filer ingår inte här. Inga nya nätverksanrop eller spelmoment.

Verifikation: `npm test` och `npm run build` gröna.



## Längre promenad ner till ån och till klocktornet, #60

Anpassad från `5a3d3cd`, `e30ec5e` och `49e897d` (original #1236). `WALK` i `src/config.js` (x −260…320, z −200…250, *guess*) ersätter `OUTDOOR` som ytterkant i `src/world.js` (ytterväggen, även på taken); `OUTDOOR` är kvar som kvarterets område. Nya `src/farwalk.js` ger kollision för de kartlagda bakgrundsbyggnaderna (inklusive Klockhusets framskjutande mitt och innergårdshål), de två broarnas och träbrons räcken samt trädstammar utanför kvarteret (romb, `WALK.trunk`, *guess*), ån som hinder (`WALK.wade`) och branthetsgränsen `WALK.maxSlope`; en besökare som hamnar i ån eller inne i en byggnad/innergård flyttas till stranden/ut på gatan (`WALK.rescue`). Anpassningen ligger i `src/navigation.js` (`segments()`, glidning mot vatten/branter och `rescue()`), eftersom publicsidan saknar originalets `player.js`. Originalets tre HUD-meddelanden (ur ån, ut på gatan, ytterkanten) och ändringslogg är inte importerade; publicsidan har ingen motsvarande yta. Inga nya meshar, material eller nätverksanrop, så renderbudgeten är oförändrad. Hus A/B/C:s entréer berörs inte (enbart `SITE.blocks` med `style` får fjärrkollision: HepCat Store och Villan).

Verifiering: `npm test`, `npm run build`, `tools/farwalk-check.mjs` (ersätter originalets `farwalktest`; ned till ån, bägge broarna, räcke, HepCat, skolområdet till Klockhusets fasad, mellan skolbyggnaderna, tillbaka, de fyra ytterkanterna, räddning ur ån), `tools/browser-check.mjs` och `tools/places-browser-check.mjs` samt skärmbilder av ån och klocktornet i Chromium.

## Solpanelernas lutning, #63

Importerad från `fa837a45140355baee60b9f70b4da9061838847f` (original #1277): `tiltedPanelGeo` i `src/exterior.js` roterade fel håll (norra kanten sänktes, ytan vände mot norr, panelerna dök ner i taket). Nu `rotateX(+a)`: norra kanten höjs, ytnormalen pekar mot söder och lägsta kanten är den södra vid `HUS_L.solar.lift`. Funktionen exporteras för kontroll. Verifiering: geometrikontroll (alla hörn ovanför takkanten, söderlutning), `npm test`, `npm run build` och webbläsarkontroll.

## Oavbruten hörn-AO i trapphus mellan våningsplan, #66

Importerad från `3136c423` (original #1273): `buildWallAO` i `src/ao.js`, dess anrop i `src/world.js` och `tools/stairwallaotest.mjs`. Tidigare avbröts de vertikala innerhörnskuggorna över trapphål (`floorHole`/`ceilHole`), eftersom hörnen endast genererades i mittenbandet mellan golv- och takhöjdsavskärningarna (`fTop`/`cBot`), och bjälklaget mellan våningarna saknade hörnskugga. Nu sträcker sig hörnkolumnerna genom hela hålet med `FAR` golv/tak-avstånd (ingen felaktig golv- eller takskugga i luften), och plan 1 sträcker sig ner till `slabBottom` (2,5 m) så att hörnskuggan möter plan 0 sömlöst.

Verifiering: `tools/stairwallaotest.mjs` (verifierar kontinuerlig hörn-AO från plan 0 genom bjälklaget upp till plan 1:s innertak), `npm test` och `npm run build`.


## Mindre flimmer på avstånd, #65

Överförd från `dd9927ef` (original #1276), avgränsad. Importerat: `DECAL_OFFSET` (polygonOffset, faktor −1, enheter −2) på fönsterglaset i `src/neighborglass.js` (gemensamt för grannhus, campusfasader, skolan och Kärp-fasaden), `src/sitebackdrop.js` och `src/southbackdrop.js`, samt ett dynamiskt nära plan, `updateCameraNear()` i `src/main.js` med `VIEW_NEAR` i `src/config.js`. Glaset låg 1–7 cm framför fasaden utan förskjutning, medan ett 24-bitars djupsteg är ca 9 cm på 300 m (nära 0,06 m, bortre 700 m).

Anpassning: nära planet är 0,06 m inomhus, i trapphus, garage, besökta lägenheter och uppe på tak, och 0,12 m på öppen mark, men begränsat så att nära planets hörn ligger innanför kroppsradien 0,22 m (`BODY.radius` i `navigation.js`), så ingen vägg klipps även på bred skärm. Djupsteget på 300 m går från 8,9 cm till 4,5 cm. Inte importerat: höjdberoende nära plan och jetpack (ingen flygning här), `&near=`-parametern, originalets Playwright-test (ersatt av `tools/depthprecision-check.mjs`, ett rent nodprov), ändringslogg och dokumentation. Västra fasadens fönsterkarmar (1,5 cm, `facade`-batchen) är liksom i originalet inte förskjutna.

Verifiering: `npm test`, `npm run build`, `node tools/depthprecision-check.mjs` och Chromium (SwiftShader) före/efter av gata, innergård, L1007, garage och flygvy: inga sidfel, oförändrade ritanrop. SwiftShader har flytande djup och z-fightar aldrig, så själva flimret kan inte visas där; ingen GPU-bekräftelse.

## Takytor och takkollision för omgivande byggnader, #64

Importerad från `af78fcf2` (original #1274): `addSurroundingRoofWalk` i `src/surroundings.js` registrerar takytor och fasadväggar i `userData.walk` för alla omgivande byggnader i `SITE.blocks` (Villan, HepCat Store etc.) samt skolans växthus och skolmuren. `buildingRescue` i `src/farwalk.js` inkluderar även omgivande kvartersblock med stil.

Verifiering: `npm test`, `npm run build` och webbläsarkontroll i Chromium.


## Parkering bakom HepCat, #67

Importerad från `fd6c9f74` + konflikträttelsen `f76c7cc9` (original #1278): `src/parkinglayout.js` (ren layout av p-rutor längs servicevägar), `PARKING_LOT` i `src/config.js`, terrängföljande asfalt, rutlinjer och kantstråk i `src/sitebackdrop.js` (ingår i befintlig `access`-mesh, inga nya ritanrop). Polygonerna `145221623` (Sankt Thomas/Klockhuset) och `44447969` (Östra campusparkeringen) ersätter de tidigare små platshållarpolygonerna med originalets OSM-underlag från #1262 (`capacity` är en *gissning*). Alla mått är gissningar. Asfalten delas upp i högst 1,0 m långa trianglar (originalet 3,0 m) så att den följer terrängens rutnät; några smala gröna streck återstår vid en terrängkant.

Inte importerat: parkerade bilar (`eastlot.js`, kollision i `farwalk.js`), eftersom bilmodellen (`streetlife.js`) saknas nedströms; då behövs inga bilkollisioner. Inga personliga resurser, spelinslag eller nätverksanrop. Övriga #1262-ändringar av gårdar och vägar är inte importerade här.

Verifiering: `npm test`, bygg och Chromium-bilder (dagsljus) före/efter av båda parkeringarna utan sidfel.


## Gångbara tak för alla kartlagda byggnader, #68

Importerad från `bfa0bc75` (original #1294): `src/buildingroofs.js`, polygonytor med hål och 20 m-rutnät för uppslag samt `Roofs.walls(y0, y1, x, z)` i `src/roofs.js`, `roofY(x, z)` på varje bakgrundsbyggnads post (`sitebackdrop.js`, `southbackdrop.js`, `campusfacades.js`, `schoolfacade.js`, `karpfacade.js`), `BUILDING_ROOFS` i `src/config.js` (*gissning*) och anropet i `surroundings.js`. Nedströms skickar `src/navigation.js` besökarens position till `Roofs.walls` (originalet: `player.js`). Endast kollision: inga meshar, inga ritanrop. Originalets `tools/roofaudittest.html` bygger på spelarmodulen och jetpacken och är inte importerad; `tools/roofaudit-check.mjs` är den nedströms motsvarigheten (54 tak: man landar på varje tak, ringväggarna serveras). Inga poäng- eller första-besök-räkningar, ingen jetpack. Takväggarna är bara 5 cm över taklinjen: de stoppar en kropp som överlappar takets sida, medan den som står på taket kliver över dem (som i originalet).

Verifiering: `npm test`, bygg, `tools/roofaudit-check.mjs` (54 av 54), Chromium-bilder före/efter av landning på Klockhusets, ett västligt kvarters och Östra paviljongens tak.

## Gröna glipor genom asfalten, #70

Egen rättning (ingen uppströmsändring): asfalten bakom HepCat samplar marken i 1,0 m-trianglar och kunde hamna någon centimeter under terrängmeshens veck (mätt: upp till 1 cm under markytan längs z 14, x 49 och x 74). Backdropens `access`-material (`src/sitebackdrop.js`) har nu samma djupförskjutning som övriga dekaler (`DECAL_OFFSET`), alla lyft behåller sin inbördes ordning, inga nya draw calls.

Verifiering: Chromium-bilder i dagsljus före/efter från flera vinklar (grön strimma före, borta efter), `npm test`, bygg, inga sidfel.

## Busshållplats Sankt Lars och cykelväg mot Circle K, #71

Importerad från `5790fc4d` (original #1301): `src/busstop.js` (plattform, kantsten, taktil list, glasväderskydd, bänk, papperskorg, hållplatsskylt utan logotyp och riktningsskylten "Circle K", fyra sammanslagna meshar), `src/busstopgeo.js` (ren geometri), `SITE.busStop` i `src/config.js` (OSM-plattform 189432570, skärmtak-nod 2000527685; alla mått *gissningar*), skärmtakets tre glassegment som kollision (`farwalk.js`), träd och buskar hålls borta från plattformen (`clear` i `riverpark.js`), cykelvägen mot Circle K (OSM 61112061) ritas nu ända till `backgroundGround.x1 - 10` (tidigare klipptes den vid x 220), `tools/busstopgeotest.mjs` och OSM-underlaget `docs/references/surrounding-views/bus-stop-sankt-lars-2026-10-18.json`.

Anpassning: nedströms är vägarna 36918923 och 189432572 uppdelade annorlunda än i originalet (långa vägar längre söderut), så bussfickans korta delar (36918923-stumpen, tillfarten 95035967 och 189432572 vid korsningen) lades till i `SITE.south.access`; testet kräver därför "minst fyra" vägar och att 95035967 finns. Originalets ändringslogg, `perfcount`-läget och dokumentationsrader ingår inte (ingen ändringslogg/perfcount nedströms). Inga personliga resurser, spelinslag eller nätverksanrop.

Verifiering: `node --test tools/busstopgeotest.mjs`, `npm test`, bygg och Chromium-bilder i dagsljus före/efter av hållplatsen och cykelvägen.


## Höjdrutnät och terräng, #69

Importerad från originalet: `73a4aeb5` (`data/elevation.json`, `tools/elevation_grid.py`, `tools/elevationcompare.cjs`, `tools/elevationtable.py`), `6d4870fb` (`src/elevation.js`, genererade `src/elevationgrid.js` via `tools/elevation_js.py`, `ELEVATION` i `config.js`, `terrainY`-blandningen och nordliga terrängrader i `surroundings.js`, adaptiv `pathStrip` i `roads.js`, nordplattan i `world.js`, hårdbelagda ytor i `sitebackdrop.js`), `4e54125d` (`TERRAIN_FAR`, glesare terräng långt från kvarteret) samt `75da731b` + `778e174b` (byggnadsplattor `makeBuildingPads`, fält och parkeringar i `southbackdrop.js` skurna längs terrängen).

Källa och licens: Copernicus DEM GLO-30, "Contains modified Copernicus data"; texten finns i `THIRD_PARTY_LICENSES.txt`. Rutnätet är 10 m och rent ytmodell-baserat (marknivå uppskattad ur ytmodellen), registreringsnoggrannhet ca 3-5 m. L1007:s kvartersnivå (y 0 = innergården), garagelådan, Karpvägens/Sankt Lars vägs egna profiler och ådalen behålls (`ELEVATION.protect`/`river`); utanför följer marken rutnätet. Tunables är *guess*.

Anpassningar: originalets gångområde, jetpack och egna backdrop-delar (`paddock.js`) finns inte här; fält/parkeringar med hål behåller de gamla hörnhöjderna. Inte överfört: `156bfd34` och `c313adf9` (parkeringens asfalt skuren längs terrängmeshens egna rutnät, `cutAtTerrain`) - parkeringen bakom HepCat har redan egen lösning från #67/#70 (1 m trianglar och djupförskjutning, samma teknik som originalet senare tog över); #1309/#1310 kan bli ett uppföljande ärende om gröna glipor syns. Originalets prestandamätning (`perfcount`) finns inte i denna repo.

## Parkering och beläggning skärs längs terrängmeshen, #73

Importerad från originalet: `156bfd34` (#1309, `cutAtTerrain`/`clipHalf`), `c313adf9` (#1310, hårdbelagda ytor, kantstrimma och linjer skärs längs terrängens rutnät; delar helt under byggnader släpps) i `src/sitebackdrop.js` (filen är densamma som originalets `778e174b`), `terrainGrid`/`renderedTerrainY.grid()` i `src/surroundings.js` och `PARKING_LOT.mesh` i `config.js`. Brolinjen från #1271 ingår inte. #70:s djupförskjutning på `access`-materialet behålls (originalet har den också).

Mätning före: asfalten bakom HepCat var 8 192 trianglar (1 m); synliga gröna glipor i asfalten och sågtandade kanter på skolgårdens hårdbeläggning i dagsljus (vyer mot parkeringens östkant och Kunskapsskolans nordöstra hörn). Efter: ingen glipa i samma vyer, kantstrimman sammanhängande, ca 11 000 färre trianglar i parkeringsvyn (385 742 -> 374 020), oförändrat antal anrop. Verifiering: `npm test`, bygg, Chromium-bilder före/efter, inga sidfel.

## Gröna hål i gångvägarna, #74

Importerad från originalet: `2aad0296` (#1313): `pathStrip` i `src/roads.js` skär lutande kvadrer långt från kvarteret längs terrängmeshens rutnät och diagonaler (`terrainCuts`, `cutAtTerrain` flyttad hit från `sitebackdrop.js`, knäck inom 1 cm släpps), och `farGround.grid()` i `src/southbackdrop.js` ger de södra gångvägarna samma rutnät. Originalets ändringslogg och `perfcount` finns inte nedströms.

Verifiering: `npm test`, bygg, Chromium-bilder i dagsljus före/efter vid Sävsländegatan (grönt hål före, borta efter; svaga hårfina skarvar kvarstår). Originalets perfcount-topp var 988 466 trianglar (budget 1 000 000).

## Gröna hårlinjer i gångvägarna, #75

Importerad från originalet: `8801ca3b` (#1314): i `pathStrip` (`src/roads.js`) överlappar varje skuren bit sina grannar med 1,5 cm över skärlinjerna (kanterna flyttas utåt och höjden samplas om), så de hårfina springorna där grannen skärs annorlunda täcks. Inga extra trianglar.

Verifiering: `npm test`, bygg, Chromium-bilder i dagsljus före/efter vid Sävsländegatan.


## Hästhage med två ponnyer, #76

Importerad från originalet: `2fa7e79c` (#1280, hagen) och `90a1f669` (#1295, stättan vid grinden). Den kartlagda njurformade ängen söder om träfotgängarbron (OSM-fältet `237019759`, `SITE.south.fields`) är en inhägnad hage: stolpe-och-regel-staket med stängd grind, vattenho och tresidigt vindskydd i ett enda hörnfärgat nät (`src/paddock.js` `fenceGeometry`), ett slitet spår längs staketet i södra bakgrundens landnät (`paddockLandParts`, anropas från `src/southbackdrop.js`) och två ponnyer som ett instansierat nät med animation i vertexskuggaren (en ritanrop, 540 trianglar per ponny). Planen (`src/paddockgeo.js`) delas av kollision (`src/farwalk.js`: `fenceSegments`, `stileWalls`, `stileSurface`/`stileBase`), `src/navigation.js` (stättans ytor i `groundAt`) och djuren. `PADDOCK` i `src/config.js` (allt *gissning*) och hagens markfärg (`8362575` i fältlistan). Ponnyerna betar, står och vandrar lugnt mellan platser fria från träd, ån och staketet, och går fram mot staketet när ögat är inom 40 m; inget simuleras eller ritas längre bort än 280 m.

Medvetet inte importerat: all interaktion (originalets klappning från #1293 med pick-lådor, `targets()`, `pet()`, ljudet `nicker`), ponnyernas namn (personliga), `noDetail`/`warmDraw`-krokar och originalets `audio.js`-beroende. Ponnyerna är enbart miljö: nätet har ingen raycast och inget i `main.js` frågar efter dem. `?nopaddock` stänger av hagen. Betningen (#1315) överfördes i #78 och skydd i regn/snö (#1316) i #79, se nedan.

Verifiering: `npm test`, bygg, `node --test tools/paddockgeotest.mjs` och `CHROME_PATH=… node tools/paddock-check.mjs http://localhost:8238 /tmp/paddock` (ett staketnät och ett ponnynät, trianglar inom budget, ponnyerna håller sig inom staketet i 10 simulerade minuter, ritas/simuleras inte långt bort, strålar går igenom, grinden och staketet stoppar en riktig gång, stättan går att gå över), samt bilder från grinden, ovanifrån och vid stättan.

### Hästarna betar (original #1315, `94ba9c42`; här #78)

Importerad från originalet: `94ba9c42`. Hagens gräs är ett enda instansierat nät (`paddock-grass`, en ritanrop, ca 5 000 tuvor à 6 trianglar) vars höjd vertexskuggaren läser ur en grov grässmask (R8-textur, 1,5 m-celler; `Paddock.initGrass`, `eatAt`, `grassAt`, `uploadGrass`, `grassGeometry`, `grassMaterial`, `PADDOCK.grass` i `src/config.js`). Maskens startmönster slumpas per session (inget sparas); en betande ponny (huvudet nere) äter gräset framför mulen, gräset växer långsamt tillbaka, och ponnyerna föredrar långt gräs (`longPlace`, ändringar i `decide`/`stepPony`). Gräset döljs i snömånader (`registerSeasonal`) och när hagen är utom synhåll. Anpassningar: inga `noDetail`/`warmDraw`-krokar (finns inte här), ingen klappning/poäng/ljud. `tools/grazetest.cjs` ersatt av grästesterna i `tools/paddock-check.mjs` (en ritanrop, patchig mask, mulen betar, regrowth, snö döljer, ponnyerna betar och går under 10 simulerade minuter).


## Gångvägen under bron, #77

Importerad från originalet: `0fc23831` (#1317): i `buildRiverPark` (`src/riverpark.js`) klipps en gångvägsremsa inte längre bort när alla hörn ligger på en väg i plan om något hörn ligger under en brodäcksyta (`deckAt`). Sankt Lars väg korsar bron, så grusgången vid z 111 under vägbron fick tidigare ett glapp.

Verifiering: `npm test`, bygg, Chromium-bilder underifrån före/efter (glapp under bron före, sammanhängande grusgång efter; grusnätet 2032 -> 2040 trianglar).

### Skuggträd, skydd i regn och borta vid snö (original #1316, `d884dbb9`, `b61bf377`; här #79)

Importerad från originalet: `d884dbb9` (tre stora skuggträd), `b61bf377` (skydd i regn, borta vid snö; ändringsloggen `b0eb4cc4` ingår inte, projektet har ingen). `PADDOCK.trees` (`[x, z, skala]`, *guess*, samma lägen som originalet: minst 10 m innanför staketet, över 25 m från grinden, 35 m eller mer från ån) läggs i `src/surroundings.js` som kind `'big'` i de delade stam- och kronbatcharna: inga nya ritanrop, stammarna stoppar gång via `treeFeet`. Nya `src/paddockshelter.js` (`shelterSpots`, `RainWatch` med hysteres, `snowCovered`), `PADDOCK.rain` i `config.js` och `initShelter`/`shelterTick`/`shelterDecide` i `src/paddock.js`: i regn går ponnyerna (var och en med sannolikhet `chance`, minst en) under skjulet eller ett träd och står kvar tills det varit torrt i 20 s; i snömånaderna (`registerSeasonal`) går en synlig ponny först till skjulet och är sedan borta (skala 0, inte ritad, inte simulerad), osynlig hage ändras direkt, och de kommer tillbaka när snön är borta.

Anpassningar: projektet har **inget väder och ingen aktiv årstidsklocka** (`applySeason` anropades inte). Regninmatningen är därför tredje argumentet till `Paddock.update(dt, hidden, rain)` och drivs i appen bara av felsökningsparametern `?paddockrain=0..1`; ny felsökningsparameter `?month=1..12` anropar `applySeason` (vit mark, kala träd, ponnyerna borta i månad 12, 1, 2). Utan parametrar ändras inget för besökaren. Ingen klappning/poäng/ljud (originalets `targets()` och pick-filtret ingår inte).

Verifiering: `npm test`, bygg, `node --test tools/paddockgeotest.mjs` (träden och skyddsplatserna) och `tools/paddock-check.mjs` (nya kontroller: träden i `treeFeet`, stammen stoppar en gång, torrt väder, regn, slut på regn, snö med promenad till skjulet, tillbaka, osynlig hage), samt bilder av träden, en ponny under skjulet i regn och den tomma vinterhagen.

### Hästskjulet på jämn mark (original #1335/#1336, `937ac17e`; här #80)

Importerad från originalet: `937ac17e`. Skjulet står inte längre på en fast skyddspunkt (marken föll ca 0,7 m under fotavtrycket, så ena sidan hängde över sluttningen). `shelterSite` (`src/paddockshelter.js`, ren funktion) söker i ett 1,5 m rutnät inom 45 m från grinden efter punkten närmast den gamla platsen vars fotavtryck (`footprintGround`, 5x5 prover över skjulet + `PADDOCK.shelter.pad`) varierar högst `maxRelief` (0,2 m), ligger minst `edge` (8 m) innanför staketet med alla hörn inne, fritt från stammar och å, 9 m från tråget och med öppna sidan mot grinden. `fenceGeometry` lägger golvet vid högsta marken och drar stolpar och syllar ner till lägsta marken (+ `sink`). Alla värden är gissningar (*guess*) i `PADDOCK.shelter`. Skyddspunkterna (#79) och betesmaskens zon (#78) läser `spots.shelter` och följer det nya läget automatiskt.

Verifiering: `npm test`, bygg, `node --test tools/paddockgeotest.mjs` (syntetisk slänt och verklig terräng: gamla platsen förkastas, ny plats ryms) och `tools/paddock-check.mjs` (nya kontroller: jämn mark, innanför staketet, i sikte från grinden, jämnt under tråget).

### Gångvägar och vägar utan glapp och överlapp (original #1341, `f2330dde`, `53c46cd8`, `350c5196`, `0a934ac2`; här #81)

Importerad från originalet: `f2330dde` (`pathStrip` fick argumentet `trim` och `roads.js` `onVehicle`/`isVehicleWay`: fotstigar i parken och i väst/öst/nord-bakgrunderna klipps vid körbanans kant i stället för att ligga över asfalten; vägasfalt och trottoarer läggs på den renderade terrängen, `roadGround` i `surroundings.js`, mot gröna hål; en gruspassage vid Hus B ansluts, ny rektangel i `SITE.basementPaving` på (-27,63), *guess*; `tools/pathaudit.mjs`), `53c46cd8` (Karpvägen 6-8, 342815193 sluter vid gaveln, *guess*), `350c5196` (servicevägen 44447980 böjer in mot Östra långan, *guess*), `0a934ac2` (850235116 når Hus 130578354 och pathaudit räknar hopsatta ändar som anslutning, inte överlapp). Alla patchar gällde direkt: väg- och stigdata i väst/nord/park är identiska här.

Hus B-anslutningen är ren platsgeometri (en markbeläggningsrektangel), inget privat, och togs med. Sydbakgrunden har annan data här än i originalet, så `pathaudit` rapporterar två fynd som originalet inte har, båda lämnade utan ändring. (1) Den då felidentifierade lokala GC-kurvan145221588 (w3,5) vid(-14;137,5) slutar nära ån. Det belägger en modellerad strandanslutning, inte OSM-vägens ändpunkt; identiteten rättas i #133 nedan. (2) Dubblett 850235114/850235115 vid z ca 384-390: ligger söder om den ritade marken (z > 260) och `WALK` (z 250), varken synlig eller nåbar; ej tillämpligt. Övrigt i spelbart område: inga dead-end/gap/on-road.

Verifiering: `npm test`, bygg, `node tools/pathaudit.mjs` (inga dead-end/gap/on-road i det spelbara området, 20 `on-road (trimmed)` som klipps vid ritning), Chromium-bilder före/efter från markhöjd och uppifrån.


## Exakta gångbaneanslutningar, #82

Granskade källor: `8a7c0b6579454ab8b5c9a47f21e029f81d456823` och `8d06df34f9d2cacd7f00b698145b8fad2b2da0af` (original #1351). Importerat: `roads.js` och nya `polygoncut.js`, enbart anropsändringarna i `sitebackdrop.js`, `riverpark.js` och `surroundings.js`, samt Sankt Lars vägs avgränsade kartkoppling i `config.js`. Ingen hel config/world/import av personligt innehåll. Källfilerna för vägklippningen var identiska efter #81; omgivningarnas separata anpassningar har bevarats.

Gångbanornas färdiga trianglar klipps mot den ritade körbanans trianglar, fillet-ytor och rektanglar. Nya vägkantspunkter får markens renderade höjd. Även trottoarens överlapp med sin egen körbana i skarpa böjar tas bort. En redundant 1,58 m rätvinklig kartkoppling väster om Karpvägens mynning ersätts av en mjuk anslutning med 8 m radie (*guess*); bredderna följer sina kontrollpunkter. Befintliga undantag för gångvägen under broarna och befintliga materialbatcher bevaras.

Verifierat: `npm test`, `npm run build`, tre Node-prov för polygondifferens och sex Chromium/WebGL-kontroller i `tools/roadjunctiontest.html` (Three.js från projektets lokala beroende). 0 av 10567 kontrollerade ritade gångbane-/trottoartrianglars mittpunkter överlappar körbanemesharna; sned anslutning når båda exakta vägkanter, markplanet och bro-undantaget bevaras. Den byggda riktiga visningen kontrollerades med en 16 m promenad söderut över korsningen, oförändrade markörer i originalets lagring, inga sidfel och inga externa anrop. Skärmbilder uppifrån, från marken och över området granskades. Första privata gångprovet gick bara 10,67 m och nådde inte sin slutgräns; efter längre provgång passerade kontrollen utan produktändring. Ingen fysisk telefonprestanda påstås.


## Synliga ponnyer i vinterskjulet, #87

Granskad och överförd källa: `2d6994126e5c930015c390b258ead1a98ebfba50` (original #1352). Endast `restInShed`, årstidsövergångarna, vinterskyddets vägval och undantaget från hagens större avståndsputt i `src/paddock.js`, samt förklarande kommentarer i `config.js`/`paddockshelter.js`, har importerats. Befintliga två miljöponnyer, betning, regnskydd och avståndsculling bevaras. Vinterponnyerna står synliga på sina två platser under befintligt tak, går dit när hagen är i bild, placeras direkt när den är dold och går ut igen på sommaren. Ingen klappning, pick-targets, personnamn, poäng, hjärtan, ljud, originalets lagring eller Cloudflare har importerats. Projektets månad förblir en explicit felsökningsparameter (`?month=1`), utan ny väderklocka. Det ersätter #79:s tidigare dolda vinterponnyer.

Verifiering: `npm test`, `npm run build`, Node-geometri 8/8 och den verkliga visningens `tools/paddock-check.mjs` passerar (vinterpromenad utan försvinnande, största positionssteg0,489m, normala instansskalor, sommar, dold hage och återkomst; tidigare regn-, gräs-, staket- och stättakontroller bevarade). En separat kallstart av den byggda riktiga visningen med `?month=1` visar båda exakt på sina platser med skala1, ett ritanrop för ponnyerna, dolt gräs vid snö, inga sidfel eller externa anrop och oförändrade originalmarkörer i localStorage/sessionStorage. Både käll- och byggbilder av det bebodda vinterskjulet granskades. Första syntaxkontrollen upptäckte ett dubblerat lokalt testnamn; det rättades innan det verkliga webbläsarprovet kördes. Ingen fysisk telefonprestanda påstås.

## Lilla träbron vid hästhagen på jordramper, #86

Importerad från originalet: `8c15727c` (original #1337/#1338). Brons däck (`deckY` −3, OSM 51890085, `SITE.riverPark.woodBridge`) vilar inte längre på två lodräta brofästlådor som gjorde att man inte kunde gå upp; i stället slutar det på två jordramper med fall 0,125 per meter (`ramp.slope`, långt under `WALK.maxSlope`), sluttande sidor 0,6 (`flank`) och en brant framsida mot ån. `parkFillAt(x, z)` i `src/riverpark.js` är fyllnadshöjden, `groundY` (`src/surroundings.js`) ger `max(terräng, fyllnad)` (så gång, träd och hagen följer), gruset ligger i `park-paths`-batchen (+3 cm) och gräsbanken i `site-terrain`-meshen (`parkRampFill`): inga nya ritanrop. Träd, buskar och strandtuvor hålls utanför rampen (`parkFillFootprint`). `finish` exporteras från `src/roads.js`. Rampernas riktningar (`ramp.dirs`) är mot nästa punkter på parkstigarna 51890086 (NV) och 1432565773 (SÖ). Alla rampvärden är *guess*.

Anpassningar: denna repos hagstaket löper ca 2,8 m bredvid sydöstra rampen (originalets gjorde det inte), så `reach` är 2,5 m i stället för 3,6 m; staketet ligger då helt utanför rampens fotavtryck (kontrollerat mot `fenceSegments()`). Inget cykelläge, ingen ändringslogg och inga `riverparktest`/`farwalktest`-sidor finns här; kontrollerna ligger i `tools/farwalk-check.mjs` (hållen W-promenad över bron i båda riktningar, släta ramper). Kontrollerade, ej påverkade: vägbron och gång-/cykelbron över Höje å (deras fästen följer dalsluttningen).

Verifiering: `npm test`, bygg, `node tools/farwalk-check.mjs` (båda håll över bron, marken längs rampernas mittlinje utan steg och under 80 % av `WALK.maxSlope`), Chromium-bilder före/efter från sidan, båda ändar och uppifrån.

## Tätare gräs i hagen med 72 h återväxt, #84

Importerad från originalet: `bc35c6c2` (original #1342). Hagens gräs är en låg, tät "ruggig matta" i stället för få stora tuvor: varje tuva är två korsade fyrkanter (4 trianglar) och de fina stråna (`PADDOCK.grass.blades` per rad, tre rader) skärs ut i fragmentskuggaren (`grassGeometry`/`grassMaterial` i `src/paddock.js`). Fortfarande ett instansierat nät och ett ritanrop. Trianglar före/efter: 5 013 tuvor à 6 = 30 078 trianglar, nu 8 503 tuvor à 4 = 34 012 trianglar (budgeten i `paddock-check.mjs`, under 50 000, är oförändrad). Återväxten är 1/(72·3600) per verklig sekund, så en helt betad hage är lång igen efter 72 timmar, också när besökaren är långt borta (`growGrass` körs före avståndsputten i `Paddock.update`). Grässmasken sparas (högst var 20:e sekund och vid `pagehide`) med tidsstämpel i `localStorage`-nyckeln `kvarteret-lunden.paddockGrass` och hinns ikapp vid nästa besök (`loadGrass`/`saveGrass`); slumpade startfläckar används bara när ingen giltig sparad mask finns. Lagring som saknas eller kastar ger bara en ny slumpad hage (try/catch). Alla värden är gissningar (*guess*) i `PADDOCK.grass`.

Anpassningar: eget nyckelnamn (rör aldrig originalets nycklar), ingen ändringslogg, `tools/grazetest.cjs` finns inte här utan kontrollerna ligger i `tools/paddock-check.mjs` (72 h med simulerad klocka, ikapphämtning av sparad mask efter 36 h, blockerad `localStorage`). Gräset döljs fortsatt vid snö och långt avstånd.

Verifiering: `npm test`, bygg, `node --test tools/paddockgeotest.mjs`, flera körningar av `tools/paddock-check.mjs` samt Chromium-bilder före/efter från markhöjd, nära hästarna och ovanifrån.


## Finare höjdreferenser för Höje å, #85

Granskad källa: `9040a306ce59c4fe220385affb30972f58316e6d` (original #1349). Importerat enbart `tools/riverheight-api.mjs` (kommentaren anger detta ärende), `docs/references/elevation-hoje-a/point-api-2026-10-19.json` och `archive-metadata-2026-10-19.json`. Båda JSON-filerna är byteidentiska med originalets öppna referensleverans. Verktyget använder den publika visningens befintliga `SITE.river.path`/`geo.anchor`. Publicsidan saknar `sitegeo.js` och `DAY`; endast den granskade inversa kartomvandlingen från originalets `sitegeo.js` och dess 58° registreringsriktning har därför lagts lokalt i Node-verktyget, utanför den byggda appen. Inga privata resurser eller tjänster tillkommer. Runtimeprofilen överförs separat i #90 från original #1350.

Källa: Lantmäteriet Markhöjdmodell via [kart-api](https://kart-api.se/en/guides/elevation-sweden/), CC BY 4.0, RH 2000 enligt leverantören. Punkt-API:t uppger en 1 m källgrid; detta är en tredjepartsexport och inte en hämtad original-GeoTIFF eller egen kontroll av mättidpunkt. Referensen innehåller 60 giltiga svar utan NODATA: alla 19 mittlinjeankare, fem tvärprofiler över ±24 m och ett markprov vid modellens origo. Kommunarkivets URL, SHA256 och storlek är bevarade i metadata; binärfilen på 114617592 byte importeras inte. Dess zoom15/256 px motsvarar ungefär 2,693 m per exportpixel och höjdsteg 0,1 m, trots filnamnets 1 m.

Den ungefärliga modellregistreringen är fortsatt 3–5 m. En finare källgrid gör inte läget inmätt; en mittlinjepunkt kan hamna på strandkanten. Markmodell vid vatten är inte bathymetri eller aktuellt vattenstånd. Markprovet 14,36 m RH 2000 vid origo är inte ett verifierat lägenhetsgolvdatum; `SITE.terrain.ref.plus` förblir null. Tvärprofilernas provavstånd är valda för analys och är inte inmätta åbredder.

Kör separat från appen: `node tools/riverheight-api.mjs OUTPUT.json`. Utan cache hämtar det högst 100 avgränsade, sekventiella API-svar (60 med nuvarande kartlinje), med 20 s timeout och paus mellan anropen. Inga konton, nycklar eller credentials behövs. Varje färdigt svar sparas för återupptagning; avbrutna exporter är uttryckligen ofullständiga. En kopia av den incheckade exporten kan återläsas helt offline utan nya anrop. Verktygets `issue:1349` är ursprungligt källärende. Inga höjdanrop sker i den publika visningen, och denna import ändrar ingen terräng, bro, gångbana eller vattennivå.

Verifierat: 60/60 punkter återlästa med `globalThis.fetch` avstängd, 0 NODATA och identisk punktmängd/koordinatvalidering. Första återläsningen visade att originalets `sitegeo.js` saknas här; den ovan beskrivna lokala verktygsanpassningen löste det utan appberoende. JSON-filerna är byteidentiska med källan (SHA256 `6e1a9d10e16dd48cee089e5fdc654d702ebe1b5cb0efb121ddfc08fc1185b89c` respektive `9659a09370657a7430f4d581f8cfbf4dfad2a467cac7c291acac72345c7ee16a`). `npm test` och bygge passerar; den levererade appgrafen är oförändrad med 79 moduler, samma buildversion `ebf4feb98a73bd953163bbcb` före/efter importen. Varken referensfiler, verktyg eller höjd-API finns i `dist/`. Ingen ny scenbild behövs för denna referensimport; runtime och dess visuella verifiering ligger i #90.


## Relativ fallprofil för Höje å, #90

Granskad källa: `4ea227616423b21139f9fefa57915910e60c6d42` (original #1350), med referenserna redan importerade i #85. Överfört de rena miljöändringarna i `riverbridge.js` och `riverpark.js`, enbart `SITE.river.fall` i config, tolkningsrapporten, `tools/riverfall.mjs` och anpassade profil-/gångtester. Jämförelsen före import visade endast bevarade kommentaranpassningar i de två miljömodulerna. Originalets Player, main, plask/ljud, jetpack, cykelspel, personligt innehåll och Cloudflare har inte importerats.

Medianen av 171 parvisa lutningar från de 19 mittlinjepunkterna är −0,0009170995546035121 m/m, omkring 0,482 m fall över 525,646 m. [Tolkningsrapporten](references/elevation-hoje-a/fall-interpretation-2026-10-19.json) innehåller källhash, råvärden/trend, residualer och begränsningar; den reproduceras offline med `node tools/riverfall.mjs`. Lantmäteriet via kart-api, CC BY 4.0. Detta är tolkad relativ marktrend, inte uppmätt vattenyta, flöde eller undervattensbotten. Befintliga uppskattade nivåer förankras vid vägbrons centrum; djupet 0,6 m och strandmarginalen 0,7 m behålls som antaganden. Inget absolut lägenhetsgolvdatum antas.

`riverAt.along`, `riverFallAt`, `waterYAt` och `shoreYAt` ger samma längdprofil till vatten, botten/strand/ådalsplan och vegetation. Ådalens yttre profil övergår mjukt till befintlig terräng inom 32 m. Jordrampens nedre framkant följer lokal strand; gångbar ramptopp och brodäck behålls. Native-jämförelser visar identisk fast brogeometri och stigkontroller/bredder mot källbasen 387f802e. Den publika `waterBlocked`/`waterRescue` använder en geografisk gångspärr och återkomst på faktisk mark, utan konstant vattenhöjdsjämförelse. Den befintliga policyn och navigationen bevaras och följer de graderade marknivåerna.

Verifierat: `npm test` (79 moduler) och bygge, Native-profilprov 5/5 och byteidentisk offline-reproduktion av rapporten; `tools/farwalk-check.mjs` 23 PASS/CLI0, inklusive båda småbroriktningarna och tre lokala vattenåterkomster. I den byggda riktiga visningen följer faktiska vattenmeshtrianglar de lokala nivåerna vid tre ankare (största avvikelse under 0,3 mm), total nivåskillnad 0,48207 m; en faktisk 32 m promenad går under båda broarna och tre verkliga Navigation.rescue-återkomster är torra. Inga sidfel eller externa anrop och oförändrade originalmarkörer i localStorage/sessionStorage. Före- och byggbilder vid vägunderfarten, träbrons ramp, västra stranden och översikt granskade. Den första privata promenaden var för kort vid befintlig gånghastighet; provtiden förlängdes, utan produktändring.

Det tidigare geografiska återkomstfelet vid ankare 14 (punkten cirka 7,8 cm innanför gångspärren) rättades i #91: `waterRescue` stegar nu ut längs åns normal tills punkten ligger minst 0,15 m utanför gångspärren (bredd/2 + `WALK.wade`) för närmaste åsegment, och profilprovet har inget undantag längre.


## Vinterskjul i hagen, #92

Importerad från `24e72f89` och `8cd6788` (original #1345): `src/shelterwinter.js` (halm på marken inne i skjulet, girlang längs frontbalken och 16 varma lampor i två sammanfogade nät, 3 362 trianglar), enbart `PADDOCK.shelter.winter` i `src/config.js` och två små krokar i `src/paddock.js` (bygg efter skjulet, synlig bara i snömånaderna och inom hagens ritavstånd, samma culling som ponnyerna). Inga extra ljuskällor, texturer, skuggor eller kollision; skjulets placering och ponnyernas vinterplats är oförändrade. Originalets heldagscykel/nattläge, tester (`shelterwintertest.cjs`), ändringslogg och dokumentation har inte importerats; den här visningen har ingen dygnscykel, så natt kan inte testas.

Verifiering: `npm test`, `npm run build`, Chromium (`?month=1` och `?month=7`): vinter 2 nät/+2 ritanrop, sommar dolt, dolt på långt avstånd; bilder nära/långt bort; ny kontroll i `tools/paddock-check.mjs`.


## Statiska dörrskyltars telefonminne, #93

Granskad källa: original `2ab388fca76e6a223406127f361e961ccecb0926` (#1359). Enbart användningen av befintliga `freeCanvasAfterUpload` för den gemensamma statiska atlasen i `core.buildFlatDoors` har förts över. Samma byggare används av hus A/B/C/L. Ingen import av originalets main, config, spegelstyrning, personliga data, spel eller tjänster.

Den publika visningen saknar originalets512px-uploadtak och adaptiva spegelmål. Den verkliga telefonprofilen här visar maxTextureSize8192 och initial CPU-canvas60512192byte (57,7MiB), avsevärt mindre än originalets. Ett nytt512px-tak skulle därför sänka publik skyltkvalitet. Originalets tidiga nedskalning och spegeländring överförs inte; full GPU-upplösning bevaras och befintliga dynamiska hissdisplayer kan ritas om.

De fyra faktiska atlaserna är1024×384(L),1024×776(A),1024×584(B),1024×1352(C): totalt12681216byte CPU-källbitmap. Komponentprovet laddar upp varje verklig atlas och jämför referens- och kandidatpixlar i WebGL: största skillnad0 för alla fyra, med oförändrade dimensioner på GPU. Telefonens fyra CPU-bitmappar blir totalt16byte efter första uppladdningen, datorns behåller12681216byte. Denna möjliga besparing på12,09MiB uppstår först när alla atlaser har visats/laddats upp; dolda oanvända atlaser behåller full upplösning.

Den faktiska källvisningens rutt område→trapphus→L1007→L1004→L1201→hage visade bara uppladdad L-atlas: före59015184byte CPU-canvas, efter57442324 (1,5MiB mindre). Ingen minskning vid start innan atlasen syns. Matchande GPU-texturallokering vid L1201 är34306116byte både före/efter; datorns CPU-canvas67609628byte är oförändrad. Enstaka automatiska bildrutor i den långsamma SwiftShader-rutten samplas asynkront och används inte som exakt ritanrops- eller FPS-jämförelse. Komponentprovet isolerar bild- och atlasbeteendet.

Verifiering: `tools/staticcanvas-check.cjs`10/10PASS, CLI0, före/efterbilder öppnade; dynamiska labels kan ändras efter upload. Den verkliga mobilvisningen testades med native WEBGL_lose_context: exakt en omladdning, samma position[2.8,0,1.4], aktiv visning återupptagen; andra återställningen inom60s visar den befintliga manuella omladdningsrutan utan loop. Inga JavaScriptfel eller externa anrop; originalets lagringsmarkörer oförändrade. Den byggda visningen (`ec2ad3ea8453d4a91d096337`) har samma telefonbesparing och atlaspolicy, utan JavaScriptfel/externa anrop och med ursprungliga lagringsmarkörer kvar; byggbilder öppnade. `npm test` granskar80moduler och bygget passerar. Detta är Chromium-emulering, ingen fysisk iPhone- eller kraschfrihetsgaranti.


## Flodsökning och kollisionsnärhet, #94

Granskad källa: `ba5db2f9ad167ee69c68a5be85b209e5c6c5a648` (original#1358), jämförd med publik baslinje `0afb8bd05853e4bda079717d3d527a238bf82a3d`. Den publika appen hade samma upprepade `riverAt`-skanning efter fallprofilen#90. Scanningen bygger nu inte nya mellanposter för varje närmare segment; efteråt beräknas den vinnande posten och senaste identiska punkt återanvänder sitt svar. De granskade anroparna läser posterna utan att ändra dem; flodkoordinaterna är statiska. Alla numeriska resultat och första vinnaren vid lika avstånd bevaras.

Originalets Player, cykel, isFree, spel och Cloudflare kopieras inte. Den publika Navigation har en motsvarande kostnad i `pushOut`: avlägsna segment avvisas med samma konservativa radieomslutande rektangelprincip. För närliggande segment körs originalets exakta avstånd och förflyttning. Fasta/rörliga segment itereras i samma ordning utan att kopieras till en stor kombinerad lista för varje delsteg, även i trappans extra väggpass. Inga kollisionsmått eller modeller ändras.

Differentialprov:20 000 flodposter inklusive ankare/mittpunkter/upprepade punkter och 20 000 exakta kollisionsbeslut/slutpositioner passerar (131 verkliga kontakter). Antalet Math.hypot i kollisionsmängden minskar15 587→715. Sju uppvärmda par på denna Node-värd gav medianer:

| Kontroll | Före | Efter |
| --- | ---: | ---: |
|20 000 olika flodpunkter |34,47ms |24,74ms |
|Samma punkt tre gånger per flodpunkt |101,71ms |25,36ms |
|20 000 kollisionsfall |1,28ms |0,75ms |

Det är avgränsade CPU-mätningar, ingen fysisk mobil-FPS. Fulla Chromium-gångprovet passerar24/24 både före/efter, med byteidentisk textutdata inklusive samtliga slutpositioner, underfarter, broar, vattenåterkomst, kanter och skolområdet. Total process22,35→19,92s inklusive webbläsarstart, värld och bilder; detta är inte en isolerad bildrutetid.

`npm test` (80moduler), bygge och den byggda appens `browser-check.mjs` passerar. Dator/mobil, gång/dörrar/mätning och faktisk touchinmatning fungerar, inga JavaScriptfel eller externa anrop, originalets lagringsmarkörer kvar. Före/efterbilder vid å/underfart och byggbilder hemma/på mobil har öppnats. Byggversion `600987ebc190ba95670396cb`; ingen ny resurs, tjänst, lagring, personlig kod eller spelkod.


## Fasta lampor vid parkstråken, #95

Granskad källa: `e6f5ce4e20b319e864e42be487820ffb09319171` (original#1363). Överfört enbart den rena placeringsmodulen `src/pathlamps.js`, `PATH_LIGHTS` i config, de avgränsade street.js-instans-/skenändringarna och callbacks till `renderedTerrainY`/`treeFeet` i surroundings.js. De tre befintliga lampbatcherna delas. Originalets Player, main, dygnscykel, tidskontroller, personligt innehåll, spel och Cloudflare har inte importerats. Configblocket är oförändrat. Den publika placeringsmodulen har dessutom en riktad anpassning: befintliga parkFillFootprint håller stolparna utanför träbrons hela jordramp, efter att en verklig marktriangelkontroll hittade en2,215m begravd fot i första importen (originaluppföljning#1378). Inga nya mått behövs; samma befintliga frigång används. beroendena använder publicsidans befintliga flod- och haggeometri. Dess bredare hagstaket skyddas genom det lokala outline-värdet.

Elva redan kartlagda OSM-stråk ger 40 stolpar före trädinput efter rampundantaget (källversionen gav41). Placering,4,6m höjd,18m mellanrum och övriga avstånd är antaganden. Algoritmen provar andra sidan när korsning, byggnad, träd, vatten, bro eller hage upptar första sidan; alla gångstråk hålls fria. Stolpar och ljusfläckarnas hörn följer verklig terräng, gamla väglampor behåller exakt sina matriser och ljusmesh-prefix. Inga nya ljuskällor/materialbatcher eller texturer.

Publicsidan förblir i dagsljus: stolparna syns som fasta miljöobjekt med släckta huvuden/markljus. Befintlig generisk street.update(night) bevaras utan nytt användarnattläge. Node3/3 och WebGL-komponent8/8 passerar: samma22dag/24natt-ritanrop som baslinjen när batcherna redan är synliga, +8000dag/+22400natt-trianglar, markavvikelse under1µm i lutande komponent och byteidentiska gamla väglampor. Nattkontrollen tvingar komponentens befintliga update, inte appens dygnscykel. `npm test` granskar81moduler och bygget passerar (`23b4575086f004bdddba7c09`).

Den byggda riktiga visningen kontrollerades i Chromium vid1000×700 och390×844. Alla40 nya stolpfötter stämmer med faktiskt ritade site-terrain-trianglar (max0,000000371m); en1,20m promenad längs parkstråket har ändliga positioner. Släckta huvuden och dolt markljus i appens dagsljus, inga JavaScriptfel/externa anrop och originalets lagringsmarkörer kvar i båda profilerna. Park-/hagebilder för dator/mobil och komponentbilder öppnade. Ingen fysisk telefonprestanda påstås.


## Föräldratak för delärendens prioritet, #101

Granskad källa: original `d6455555394e870aab1b464513d3816475f7871b`
([originalärende #1394](https://github.com/solwation/lunden-3d-apartment/issues/1394)).
Enbart den neutrala workflowregeln i `CLAUDE.md` och `.claude/commands/orkester.md` har anpassats.
Delärenden ärver normalt förälderns prioritet, får ligga lägre och får aldrig överstiga någon förälder i kedjan,
även när de är buggar. Agenter rättar för höga barnprioriteter vid skapande, ändrat föräldraskap/omprioritering
och före köval. Redan lägre prioritet och aktivt ägarskap bevaras.

Backloggranskningen omfattade båda repornas hela öppna köer, GitHubs föräldrafält samt titlar, body och
kommentarer. Tio öppna delärenden med dokumenterat föräldraskap hittades; inget låg över sitt föräldratak.
Överföringslänkar, beroenden och överlappande önskemål behandlas inte automatiskt som föräldraskap.
Ingen appkod, resurs, lagring, personlig information, spelkod eller tjänsteintegration har importerats.
Verifiering: `git diff --check`, `npm test` och `npm run build`; ändringen påverkar enbart arbetsinstruktioner.


## Vindskydd närmare staketet, #102

Granskad källa: `bcd8c24655cf87244df9b8d405db678c8e94b6c2` (original#1395).
Selektiv import av den rena `relocateShelter`-funktionen och dess geometriimport i
`src/paddockshelter.js`, `PADDOCK.shelter.cornerClear/move` i config samt det lilla
placeringsblocket i `src/paddock.js`. Inga hela originalfiler har ersatt publika filer.
Två riktade nativeprov har anpassats till denna visnings markfunktioner. Ingen terräng,
modellstorlek, stödbyggare, vinterdekor, väderregel eller offentlig navigationspolicy ändras.
Personliga interaktioner, namn, hjärtan, poäng, ljud, bilder och tjänster har inte importerats.

Förskjutningen11,5m österut/1m norrut och rotationen−30° om skjulets mitt är antaganden.
Skjul och ho behåller inbördes avstånd och orientering. Befintligt0,2m-relieftak,
8m-centrummarginal och 2,5m-hörnmarginal bevaras. Hela hon ska ha1,5m passage till
staketet och ligga inom befintlig0,3m-relieftolerans. Förslaget används bara när den
faktiska marken och befintlig träd-/åfrigång godkänner båda; annars behålls gamla platsen.

Den riktiga publika solverns föreframe är skjul(-137,603305;229,098505; yaw1,869295)
och ho(-125;230; yaw3,927339). Efter: skjul(-126,103305;228,098505; yaw1,345696)
och ho(-115,639270;235,180875; yaw3,403740). Närmaste staketavstånd minskar
15,442756→9,365019m; publicsidans faktiska relief är0,098983→0,142796m.
Grind och stätta är oförändrade. Nuvarande publicmark accepterar alltså förslaget
utan den separata höjdimporten#98; gemensamma filer innebär inget hårt beroende.

Verifierat: `npm test` granskar81moduler, `npm run build` passerar och nativeprovet
är10/10. Hela `tools/paddock-check.mjs` passerar, inklusive regn/torrfördröjning,
synliga fullstora vinterponnyer utan försvinnande, sommar, culling/återkomst, fysisk
staket-/grindstopp och hållen W över stättan (1,12m). Befintliga budgetar behålls:
staket8330tri<12000, ponny540tri<700, vinterdekor3362tri<3500 i två nät och
8509grästuvor/34036tri<50000 med ett gräsritanrop. Före/efterbilder från grind,
front och ovanifrån har öppnats och granskats av dirigenten. Grindvyn är36ritanrop/
230154tri både före/efter; front-/ovanifrånvyer följer det flyttade objektet och får
andra bildfält, så de är inte ett isolerat prestandamått. Inga JavaScriptfel/externa
anrop; originalets lagringsmarkörer kvar. Första privata bildförsöket fick timeout
vid startklickets navigationsväntan; loopen pausades efter verklig World-init före
omtaget som passerade. Chromium-emulering, ingen fysisk telefonmätning.

Den färdiga byggnaden `472a42eed594b78b53319fb2` har också kontrollerats i riktig
Chromium: samma nya placeringsram, två fullstora modeller på rätt vinterplatser,
3362dekortrianglar/två nät, inga interaktionsmedlemmar, inga JavaScriptfel eller
externa anrop och oförändrade markörer i originalets lagring. Byggbilden öppnad.


## Vintertäcken till miljöponnyerna, #103

Granskad källa: `90d1632c17fa66ceb0e29e99c65c145fac2fa0aa` (original#1397).
Importerat enbart den nya neutrala modulen `src/ponyblanket.js`, det avgränsade
`PADDOCK.blanket`-blocket och en import/ctorkrok i publicsidans `src/paddock.js`.
Befintlig publik ponnymodell, mark, skjulram och navigations-/väderbeteenden bevaras.
Originalets personliga ponnyer, klappning, hjärtan, poäng, ljud och matning har inte
importerats; inga bilder, nya resurser, lagringsnycklar eller tjänster tillkommer.

Täcket är en enkel öppen drapering över den befintliga stela bålen,70trianglar per
täcke i ett enda tvåinstansnät. Blå/burgundyfärg, sex tvärsnitt,2,5cm frigång och
70cm fållhöjd i modellens befintliga1,32m-lokalram är antaganden. Det är inget
klädsystem eller tygsimulering. Huvud, hals, ben och svans är fria att animeras.
Nätet delar kroppens faktiska `instanceMatrix`-buffer och är dess barn med samma
bounds; flytt/rotation/skala behöver ingen duplicerad uppdateringslogik. Samma
snömånader styr synlighet, och parent-/distans-/frustumculling bevaras. Inga nya
ljuskällor, texturer, skuggkastare eller raycast. Ingen höjdimport#98 behövs för
att följa den redan byggda kroppen.

Anpassning: källhänvisning i kommentarer, neutralt nativeprov och ett eget publikt
`tools/ponyblanket-check.mjs`. Originalets klapp-/poäng-/matningsprov har inte
kopierats. Den publika browserkontrollen använder verkliga vinterbeslut/gång från
giltiga befintliga waypoints, granskar båda färgerna från fria vinklar och i stallet,
sommar/culling/återkomst samt saknade personliga interaktions-/matningsmedlemmar.
Originalets separata vinterstartbudgetavvikelse#1404 överförs inte som en tillåten
budgetavvikelse här; den publika visningen mäts för sig med oförändrade gränser.

Verifierat: native3/3, `npm test` granskar82moduler och bygget passerar
(`017b54c83c8396d5c9a5df37`). Riktigt publikt browserprov6/6ALLPASS/CLI0:
fryst vintervy47→48anrop och 258622→258762trianglar, alltså exakt+1/+140.
Sommaren, dold parent och långt avstånd ger0täckanrop; återkomst ger1 med samma
buffer/material. Faktisk vintergång0,68m/benamplitud0,492; inga personliga
interaktions-/matningsmedlemmar, inga JavaScriptfel/externa anrop och originalets
lagringsmarkörer kvar. Båda sidofärgerna, bebott vinterstall och sommarbild är
öppnade och granskade av dirigenten. Chromium-emulering, ingen fysisk telefon-FPS.

Den färdiga publika byggnaden har dessutom kontrollerats på390×844touchprofil:
båda vinterponnyerna står i rätt stall med faktisk instansskala0,99999997 och
exakt delad täckmatris. Täcke av/på ger31→32anrop/203522→203662tri, fortsatt
exakt+1/+140. Inga personliga interaktions-/matningsmedlemmar, JavaScriptfel,
externa anrop eller ändrade originalmarkörer; byggd mobilbild öppnad.


## Lampor längs fler kartlagda vägar, #96

Granskad källa: `15f9b00569e194bfcc4382fa66955b974dbcc134` (original#1371).
Selektivt överfört `src/roadlamps.js`, enbart `ROAD_LIGHTS` i config och de små
instans-/poolkrokarna i `street.js`. Publicsidans #95, inklusive brojordrampens
placeringsskydd och callback till faktiskt ritad terräng, är bevarad. Inga hela
blandade källfiler, main, personliga resurser, spel, dygnscykel eller tjänster
importeras. Ingen terrängändring eller konkret höjdimport#98 krävs.

Kartlagda vägmittlinjer ger antagna kompletterande stolpplatser i fem regioner:
lokalvägarna Sankt Lars väg/Karpvägen samt väster/norr/öster/söder. Höjd6,2m,
32m steg,0,65m kantavstånd, frigångar och skenets form är visuella antaganden,
inte inmätta armaturer eller byggfakta. Algoritmen undviker kör-/gångbanor,
hållplats, byggnader, träd, vatten, brodäck, hagstaket och parkeringspolygoner
och provar motsatt sida. Den befintliga publika jordrampen innehåller inga
vägstolpkandidater; inget nytt terräng- eller rampingrepp har behövts.

Stolpar, huvuden och ljusfläckar delar de tre befintliga batcherna. Tidigare väg-
och parkstolpars matriser och ljusfläckarnas vertexprefix är byteidentiska.
Visningen är fortsatt dagsljus med släckta huvuden/dolda markfläckar; bara den
befintliga komponentens generiska nattstyrning testas, inget nytt nattläge.

Publik importanpassning: två nya kandidater söder om terrängnätet skulle med
källans klampade terrängcallback sväva0,47044m respektive0,13605m över befintlig
`south-land`. Endast nya väginstanser och deras poolhörn använder därför
`roadLampGround`: utanför `SITE.backgroundGround.z1` samplas samma befintliga
parkplan (`SITE.terrain.park - .01`, exakt−3,01m) som southbackdrop. Inga gamla
instanser/prefix eller markmeshar ändras. Gränsen följer config även vid framtida
höjdimport. Det första markprovet och de båda felkandidaterna är bevarade i
`browser-before-ground-adaptation.log`; den första loggen använde också ett
felaktigt lånat originaltak och enbart huvudterrängen. Public har inget generellt
dokumenterat370-anropstak; relevanta kontroller är oförändrade batcher,
komponentens22dag/24natt-anrop och <50000extra natttrianglar från källkravet.

Verifiering: native8/8, komponent8/8, npm83moduler och byggPASS. Full publik
World11/11 per desktop/mobilprofil, inga JS-fel/externa anrop och orörd
originallagring.130nya/179totala stolpar i befintliga22barn, fördelat21/3/22/28/56
på lokal/väst/nord/öst/syd. Gamla matriser/poolprefix byteidentiska. Samtliga130
fötter följer ritad mark inom2,45µm;520pool-extremahörn inom3,48µm. Komponentens
anrop22dag/24natt är oförändrade, +26000dag/+41600natt-trianglar. Se fulla
kamerdeltan och bevarade misslyckade försök i `docs/verification.md`.

Byggd faktisk mobilvisning390×844 PASS med179instanser/130nya, samma22barn,
fast dagsljus, alla34sydfötter på−3,01m, inga JS-fel/externa anrop och orörd
originallagring. Fri östbild visar vägkantens stolpe/fot.0nya batcher; yttervyer
kan få+2anrop från den befintliga batchens utvidgade bounds.

## Täta sidokanter vid träbrons jordramper, #107

Selektiv överföring från originalcommit `b76f6ee1e38932e12d121b5fd3b532f13f1b1a82`
(original #1389), ovanpå denna repos befintliga ramp #86 (original #1337/#1338).
`parkRampFill` i `src/riverpark.js` lägger bara till de exponerade, utåtvända
sidoytorna. Deras överkant följer den gamla rampen exakt och nederkanten följer
`renderedTerrainY`, som avläser de faktiskt emitterade terrängtrianglarna.
Skärningar vid rampknäck, terrängrutornas linjer, åkorridorens finrutor och
triangeldiagonaler håller nederkanten tät även där terrängen byter plan. De nya
sidornas texturkoordinater använder meter längs kanten och verklig höjd i stället
för horisontell planprojektion. `surroundings.js` lämnar rutnätets befintliga
`terrainSubdivisions` till rampen och slår ihop den i samma `site-terrain`.

Publicsidans egna rampmått, `−0,01 m` gräslyft, höjddata och terrängstöd är
bevarade. Samtidiga #105 ändrar sydligare terrängstöd men är ingen
funktionsförutsättning för detta broarbete; dess nya block måste bevaras vid
rebase. Hus A/B/C/L delar inte denna specifika rampgeometri. Brodäck, gångmark,
lampornas stöd, åfåra och fri vattenpassage under bron ändras inte. Inga
personliga resurser, spelinslag, ändringsloggar eller Cloudflare-delar har
importerats; marknivåerna är fortfarande visuella antaganden.

Verifiering: `npm test` (83 moduler), `npm run build`, `tools/browser-check.mjs`
mot `dist/` på dator och mobil (gång/dörrar/lagring/nätverk),
`tools/bridge-ramp-check.mjs` mot källservern (oförändrade toppositioner och
normaler, 8/8 verkliga sidorayträffar, största nederkantssöm 0,0000071 m,
vattenmesh kvar under bron), `tools/farwalk-check.mjs` (båda gångriktningarna)
och `node --test tools/pathlampstest.mjs` (3/3). Fem parade Chromiumvyer från
båda landfästena och under bron togs med kamera på faktisk gångmark +1,62 m:
öppna kanter täcks, utan sidfel eller externa anrop. Terrängmeshen har 71 474→
71 690 trianglar och +22 032 bufferbyte med fortsatt en mesh, ett material och
samma ritanrop per parad vy. Inga budgetgränser höjs.

## Tomma vinterkronor, #104

Selektiv överföring från originalcommit `b1568524d899704da443d18d1e8eae81490c6a72`
(original #1404). Public-baslinjen är `c4bae878:src/seasons.js`; originalets
före-hash används inte i detta repos rena historik. I `applySeason` döljs enbart
de redan registrerade lövkronorna när deras befintliga lövfaktor är noll, och de
visas igen vid positiv faktor. Registreringen omfattar 18 trädceller, en sydlig
kronbatch och gårdens klängväxt. Instansmatriser, färger, buffertar, geometri,
objekt och säsongens övriga material räknas som förut. Ingen terräng, modellform,
budget, personlig resurs, spelmekanik eller tjänsteintegration har importerats.

Det anpassade nativeprovet jämför alla månader mot den faktiska frysta
public-modulen, inklusive redan beräknade bounds, raycast och vårens/sommarens
återkomst. World-provet börjar också i verklig vinter. Three.js beräknar bounds
för klängväxten och den sydliga batchen först när de faktiskt syns; de är därför
`null` på den nya vinterstarten och beräknas vid första vår-/sommarrenderingen.
Det är renderarens befintliga lata beräkning, ingen ändring av bounds i
`applySeason`. Trädcellerna har förberäknade bounds och är exakt lika. I tre
matchade vyer är ritdeltat exakt antalet tidigare ritade säsongsbatcher; mars och
juli är identiska med baslinjen. Se [verifieringen](verification.md#tomma-vinterkronor-104).

## Södra GLO-platåns ritade mark, #105 (del av #98)

Selektivt importerad från `03d4c5201004540769c51cf62b7272f0a2c3caaf`:
`data/elevation.json` och genererad `src/elevationgrid.js` (46→67 rader,59 kolumner).
Alla befintliga46 rader i både ytmodell `h` och bearbetad mark `g` är exakt bevarade.
Från `662f1030389006d785a633352f5856f06e11fd21` är endast mark-/plattformstrukturen,
den utökade ritgränsen och nödvändig projektion av befintlig beläggning tillämpade i
små block i config/elevation/surroundings/southbackdrop/main. Ingen hel main/config-import.

Terrängen ritas till z460 med8m rader efter gamla260; tidigare nordliga rader kvarstår.
Byggnadsplattformarna följer den nya marken. Den gamla46-raders samplern, dess kantklamp
vid z250 och dess plattformsmedelvärden används separat norr om övergången225..240;
utan separat klamp kan utökade grannvärden indirekt ändra gamla plattformar.
Hage, träd och markskuggor använder samma dynamiska ritgräns. Navigation/farwalk behöver
ingen ändring eftersom de redan läser groundY; befintliga gånggränser, broprofiler och
stätta bevaras. Hårdytornas befintliga konturer är oförändrade; asfalt/linjer skärs längs
samma marktrianglar för att undvika sjunkna mittpunkter och falska uppstickande kanter.
Detta ändrar inte parkeringsplanen eller levererar #100.

Källa: Copernicus DEM GLO-30, bearbetad ytmodell, attribution "Contains modified
Copernicus data" enligt THIRD_PARTY_LICENSES.txt. Exportens befintliga refAbsM14.75
bevaras som relativ modellreferens, inte inmätt lägenhetsgolv. Horisontell registrering
är cirka3–5m; interpolation, mark under vegetation och plattformar är antaganden.
Den separata LM-exportens77 punkter och dess14.36RH2000-origin importeras först i #106;
de är inte ådjup. Ingen ny höjd-API-användning, originalets lagring, personligt innehåll,
spel eller Cloudflare har införts. Public#96:s roadlamps/street-block är bevarade.

Verifiering och verkliga före/efterbilder: se docs/verification.md, #105. Föräldern #98
förblir öppen för LM-förfiningen #106 och den avskilda parkeringsdelen #100.

Den riktiga ovanifrånbilden avslöjade dessutom att de gamla långa spårkvadrerna
bara samplade hörn och fältet använde6m-trianglar oberoende av terrängveck.
Bortom gamla z260 sjönk43 spårmittpunkter upp till0,143190m och1215 fältmittpunkter
upp till0,128943m under den nya ritade marken. Dessa värden dokumenterades före sessionskraschen; de gamla temporära råfilerna finns inte kvar. Därför klipps exakt samma hagespår
(lift70mm) och hagefält (lift48mm) mot terrängens diagonaler. Övriga fält behåller
sina gamla trianglar norr om225; bara trianglar som berör den södra övergången
projiceras där. Inga andra nordliga fält förfinas och ingen batch tillkommer.
Äldre globala maxfel0,748277m/0,189239m fanns redan i före-världen och behålls i
den tidigare dokumentationen; de ska inte beskrivas som helt nytillkomna sydfel. Originalets nuvarande
hörn-/fältalgoritm är likadan, men dess egen mark har inte separat körts i denna import.
Hus A/B/C/L:s data och byggblock är oförändrade; bevarad nordmark och npm:s
arkitektur-/planprov täcker den tillämpliga kontrollen av motsvarande hus.

En första grov-grid-kandidat var otillräcklig: åkorridorens terräng har lokala
undertrianglar som inte ingår i den äldre grid()-beskrivningen. Faktiska mittpunkter
avslöjade kvarvarande10,13/30,29cm sydinträngning (historiskt registrerad exit1). Den slutliga
lokala surfaceGrid()-kroken beskriver befintliga utsända cellunderindelningar;
cutAtTerrain använder dem bara när just detta detaljgrid uttryckligen skickas in.
Hagespår/berörda fält använder det. Befintliga road-/parkerings-/nordkonsumenter
fortsätter med sitt gamla grid, och själva markens trianglar ändras inte av denna krok.

Parkeringslinjer och kantens ursprungliga24mm-lyft bevaras, även där de döljs av asfaltens52mm-lyft. Den felaktiga kapacitetsindelningen görs inte synlig inför separat #100.


## Konservativ takocklusion för pergolalampor, #108

Importerad från `f3fb127a97120dd4bb42da0c4e756179b034d5ff` (original #1387): `CeilingBatchGate` i nya `src/ceilingbatchgate.js` och kopplingen `courtyard-pergola-bulbs` i `src/courtyard.js`. Originalets `occlusion.js`/`PERF` finns inte här, så enbart helbox-testet och dess 5 mm marginal ingår lokalt; växtvind-hanteringen utelämnades (inga vindattribut på lamporna). Originalets `terracedecor.js`, privata terrassmodeller och dokumentation har inte importerats. Inga budgetar, geometrier eller avståndsgränser ändras; skuggor och per-kamera-återställning bevaras. Komponentprov använder strålar med layer0|7; publicappens visuella mätning/interaktion använder layer0, vilket granskas separat i #115.

Historisk provbegränsning i #108: lampbatchen (272 instanser) spänner cirka 50 × 29 m; dåvarande prov rapporterade oförändrade ritanrop. Detta bevisar inte att gaten aldrig döljer batchen: testet projicerar boxens hörn från kameran, så världsboxens bredd behöver inte rymmas i takrektangeln. #115:s verkliga före-prov visar layer7 i både källar- och hallvyn redan för hela batchen. Provet `tools/ceilingbatchtest.mjs` bevisar dolt läge, öppningar, kantvyer och återställning med ett batch som ryms under en rektangel; A/B/C/L-hålen granskas via den gemensamma `GARAGE.rects`.

Verifiering: `npm test`, `npm run build`, `node --test tools/ceilingbatchtest.mjs` (5/5) och `tools/ceilingbatch-check.mjs` (dator + mobil, Chromium, inga fel).

## Fönster på södra lågbyggnader, #111

Importerad från `b64720138a65f210a6f923044d7f1458931e462f` (original #1418): `src/southwindows.js`, `SITE.south.lowRiseWindows` i `config.js` och anslutningen i `southbackdrop.js` (480 rutor/960 trianglar efter befintlig glasgeometri). 39 adresserade huvudbyggnader får enkla fönster längs långsidorna; sju osäkert klassade byggnader, gavlar och specialfasaden förblir blanka. Alla fasaddetaljer är visuella antaganden. Originalets bussasfalt, spelprov och ändringslogg har inte importerats.

Begränsning: enhetstestet `tools/southwindowstest.mjs` kontrollerar inte OSM-adresser, eftersom originalets OSM-snapshot inte finns här.

Verifiering: `npm test`, bygg, `node --test tools/southwindowstest.mjs` (3/3) och Chromium-bilder nära/ovanifrån på dator och mobil (844×390) utan sidfel.

## Golv på A/B:s norra uteplatser, #112

Importerad från `b58d0d7ef57223688de376249aa7442816b55ad0` (original #1428): `raisedLoggiaFloors` i `groundY` och golvplanet vid solida hörn i `src/surroundings.js`. Originalets README, ändringslogg och miljödokument har inte importerats. Södra A/B, Hus C och L berörs inte (samma `kind === 'ground'`-villkor, oförändrad data).

Verifiering: `tools/loggiafloor-check.mjs` (Chromium, dator + mobil) visar `groundY` = 0 i alla fyra A/B-nordloggior (före fixen −3) utan sidfel. Begränsning: skärmdumparna visar inte golvet tydligt; golvet styrs av geometri/`groundY`, ej granskat i riktig `Player`-körning.

## Lokala LM-markpunkter och ankrade apronplan, #106 (del av #98)

Selektiv granskning av original `03d4c5201004540769c51cf62b7272f0a2c3caaf` och
`662f1030389006d785a633352f5856f06e11fd21`: enbart `SOUTH_PLATEAU`,
`southPointGround` och den ankrade plattformsförfiningen i `surroundings.js`, samt
byteidentisk `docs/references/elevation-hoje-a/point-api-south-road-2026-10-19.json`
från den senare committen. Ingen hel config/main eller originalhistorik kopierades.
77 arkiverade kart-api-svar anger Lantmäteriet Markhöjdmodell, RH2000, CC BY4.0;
attribution och begränsningar bevaras även i THIRD_PARTY_LICENSES.txt. Tio torra
markpunkter söder om225m används, relativa till exportens14,36m-origin. GLO-exportens
refAbsM14,75 och gamla46-radersklamp är oförändrade; datumen blandas inte i exporten.

Radius35m, fade225..240m, ankarsökning3m och plan apron4m är antaganden.
Sankt Lars väg41/45 får lokalt förankrade plattformar. Höjderna modifierar den kompletta
befintliga markmodellen inklusive dess åblandning. De är inte inmätt bostadsgolv,
aktuellt vattenstånd eller bathymetri; registreringen är ungefär3–5m.
Publicsidans gånggränser, broar, nordens50 232 Float32-positioner, hage och dess
eget stöd behålls. Ingen rutnäts-/parkeringsplanändring ingår; #100 och #99 är separata,
och föräldern#98 förblir öppen. Byggnadsbaserna använder fortfarande faktiskt ritad mark,
medan deras plana markunderlag använder den gemensamma mjuka höjdmodellen.

Nativeprov för export, referenser, lokal fade, skilda samplers och apronkanter samt
riktig dator/mobil-World dokumenteras i docs/verification.md. Inga privata resurser,
spel, Cloudflare, lagringsnycklar, API-anrop under körning eller nya beroenden införs.

## Södra vägbanken och gångcykelbrons anslutningar, #99

Källa: original `a0c66ef68ee78dcae68f5c3dd0aeb1a5d7bd59bc` (original#1382).
Selektiv import av den neutrala `src/southbank.js`, enbart `SOUTH_BANK` i config,
markkoppling i surroundings och approachGround-callbacken i riverbridge. Inga hela
config/main, privata filer, historik, personliga resurser, spel eller Cloudflare-delar.
Elva vägmittlinjepunkter och fem separata tvärsektioner (50sidpunkter) matchar exakt
den redan importerade77-punktsexportens markhöjder minus14,36RH2000. Den har kvar
sin Lantmäteriet/CC BY4.0-attribution. Punkterna mäter mark och inte brobanan;
befintlig däckhöjd−3m är uttryckligen ett antagande, inte en LM-mätning.

Krönets plana halvbredd4m, flanktoning15m, broanslutning147..152m, smalare
förlängning till platån och fade262..286m är interpolationsantaganden. Horisontell
registrering cirka3–5m. Samma höjdfunktion används av gång och terräng, medan
den ritade triangelytan behåller sitt befintliga approximativa rutnät. GC-asfaltens
anslutningar använder samma max(gångmark, ritad mark) som övrig publik väg.
Betong, stål, vatten, brodäckens datum och träbron är oförändrade.

Publik anpassning: källans yttre bank-overlay efter plattformssteget skulle sänka
delar av41:s redan ankrade norra husfot upp till0,211755m. Banken appliceras därför
före den befintliga plattformsutjämningen, på både legacy- och nya råsamplern;
plattformarnas nivåer och konstruktion ändras inte. Kartlagda grenens förlängning
berör41:s apron efter262m; där behålls byggnadsplanet1,83m framför den antagna
bankförlängningen. Alla källans fullt applicerade vägmittlinjekontroller och tio
LM-platåreferenser bevaras exakt, liksom #106:s fotkanter och 2m-apronprober.
Det är en redovisad geometrisk modellanpassning, ingen ny inmätning.

Banken ändrar avsiktligt delar av147..286m, inklusive bankmark norr om225m.
Det äldre hela nordhashkravet från105/106 gäller därför den historiska världen;
bytebevarande verifieras nu utanför bankens källbundna stöd och de berörda
terrängcellernas kantinterpolation. Ingen parkeringskontur eller kapacitetsplan
ändras, och inga gånggränser eller globala budgetar höjs. #100 återstår; #98 hålls öppet.
Se docs/verification.md för prov, bilder, faktisk gång och kostnadsjämförelser.

Den höjda banken kräver också befintliga fintrianglar för beläggningen. Endast
vägceller som berör bankens längd och konservativa sidostöd använder samma redan
emitterade `surfaceGrid`-underindelning via `roadGround.grid`. Ett likvärdigt
rendered-height-callback för southBackdropParts lämnar samma lokala grid till den
då felidentifierade publika GC-asfaltvägen145221590. Hörnprov ensamma missade att marken stack3,94mm
över dess inre yta vid(31,297;154,664); faktisk pixelray gav rätt objektursprung.
Lokal fin-grid-klippning ensam lämnade13,89mm inträngning i GC-stråket. Därför
importeras även enbart den generiska7-raders `terrain: 'triangles'`-kroken från
original `9eb4ccfadfdf0ffd26ae7a20dfc1e3e50c22d1b8` (original#1432), selektivt i roads.js.
Bara de då felidentifierade publika GC-anslutningarna145221590/145221588 väljer den (lokala modellidentiteter från #133),
med hela det befintliga surfaceGrid som exakt klippunderlag för dessa två stråk.
Övriga stråk behåller det lokala bank-grid-valet. Inga
nya1432/116-vägar, terrängunderindelningar eller ändrade konturer importeras. Befintliga vita trottoarhack är separata#124 och ingår inte.

## Hållplatsens plattform på ritad terräng, #113

Selektivt importerad från original `397ce2652aca30e7a2787dbb48a3b227741ae98e`
(original#1429): endast `busStopStripGeometry`, dess import av befintlig `cutAtTerrain`
och de två tidigare strip-anropen i `src/busstop.js`. Nativeprovet för riktig vinklad
referensterräng, fotavtryck/lyft och fallback kommer från samma granskade källa.
Originalets main/config, privata resurser, gameplay, Cloudflare och changelog ingår inte.

Samma två rektanglar delas mot callbackens `surfaceGrid`, inklusive faktiska finceller.
`grid` används bara som fallback när `surfaceGrid` saknas; fristående callers utan
grid behåller den gamla1m-uppdelningen. Publicsidans riktiga World lämnar redan
`renderedTerrainY`, så ingen omgivnings-/mark-/navigationsändring behövs. Gränser,
3,6m-bredd,4cm-plattform/4,4cm-taktilyta, kerb, väderskydd/fast möblering, glas,
skyltar och kollision bevaras. #110:s markasfalt och #99:s bank/GC-ytor är byteoförändrade.

Den publika basen är `b81cc49a85dbf8b1f1c11994bc7497befd22fa83`. Egen faktisk
World visade6,593cm markintrång före ändringen; originalets6,093cm har inte återanvänts
som publik mätning. Native9/9 och faktiska dator/mobilprov beskrivs i docs/verification.md.
Käll-/måttosäkerheten är oförändrad; detta är yttessellering av befintlig modell,
ingen ny inmätning, parkering, grundnivå eller annan källa för offentliga väg-ID:n.

## Loggiaöppningarnas kollisionsintervall (#114)

Selektiv import från `14530bfe11fe8958068ed36f992feffd26c368ea` i originalet
(#1430): den rena hjälparen `src/segmentopenings.js`, dess nativeintervalltest och
kollisionsanropet i `src/surroundings.js`. Hjälparen subtraherar unionen av
kollineära öppningsintervall med exakt befintliga ändpunkter och segmentriktning.
Anropet kommer efter befintlig entré-/vestibulhantering. Endast A/B/C:s tolv
`groundWaysIn`-loggior berörs; hus L har kvar sin separata väg.

Publik bas: `ec420445b79f85076667b5aa6527cc373fecf5fd`. Ingen visuell geometri,
glas, bröstning, vägg, öppningsbredd eller mark-/golvhöjd importeras. #112:s
fyra norra A/B-golv används precis som levererade; ingen testgolvpatch eller
syntetisk support har lagts till. `tools/loggia-walk-check.mjs` är en publik
verifieringsanpassning som använder visningens riktiga `Navigation`, inte
originalets spelare. Källans måttantaganden ändras inte.

## Två kompletta pergolalampgrupper (#115)

Selektiv källa `426f9922f1dbf5e129af568af9cd2e09df352e57` (original #1438),
publik bas `13e3efe60b4cb6ff2798a4688a136199864e275c`: endast `bulbRanges`
och två kompletta grupper i `src/courtyard.js`. Samma sfärgeometri och samma
material delas;152+120instanser behåller samtliga272matriser i exakt tidigare
sammanlagd ordning. Ingen privat terrass, möblering, vindkod, spelkontroll eller
budget importeras. Befintlig #108-gate och dess5mm-marginal används oförändrade.

Takrektanglarna är exakt Garages gemensamma A/B/C/L-filter: `id!=='core'`,
`!core`, `!outside`, vid `GARAGE.ceiling`. Öppna trappkärnor och utvändiga
recesser fylls inte. En enda faktisk tät rektangel måste täcka alla åtta
projicerade boxhörn; flera olika rektanglar får inte kombineras. Båda lampgrupper
behåller sina fullständiga bounds inklusive sfärradie och sista tvärradens0,12m
z-förskjutning. Bounds är inte klippta eller artificiellt krympta.

`tools/ceilingbatch-check.mjs` granskar nu båda grupper i riktig publik World,
inte bara sista objektet med samma namn. Publicappen startar lamporna i dagläge;
dess befintliga `world.windowLights.update` kontrolleras också med natt och
strömavbrott, utan att lägga till något nytt dygns-/strömsystem. Fysiska0|7-
komponentstrålar skiljs från publicappens visuella layer0-strålar för mått och
interaktion; deras riktiga UI-väg provas separat. Ingen ray-policy ändras.

## Hela arkitektoniska terrassräcken (#118)

Selektiv källa `41447a8f7f3397f3e2553e6794fe578aef7a71bf` (original #1454),
publik bas `2b2b6b51753c3fb40ef1f2f2a0829bbd71100be4`: endast `src/exterior.js`
befintliga fasta `balc`-räcken. Gränser fångas i samma ursprungliga byggordning
per hel källterrass och de två hela gavlarna. Datorn får separata meshar med
ett delat ursprungligt material; `lowMemory`-telefoner använder exakt samma
`[balc]`-sammanslagning som tidigare. Inga nya portar/gates, avstånd, kvaliteter,
privata terrassdekorationer, möbler, vinddata eller spelberoenden importerades.

Vanliga Three-frustumsfärer gäller för varje kamera, inklusive skuggkameror.
Publicappen aktiverar inte skuggkartor; komponentprovet använder en vanlig
ortografisk kamera för att granska samma frustumregel och påstår ingen visuell
skuggjämförelse. A/B/C:s loggior byggs separat av `railPanel`/loggiabyggaren
i `src/surroundings.js`, med egna blockhörn, baser och våningar. Den koden och
dess faktiska geometri berörs inte; Hus L:s mått har inte kopierats dit.

`tools/terrace-rails-check.mjs` jämför riktiga före/efterbuffertar, fullständiga
telefonarrayer, material/bounds och positiva fysiska strålar. Testresponsen
exponerar enbart befintlig publik frame/klocka med fast steg och håller hagens
gräsdomänfrö konstant, enligt #115; ingen determinism tillkommer i produkten.
`tools/browser-check.mjs` får en valfri `MOBILE_UA` för att även prova den
ordinarie byggda appens verkliga Android/lowMemory-gren utan modulpatchar.

## Hela uteplatshäckar på dator (#119)

Selektiv källa `117851d7c2ed1cfefcef5dfbc52223d158b1e1d8` (original #1458),
publik bas `47eeb85f0d88290638bd0c6fc8b92f29ff34b8f9`. Endast submissionen
av `hedges` i `src/exterior.js` ändras: åtta redan genererade hela källgeometrier
var för sig på datorn, ursprunglig `[hedges]`-sammanslagning på `lowMemory`-
telefoner. Samma `patioHedgeGeometry`, material, shader och befintliga mått används.
#118:s räckesgrupper och deras geometri behålls. Inga personliga dekorationer,
nya cullers/gates, avstånd, kvalitetsregler, vindpolicy eller spelberoenden importeras.

Publicens egna åtta källor kommer från planens `site.hedge` och befintliga
`husLLayout`-förskjutningar. Den fysiska kollisionsrektangeln i `world.js` och
exteriors grannsegment är oförändrade. `surroundings.loggias` bygger A/B/C:s
separata plantor med egna blockhörn/baser: cylinder med radier 0,17/0,13 m och
höjd 0,38 m samt 0,34 m ikosaeder. Dessa plantor, `boxwood`-entréhäckar och
courtyard-planteringar har inte ersatts med Hus L:s häckmått eller submission.

`tools/patio-hedges-check.mjs` jämför samtliga faktiska position/normal/UV/color/
hedgeLow-arrayer med de åtta kanoniska publika källorna, per källa på dator och
ordnad sammanlagd telefonbuffert. Materialets befintliga shaderpatch/cachekey,
texturer och custom-depth/distance-status kontrolleras. Publicappen har inga
aktiva skuggkartor; normala perspektiv-/ortografiska frustumprov ersätter inga
påstådda visuella skuggpar. Riktig Navigation provar samma rektangulära kontakt
vid egen och grannes häck i båda riktningarna. Testresponsens fasta Date/steg
samt enbart hagens gräsdomänfrö följer #115/#118; produkten ändras inte för provet.

## Sammanhängande södra trottoaranslutningar (#124)

Egen publik rättning mot bas `d0ff7993234463f8de660a65fd9819c2a37dead6`,
ingen ny källimport. Den redan granskade `cutAtTerrain` från
`9eb4ccfadfdf0ffd26ae7a20dfc1e3e50c22d1b8` (#99) får ett lokalt
quad-predikat. Bara Sankt Lars vägs trottoarer mellan vägbrons södra ände
z=145,8 och vägens befintliga slut z=188,72 använder dessa triangelsnitt.
Det gör inte `max(groundY, renderedTerrainY)` analytiskt linjär mellan noder.

Parkens asfalt och GC-brons anslutningsstråk överlappade samma trottoaryta
med olika markapproximationer; ibland skilde ytorna mindre än 0,1 mm.
Den faktiskt emitterade trottoaren äger nu sin planprojektion. Befintlig
`polygonCutter` skär bort dess fotavtryck från parkasfalt, befintliga södra asfaltstråk och GC-anslutningar.
Både den lokala trottoaren och klippta anslutningar behåller befintliga delade
snittnoder på båda sidor om varje kant. En centerfan används bara när fler än
tre randnoder behövs; vanliga trianglar förblir en triangel. Centerhöjden är
medelvärdet av graderade randhöjder, inte ett nytt icke-linjärt markprov.
Klipprester avvisas med en precisionshärledd area-till-spännviddskontroll mot
Float32-koordinaternas faktiska upplösning; det är inte ett exakt test av
polygonens minsta bredd eller en ny kvalitetsinställning.

Ny kant ansluts till trottoarens faktiska trianglar. Övergången använder
skillnaden mellan trottoarkanten och respektive byggares befintliga gemensamma
stödsampler vid kanten: parkens renderedTerrainY +0,03 m, södra stråkens
renderedTerrainY +0,025 m och GC-anslutningens roadGround +0,025 m.
Den skillnaden förs över till samplern vid aktuell punkt och blandas med
den ursprungliga emitterade ytan över stråkets egen halva bredd. Ingen
triangelvis extrapolerad stödfunktion används. Vid kanten fås exakt
emitterad trottoarhöjd, utanför räckvidden ursprunglig geometri. Detta är ett visuellt
anläggningsantagande (*guess*), inte en ny uppmätt markhöjd. Inga källpunkter,
planbredder, bankhöjder eller Navigation-samplare ändras. Brodäck, betong,
stål, vatten och träbro behålls; byggarnas separata anslutningar är enda
brogeometrin som skärs. Vid stödets geometriskt härledda begränsningsruta delas berörda trianglar
före gradering; exteriören behåller sina ursprungliga affina plan, även när
underindelningen ändras. Busskurens kanoniska apron-fotavtryck tas före denna
renderingsanpassning. Klippta polygoners delade vertexarrayer muteras inte;
kollinearitet prövas både före och efter Float32-avrundning.

Rättningen är beroende av publicens egna väglägen och mark-/bankanpassning.
Principen kan vara relevant uppströms, men dessa koordinater får inte
blindkopieras tillbaka; särskilt de publika vägidentifierarna granskas
separat i #133. Inga privata system, terrassdekorationer, parkeringsändringar
eller nya cullers/material/texturer tillkommer.

## Lokalt gångstöd från emitterade ytor (#135)

Egen publik rättning mot `4b22570ef661996b9ffac850609a4998b871a8d7`,
ingen källimport. Geometribyggarnas `groundY`/`renderedTerrainY`, råa LM-data,
bankkontroller, aproner och samtliga renderingsbuffertar lämnas oförändrade.
Problemet var att Navigation gick på analytisk mark medan park, GC,
trottoar och asfalt ritades med olika faktiskt triangulerade stöd.

`WalkSupport` läser en gång de emitterade Float32-positionerna för terräng,
fordonsväg, trottoar, parkasfalt, GC/broasfalt och enbart södra batchens
asfaltfärg. Bara uppåtvända ytor ingår; inga väggar, vatten, ljusdekaler,
träd eller andra scenobjekt kan bli gångstöd. Högsta faktiska planträff
väljs i kärnan x=13..36, z=143..192, samma granskningsruta som omsluter
#124:s delade kanter och graderade anslutningar. Detta är en avgränsning
för felet, inte nya uppmätta markdata. Binärsökta bucketgränser hämtas från
befintliga emitterade terrängceller och deras verkliga delningar, inte
väggarnas mycket grövre 40 m-rutor. Inga scen-raycasts körs per gångsteg.

En ring till nästa befintliga terränggridlinje, x=11,61..38 och z=142..194,
blandar höjdskillnaden kontinuerligt tillbaka till den gamla markfunktionen.
Inom kärnan gäller faktiskt topmost-stöd; i ringen är stödet en uttrycklig
övergång, utanför gäller exakt tidigare Navigation-mark. Därmed ändras inte
hela områdets eller norra delens gång-/lutningskontrakt. Äldre analytiska
approximationer utanför kärnan påstås inte generellt lösta.

Navigation och farwalk använder samma lokala query för fotstöd, lutning,
räddning och aloft-bedömning. I kärnan prövas det valda verkliga planets
lutning mot befintliga `WALK.maxSlope=1.2`; ringen använder fortfarande
0,3 m-sampling av den gemensamma blandade funktionen. Det skiljer ramp
från befintliga diskreta kanter: park-/GC-lagren har cirka 20/34 cm steg.
Samma befintliga `BODY.stepUp=0.45` avgör om ett steg kan nås. Högre lokalt
stöd spärrar/slidar horisontellt innan `groundAt` annars skulle sakna en
nåbar golvyta. Ingen ny tröskel eller ändrad nedåtgravitation införs.

Vanlig arkitektur behåller golv-, trapp-, core-, garage- och takprecedens.
Väg-/GC-däck och marken under dem samt träbron behåller sina uttryckliga
befintliga höjdkontrakt; indexet ersätter inte dessa med översta broytan.
Låg mark utan däck använder fortfarande den gemensamma lokala funktionen,
även under −3,5 m; äldre globalt lågmarkbeteende utanför regionen ändras inte.
Det befintliga cirka 2,25 cm datumavståndet till broasfaltens ovansida kan
därför finnas kvar. Ingen parkerings-, geografi-, material-, culling-,
skugg-, privat- eller tjänsteändring ingår.

## Hela östcampusbidrag i desktopgrupper (#120)

Granskad källa: `35a75c93cefb1fc52ec8aa3fe8ce50fde418f432` (original #1461),
mot publik bas `0be15abfa6fa0cdd142e1397eff961749446b9ce`. Överfört endast
`lowMemory`-import, två avslutningsmarkörer efter hela campusbidragen
`88457552` och `88457606`, samt submission av `east-modern` i tre fasta
intervall på datorn. Källans redan befintliga parkeringsimport och övrig
kod är inte nya beroenden. Inga konfigurations-/byggnads-/markdata importeras.

Den publika byggaren har nio campusbyggare och skolans klassiska byggare i källordning: första
intervallet innehåller 1/9/7, nästa 19/19:s östra del/8, sista NTI-skolan (`88457612`)/2/4/88.
Grupperna innehåller endast respektive byggnads kompletta befintliga
`modern`-bidrag; dess tegel, glas och tak behåller sina gemensamma separata
materialbatcher. Inga fasadceller eller geometriska klipp skapas. Exakta
former, färger, höjder och övriga campusbyggnader bevaras.

Varje intervall använder samma materialobjekt och ordinarie Three-frustum
per kamera, även oberoende skuggkameror. Ingen ny culler, gate, avståndsregel,
maskmutation eller kvalitetsnivå införs. Publikappens skuggkartor är fortsatt
avstängda. Riktiga lowMemory-telefoner går genom den ursprungliga enda
mastergruppen, med samma ordnade buffertar och bounds. Ingen privat dekor,
spel-, väder-/vindstyrning eller Cloudflare överförs.

## Publikt fullgruppskontrakt för mobilcampus (#136)

Nedströms egen budgeträttelse, ingen ny geometriimport. Historisk källa är
`fb629ce99b6ff9ec78d5f2eb22ad902e8fb8c2b2` (original #589): 33676 trianglar
i hela östgruppen och ett uttryckligen gissat tak 36000. Publicimporten
`8c54ef1f0c0dbee3d7930fa8e2ac3e24fc51bfb8` behöll taket. Den publika
terrängprecisionsutvecklingen, särskilt #74 (`4b6648a`), och fungerande klocka
förklarar dagens 38519. Accepterad ökning 4843 läggs till det historiska taket:
40843 behåller den ursprungliga absoluta marginalen 2324. Detta är en
asset-regressionskontroll för hela gruppen inklusive access/instanser, inte
validerad fysisk telefonprestanda. Inga framtida automatiska höjningar, inga
LOD-/geometriändringar och ingen import av original #1468:s separata
desktopbudget. Full mätledger och reproduktion finns i verifieringen.

## Riskbaserad verifiering i orkestern (#137)

Neutral arbetsflödespolicy från `0f0891d04a989ad2e0af0cb5865b2464f7914f3c`
(original #1478), anpassad till publicens egna dokument och releasekontroller.
2–3 riskbaserade kontroller, giltigt källbundet återbruk, dirigentgranskning utan
rutinmässiga omkörningar, stopp vid grön plan och kostnadsomprövning kring 10 minuter.
Dokument kräver inga scen-/triangel-/browserprov. Verkliga hårda kontrakt och
publicens avskiljning bevaras; inga privata instruktioner, app-/budget-/geometriändringar
eller nya tjänster överförs. Se verifieringspolicyn och orkesterkommandot.

## Hela terrängceller i desktopgrupper (#121)

Selektiv överföring från `625979e78b413c59e58fb4870b406b44bc68f4e4`
(original #1462): rena `terrainCellGroups`, dess nativeprov, cellintervall i
terrängbyggaren och `TERRAIN_FAR.renderSplit={x:0,z:60}`. Kompletta befintliga
celler inklusive flodens underdelningar fördelas mellan två desktopmeshar.
Position/normal/UV delas som samma attributobjekt och samma material; inga celler
klipps eller höjder ändras. Den befintliga namngivna mastern blir osynlig men
behåller full geometri och positiva rays; rendergruppernas rays är avstängda för
att undvika dubbla träffar. Public #135 läser fortfarande exakt samma master vid
sin gångstödsuppbyggnad. Telefonens ursprungliga enda mesh är oförändrad.
Ingen privat kod, nya avståndsregler, kvalitet eller originalbudget importeras.

Publik integrationsanpassning: originalets generiska master-ray räckte inte för
publicens mät-/skymningsfilter som kräver `object.visible`. Endast terrängens
renderbackade querymaster markeras uttryckligen; en gemensam synlighetspredikat i
`main.js` behåller dess mätning och skymning utan att acceptera andra dolda meshar.
Detta ändrar inte originalets kod eller publicens geometri.

## Markglöd följer befintlig dimma (#122)

Selektiv överföring från `a59dea6d18194ac282382fef1623cf8d3393ea33`
(original #1466): endast `fadeGlowWithFog(material)` i `groundglow.js` och
omslaget runt gatulampornas befintliga poolmaterial i `street.js`. Föregående
shaderhook bevaras; efter Three:s dimfragment multipliceras additiv alfa med
`1-fogFactor`. Inga pooler, lampbatcher, andra glödmaterial, fogvärden eller
dag/nattregler ändras. Inga privata funktioner eller originalbudgetar importeras.

## Konservativ mobilfrustum och plana entrérutor (#123)

Selektivt från `43f6701ccd576f73edda46663f394a08b4d90fea`: `tightfrustum.js`,
`vertexcompile.js`, exakt registrering av foliage-materialets befintliga
fragmentpatch och installation endast vid `lowMemory`. Publicens enda nya tal
är källans 1 cm Float32-marginal (`PHONE_FRUSTUM.pad`), ingen LOD-/avståndsregel.
Okända shaders/deformationer/callbacks avvisas, även #122:s glödmaterial.
Källans privata entréadapterundantag ersätts med konservativt veto för alla
LOD-förfäder, så publicens `CeilingBatchGate` behåller sitt maskägarskap.
Inga PERF-/Detail-/lampwash-/shadowtile-/privata moduler importeras.

Från `38be175ccfddd97bc3179ac3ff0d6dee4e50c32f`: endast
`CoreHouse`-glasets `forceSinglePass:geo.glass.length===1`. Public A/B/C har
varsin plan ruta; L:s separata icke-koplanära `Core`-batch ändras inte.
Geometri, querymaster/rays, gångstöd, kvalitet och budgetar bevaras.

## Två verkliga gatufickor (#125)

Selektivt kartunderlag från `03d4c5201004540769c51cf62b7272f0a2c3caaf`:
`SITE.south`-konturerna 1379042014/1379043165 och servicevägen 30633545.
[Frysta officiella OSM-svar](references/parking-125/README.md) belägger båda
fickornas `capacity=6`, `orientation=perpendicular`, `parking=street_side`;
vägen har endast `highway=service`. Den tidigare felplacerade vägkurvan bevaras
som `public-legacy-service-curve`, utan falsk OSM-identitet. Den gamla skogsluckan
bevaras separat så att flytten inte omplacerar övriga träd.

Publicspecifik `roadsideparking.js` ger hela fickan och dess korta vägkontakt ett
höjdplan, med övergång utanför ytan över fickans egen djupbredd. Endast berörda
befintliga terrängtrianglar skärs; samma Float32-trianglar används för markfrågor
och lokala ytskikt. #121:s kompletta cellintervall räknas om utan nya globala
rutnätsaxlar. Sex 2,5×5 m-rutor följer geometriskt tillgänglig bredd, utan intern
körgång eller kapacitetsstyrd linjespridning. Höjdplan, tvärfall noll, vägbredd
4,5 m, asfalt och linjelyft är uttryckliga gissningar; inga inmätta höjder påstås.
Övriga parkeringsobjekt och originalets privata parkeringsbyggare importeras inte.

## Husnära gatufickor och överlappande övergångar (#126)

Ytterligare två neutrala konturer ur `03d4c5201004540769c51cf62b7272f0a2c3caaf`:
1379042106/1379043164. [Officiella frysta OSM-svar](references/parking-126/README.md)
belägger råkapacitet 8/3 och vinkelrät gatuficka; befintlig korrekt 30633545 och
#125:s vägrådata återanvänds. Kapaciteten styr inte linjeavståndet: geometrin rymmer
åtta 2,5×5 m-rutor respektive tre hela 2,5×4,7 m-rutor. Det grundare måttet är en
uttrycklig bilstorleksgissning, inte en källbelagd femmeterskontur.

Publichjälparen skär alla aktiva lokala gränser och använder ett sammanhängande
viktfält: `r=w/(1-w)`, bakgrundsvikt 1, full yta äger sitt plan. Befintlig #125
byggs först; nya ytor arbetar mot dess faktiska Float32-trianglar och skyddar dess
hela fickor. Nya övergångar avtar även vid närliggande byggnadsfot, så husens faktiska
bärande nivå bevaras. Berörda hus har vanliga medelhöjdspad, inte #106:s LM-förankrade
fyrametersaproner. För 3164 används en uttrycklig annexanknytning:
planet går genom den faktiska närmaste huskantens två nivåer och vägkontaktens
medelnivå, med antaget tvärfall i stället för en smal höjdgrav vid väggen.
Ingen källkontur skär ett hus; inga höjdkällor, globala rutnätsaxlar,
övriga parkeringsobjekt eller gånggränser ändras.

## Konkav parkering och verklig serviceinfart (#127)

Konturer 1379042188/1379042235 från `03d4c5201004540769c51cf62b7272f0a2c3caaf`
har jämförts med [officiella frysta OSM-svar](references/parking-127/README.md).
Båda saknar råkapacitet. 2188 har endast amenity=parking; 2235 anger också
perpendicular/street_side. Verkliga servicevägar 335403605/335403606 ansluter
via gemensam nod och befintliga 36918924/1147690112. Bredd 4,5 m och asfalt är
uttryckliga gissningar; paved på 606 belägger inte asfalt specifikt. Ingen gångväg
omklassas till bilväg.

2188 behåller alla sex konkava hörn. Befintlig ShapeUtils-triangulering klipper
asfalt/målning; inget konvext hölje fyller indraget. En antagen rad med sju hela
2,5×5 m-rutor ligger vid den intakta långkanten; minst sex meter fri korridor
lämnas kring den verkliga serviceinfarten. 2235 får tre hela 2,5×5 m-rutor längs
sin cirka 8,69 m-kant, inte fyra kapacitetsstyrda remsor. Layouten är en tolkning,
inte en inmätt parkeringsplan eller normbedömning.

Graderingen har nu uttryckliga steg: #125:s emitterade mark, #126:s skyddade
plan/annexanknytning, sedan dessa två ytor. Varje steg behåller tidigare hela
fickor och faktiska byggnadsfötter; inga globala rutnätsaxlar eller källhöjder
ändras. Ingen privat parkeringsbyggare eller ny generell geometriarkitektur införs.

## Dubbelradig parkering norr om hus 45 (#128)

145221619 från `03d4c5201004540769c51cf62b7272f0a2c3caaf` matchar
[officiell fryst kontur](references/parking-128/README.md), cirka 57×16,9 m.
Råtaggen är endast amenity=parking; originalets 30 var gissning. Geometrin rymmer
10 hela 2,5×5 m-rutor i två rader med sex meters körgång, efter att de tre befintliga
modellkurvornas tvärpassager reserverats. Ingen ny lång apron eller infart hittas på.

De tre modellkurvorna ansluter vid befintliga 30633546-noder. Två felaktiga
identiteter blir `public-legacy-parking-crossing` och
`public-legacy-west-parking-crossing`; #125:s redan ärliga lokalkurva behålls.
De verkliga OSM-objekten 30633544/850235115 visas i råarkivet men deras avlägsna
geometri importeras inte här. Samtliga modellkurvors XY bevaras. Kurvornas sexmeters fria korridorer och
asfalttolkning/layout är gissningar, inte en källbelagd detaljerad körplan.

Lokalt steg 3 bygger på redan emitterade #125–127-ytor. Ett plan går genom
LM-referensen 10/248/1,26, faktisk tidigare mark vid infartens möte med konturen
samt hus 45:s ankarnivå vid närmaste bakhörn. Bankens hela befintliga ±4 m-krön
samt konservativa fyrametersapronhöljen runt hus 41/45 skyddas. Plan/övergångar
är uttryckliga civilmodellantaganden; råhöjder, hus och globala rutnätsaxlar ändras
inte. Den större lokala patchen kräver ett faceindex på befintliga terrängcellaxlar
för höjd-/klippfrågor; ordnade geometriytor bevaras, inga nya budgetar eller LOD-nivåer införs.

## Konkav parkering vid hus 46 (#129, 2026-10-21)

Kontur/infarter granskade mot `03d4c5201004540769c51cf62b7272f0a2c3caaf` och
[officiella rådata](references/parking-129/README.md). Originalets #1440
`3d9618f9ec9716a630e51ccf402988c57beef542` och hjälpare
`02e3fa8d86540e6b7406f3b0415c0cbb3aadbef5` granskades; deras inre kantfade
och annan fyrhörnig layout importerades inte. Publicens befintliga lokala
terränggradering återanvänds: tre hela 2,5×5 m-rutor, 0,10 m indrag, ett plan
för just den användbara raden och 4 m yttre övergång inom den exakta fjortonhörningen.
Hela källkonturen har asfalt; övrig yta är sammanhängande omarkerad kör-/övergångsyta,
inte ett påstått gemensamt civilplan. Husets delade kant och samtliga källhörn
behåller tidigare nivåer. Plan/indrag/beläggning/antal/4,5 m vägbredd är *guess*.

Verkliga servicevägar 850235114/115 förbinder den befintliga 36918924-noden
(61,04;242,66) med gården, utan omklassad gångväg. Den tidigare felidentifierade
850235114-slingan behåller exakt sin geometri under `public-legacy-distant-parking-loop`.
Alla befintliga vägarnas svepta bredder granskades först: ingen annan skär den nya
parkeringskonturen. Den gamla felplacerade parkeringsytan ligger utanför skogens
sådomäner; ingen extra clearing behövs. Inga råhöjder, hus, bankar, gånggränser
eller tidigare parkeringsplan ändras. [Verifiering](verification.md#konkav-parkering-vid-hus-46-129).

## Nattsländegatan och hus 47 (#130, 2026-10-21)

Exakta konturer 145221624/626 från kandidat
`03d4c5201004540769c51cf62b7272f0a2c3caaf` jämförda med
[officiella OSM-svar och åtkomstkarta](references/parking-130/README.md).
`02e3fa8d86540e6b7406f3b0415c0cbb3aadbef5` (#1442) är tidigare granskad:
publicens befintliga hela civilplan/yttre övergång återanvänds, inte dess
kapacitetsstyrda femton klippta rutor eller privata config.

624 får två rader med tre hela 2,5×5 m-rutor och fri 6 m mittgång. 626 får en
enda rad med tre hela rutor i änden där den verkliga körgången lämnar tillräckligt
djup. Inget försök görs att maximera de gissade 15/20. Hela respektive källkontur
har ett gemensamt civilplan från tidigare källsamplade vägkontakter, 0,261/0,407 %
modellutning. Antal, beläggning, 4,5 m vägbredd, rader och gradering är *guess*.

Den primära åtkomstkartan kräver verkliga 145221607 samt 145221604/581 och endast
95036048:s nodsammanhängande nordliga kedja fram till befintliga 167,1;334,61.
Dessa tillförs med exakt käll-XY och lokal terrängtriangelklippning; ingen hel
vägslinga eller gångvägsomklassning importeras. Billig kontroll av samtliga nya
svepta vägbredder visar ingen överlappning med hus. Befintliga husfötter och
tidigare parkeringsplan skyddas av samma graderingsmotor. Båda ytorna ligger
utanför WALK:s z-gräns; inga påhittade gångprov eller utvidgade gånggränser.
[Verifiering](verification.md#nattsländegatan-och-hus-47-130).

## Rätta service-ID:n och bevarade lokala GC-kurvor (#133, 2026-10-21)

`03d4c5201004540769c51cf62b7272f0a2c3caaf` och originalets frysta
OSM-snapshot (SHA256 `4c1734d408d4c23896c3ba672cf4e8ccb71537d2a06f23c00a8347192d22619d`)
belägger två korta servicevägar: 145221590 (−85,75;315,14)→(−76,77;327,58),
145221588 (27,71;396,53)→(9,95;373,66). Publicen får endast dessa exakta
projektionspunkter och råtypen `highway=service`; asfalt/4,5 m är *guess*.
[Källutdrag, attribution och gemensamma noder](references/roads-133/README.md).

De tidigare stora kurvorna behålls i samma ordning med identiska punkter, bredd
3,5 m och material under `public-local-gc-connection-east/west`. De är lokala
modellerade GC-anslutningar, inte dessa OSM-servicevägar. #99/#124:s exakta
terrängklippning följer nu deras explicita `terrain:'triangles'`-flagga i stället
för en felaktig OSM-ID-lista. Den vanliga geometriska lampföljden ser de nya
servicevägarna utan specialadapter; inga privata system eller nya höjder följer med.

Granskade ID-användningar finns bara i config och den gamla klipplistan; övriga
verktyg har inga hårdkodade ID-beroenden. Inga andra servicevägar/parkeringar
eller de väntande #116/#134 genomförs här. [Verifiering](verification.md#rätta-servicevägar-och-bevarade-gc-kurvor-133).

## Norra serviceinfarten (#116, 2026-10-21)

Selektivt granskad `9eb4ccfadfdf0ffd26ae7a20dfc1e3e50c22d1b8` (#1432): endast
kompletta 145221573/582/583/596 tillförs. [Fryst primärutdrag/ODbL](references/roads-116/README.md)
bevarar exakt underlag ur SHA256
`4c1734d408d4c23896c3ba672cf4e8ccb71537d2a06f23c00a8347192d22619d`.
Befintlig `terrain:'triangles'` och surfaceGrid återanvänds utan ny helper/terräng.
573 delar punkter med korrekt 590, grenarna och 30633546 `(3,68;236,83)`.

Asfalt/4,5 m är källans uttryckliga gissningar. Endast582 anpassas till 4,4 m
i publicen: 4,5 m skulle överlappa 0,033595 m² av en befintlig hel bilruta i #128.
Käll-XY, bilrutor och parkeringsplan lämnas oförändrade. Alla faktiskt emitterade
nya vägbredder är fria från huskroppar (med gårdshål) och alla redan levererade
hela bilrutor. Ordinarie lampfunktion återanvänds; tomträdsfixturen visar 4 nya
573-stolpar och 2 borttagna gamla stolpar där nya körvägar kräver frigång. Detta
är funktionens villkorade modellresultat, inte ett uppmätt World-/mobilbudgettal.

Gamla GC-kurvor, mark-/LM-källor, höjdsamplare och appstyrning ändras inte.
#117/#131 och andra väg-/parkeringsärenden genomförs separat.
[Verifiering](verification.md#norra-serviceinfarten-116).

## Södra tvärvägen och smala servicelänken (#117, 2026-10-21)

Selektivt granskad `80c78366de5d041c073f10872873195920453ff2` (#1433): endast
145221576 och 199056948, komplett primärgeometri och en minimal `isVehicleWay`-utökning.
[Fryst underlag/ODbL](references/roads-117/README.md) bevarar fyra respektive tre
punkter ur OSM-snapshot SHA256
`4c1734d408d4c23896c3ba672cf4e8ccb71537d2a06f23c00a8347192d22619d`.
Delade noder binder befintliga 36918924/145221573 och nya tvärvägen.

Asfalt och 4,5/3 m är uttryckliga gissningar. En explicit råtyp service behåller
fordonssemantik även vid 3 m, medan den gamla breddregeln gäller oförändrat för
otypade vägar. Ingen 199056947 eller annan gångväg importeras/omklassas.
Befintligt `terrain:'triangles'` återanvänds; inga höjder, markdata, äldre vägar,
parkeringsrutor eller gårdshål ändras. Hela de emitterade nya vägbredderna är
fria från huskroppar och alla tidigare hela bilrutor.

Lampmodulen ändras inte: 3 m-länken kvalificerar inte enligt dess vanliga breddfilter.
`roadLampSpots([],[])` ger villkorat fem nya 576-stolpar och inga borttagna; detta
är inte ett faktiskt träd-/World-/mobilbudgettal. [Verifiering](verification.md#södra-tvärvägen-117).

## Parkering väster om hus 41–43 (#131, 2026-10-21)

Exakt sexhörnig kontur 145221628 från granskad
`03d4c5201004540769c51cf62b7272f0a2c3caaf`, jämförd med
[fryst officiellt OSM-svar/ODbL](references/parking-131/README.md).
Den tidigare gissningen 45 är inget layoutmål: tre hela 2,5×5 m-rutor centreras
vid längdposition 66 på den långa källkanten 0→1, med 0,10 m indrag. Befintlig
#129-radkärna används oförändrat: ett lokalt 5,066 % plan, 4 m yttre övergång
och pinnad källgräns. Hela konkava konturen har asfalt; omarkerad rest är
fri kör-/övergångsyta, inte ett påstått gemensamt civilplan. Allt detta är *guess*.

Först provad mittplacering hade 25 % antaget tvärfall och förkastades före browser.
Några få billiga lägen längs samma kant gav ett användbart läge; ingen
kapacitetsmaximering eller ny graderingshjälpare. Samtliga nu emitterade vägbredder
är fria från de tre hela rutorna. Infarten 573/590 och grenarna 583/596, levererade
i #116/#133, behålls. Inga nya vägar behöver tillföras.

Graderingens hela 4 m räckvidd ligger utanför konservativa 4 m-apronomslag för
hus 41/42/43; hus 41 har dessutom explicit befintlig apronguard. LM/GLO-källor,
husfötter, övriga parkeringsplan och bank/broar ändras inte. Gamla felplacerade
ytan låg utanför skogens sådomäner; ingen legacy-clearing behövs.
[Verifiering](verification.md#parkering-väster-om-husen-131).

## Inre serviceslingan (#134, 2026-10-21)

Selektivt granskad `4b8105adcd63f14b889aa4f99f4f3605966c95c1` (#1435): endast
kompletta 145221614/585/592/599 med exakta delade punkter.
[Fryst primärutdrag/ODbL](references/roads-134/README.md) bevarar 7/2/2/3 punkter
ur OSM-snapshot SHA256
`4c1734d408d4c23896c3ba672cf4e8ccb71537d2a06f23c00a8347192d22619d`.
Asfalt/4,5 m är *guess*. Befintlig terrängtriangelklippning återanvänds utan
nya hjälpare eller ändring av höjdkällor, tidigare vägar eller parkeringsplan.

Komponenten delar rätt noder internt och med 145221588, men ännu ingen källnod
med övrigt importerat nät. Den saknade nästa konsekutiva 95036048-länken är
34,825904 m: 1586522906 `(97,32;385,52)`→1586522929 `(68,88;405,62)`, även 614:s
ändnod. Den levereras separat i #138; ingen hel ytterring, 612 eller gångväg
importeras för bekvämlighet. Befintliga lokala modellkurvors korsningar är inte
bevis för en redan levererad OSM-nodanslutning. #132 väntar även på denna länk.

Alla faktiskt emitterade nya vägbredder är fria från huskroppar med gårdshål
och samtliga tidigare hela bilrutor. Vanlig lampfunktion används: tomträdsfixturen
ger sex tillkomna och en borttagen 588-stolpe, inte ett faktiskt World-budgettal.
En äldre global count-fixture för #116 ersätts med klassning/clearance mot aktuell
parkering; dess historiska fyra hade redan blivit två före #134 när #131
levererades. Före/efterloggar bevarar detta utan en ny antagen lampbudget.
[Verifiering](verification.md#inre-serviceslingan-134).

## Anslutning till inre serviceslingan (#138)

Publik stödändring för #100 → #98, endast nästa konsekutiva nod på redan delvis
importerade 95036048. [Fryst officiell access-map v6](references/parking-130/access-map.json)
och [källor/ODbL](references/parking-130/README.md) från #130 återanvänds utan ny APIhämtning.
Det gamla prefixets tre noder är oförändrade. Fjärde noden 1586522929
`(68,88;405,62)` följer 1586522906 `(97,32;385,52)`, en sträcka på 34,825904 m,
och delas med ändnoden på 145221614. Därmed ansluts #134:s komponent inklusive
145221588 till befintliga 95036048 och dess norra nät.

Raw v6 anger `highway=service`, inte bredd eller ytskikt. Befintliga 4,5 m/asfalt
förblir uttryckliga *guess*. Samma terrängtriangelklippning och vanlig lampfunktion
används; tomträdsfixturen ger en tillkommen kandidat, ingen borttagen, inget
World-budgettal. Ingen hel ytterring, 612, gångväg eller parkering tillförs.
[Verifiering](verification.md#anslutning-till-inre-serviceslingan-138).

## Parkering söder om hus 44 (#132)

Exakt åttahörning 145221629 från granskade
`03d4c5201004540769c51cf62b7272f0a2c3caaf`, kontrollerad mot
[fryst officiell way v1/ODbL](references/parking-132/README.md).
Raw innehåller endast `amenity=parking`, inte kapacitet, material eller höjder.
Den tidigare felplacerade förenklade konturen ersätts; gamla 22 och kandidatens 40
är inte källbelagda mål. Tre hela 2,5×5 m-rutor är en uttrycklig layoutgissning.

Befintlig `concave-row`/`gradeRow` används vid kant 0→1, `rowAlong=14`, inset 0,1 m.
Första billiga användbara läget valdes, ingen maximering. Tre faktiska befintliga
terränghöjder ger en antagen radkärna med 3,791 % lutning; befintlig begränsad 4 m
övergång och pinnad källgräns behålls. Hela källkonturen får asfalt, men resten är
omarkerad passage/övergång, inte ett påstått gemensamt helplan. Samtliga servicevägar
614/588/585/592/599 och ärlig äldre modellloop lämnas fria. Infarten är nu ansluten
via #134/#138. Ingen ny väg, motor, mobilregel eller gånggräns tillförs.
Radkärnans hela 4 m räckvidd ligger utanför alla byggnaders 4 m apronhöljen;
tidigare civilplan skyddas av befintlig stagekedja. Gammal felplacerad kontur låg
utanför skogarnas seedområden, så inget falskt skogshål behöver bevaras.
[Verifiering](verification.md#parkering-söder-om-hus-44-132).


## Färre färgritningar runt uteplatserna, #139

Importerad och anpassad från originalets `5c6fffd837ae449f47bc8cc874d9d8e5e10a94af` (#1459):
`src/siteinstancebatch.js` samlar kompletta befintliga träd-/lampinstanser som träffar
kamerans frustum i färre färgbatcher. Originalens geometrireferenser, aktuella
instansmatriser/färger, fysiska rays och skuggflaggor bevaras; de nya färgkopiorna saknar
raycast och skuggkastning. Bara ortogonala, likformigt skalade positiva källramar och
kända statiska vertexprogram kvalificerar. Ändrade instansantal, positionsversioner,
material, färgbuffer och transforms kontrolleras vid ritning; övriga fall behåller
originalritningen. Nästlade kameror/renderingsmål och uppvärmning använder originalen.

Den redan importerade `tightfrustum.js` används också på dator, med samma befintliga
`PHONE_FRUSTUM.pad` och fragmentregister i `vertexcompile.js`/`foliage.js`. Den ursprungliga
`phoneFrustum`-diagnostikreferensen behålls. Telefonens instansritning och frustum ändras inte.

Avgränsningar: originalets privata `DetailCuller`/aktiva occluders, `occlusion.js`, parkerade
bilars LOD och privata bok/interiörändring har inte importerats. Inga nya tjänster, resurser,
lagringsnycklar eller spelinslag. A/B/C/L:s separata arkitektur, glas och dörrar ändras inte.
Nuvarande publika app aktiverar ingen skuggkarta; inga uppmätta skuggvinster påstås.

Verifiering mot byggd `dist/`, Chromium1280×800 med faktisk World och samma vyer:
uteplatshörn867anrop/829066tri →845/759110, områdesvy810/847052 →784/773030.
Båda avkodade bildpar är pixelidentiska, utan browserfel eller externa anrop. Native19fall
(`siteinstancebatchtest.mjs`, befintliga `tightfrustumtest.mjs`), `npm test` och `npm run build`
passerar. En tidig kandidat tappade diagnostikreferensen före appstart; den stoppades före
publicering och den färdiga byggda omkörningen är grön. Det är en ritanropsmätning, inte FPS
på fysisk enhet. Råunderlag bevaras i en privat arbetsyta utanför repot (`~/.local/state/lunden-issue1459-20261022/public-release/`).

## Begränsad callback-diagnostik (#140)

Granskad originalrevision `5c3cd042477cd5c2352d3b1f5eb8411b535623aa` (#1507).
Endast `src/frameintervals.js` och dess rena ring/statistiktester överförs.
Beroendet är en minimal `PERF.intervals`-konfiguration; privata HitchLog,
kamera-/spel-/spar-/mediedata och Cloudflare importeras inte. Publik main anpassas
med callback-start och två CPU-faser update/render, eget bygg-id/GPU/viewport,
introduktion/hjälppaus och nativ visibility. Inga kvalitetsnivåer eller simulerings-
regler från originalet införs. Alla A/B/C/L:s geometrier behålls exakt.

`node --test tools/frameintervalstest.mjs` passerar 2/2; `npm test` auditerar
94moduler och samma-origin-nätpolicy; `npm run build` passerar.
[Publikt protokoll och mätgränser](frame-intervals.md).
Browser-/Pages-resultat och commit länkas i #140. Detta är en verktygsleverans,
inte en bekräftad orsak eller lösning av originalets rapporterade frysningar.

## Gemensam orkester och Issueflow (#141, 2026-10-23)

Granskad originalrevision `fa05fed0a339be3fa5e6c75136828ba7c88b5851` (original #1520), med lokal anpassning av
`.claude/commands/orkester.md`, `AGENTS.md`, `CLAUDE.md`, README och verifieringslänkar.
Den gemensamma kärnan importeras separat från `solwation/dirigenten-och-orkestern`
**v0.1.0**, `67507ef71c4979d8340e03e84072719651ada7df`, som squashad subtree i `.orchestra/shared`.
Ingen historik eller appkod från originalet överförs.

Kort plan, nyttig parallellism, sammanhängande leveranser och riktad verifiering
ersätter dubblerade orkesterinstruktioner. `.orchestra/project.md` behåller publicens
egna test/build/Pages-krav, båda köerna, prioritets-/ägarskapsregler och innehållsgränser.
Labels/status följer github-dashboard/public/ISSUEFLOW.md; ingen Cloudflare-tjänst,
personlig resurs, spelmekanik eller lagringsändring ingår. Originalets intake nämns
enbart som arbetsflödeskrok i separat originalcheckout, aldrig som publik integration.

Verifiering: dokumentdiff/länkar/regelmotsägelser, identisk gemensam release och ett
isolerat subtree-installations-/uppdateringsprov. `npm test` och `npm run build` samt
Pages-resultat dokumenteras i #141. Ingen appändring kräver nytt webbläsarprov.


## Resurshushållning i orkestern, #142

Granskad originaladoption: `5fdb35cfaec67bb410ad0aa917960138acc7c434`
(original #1521). Den generiska kärnan importeras direkt som granskad subtree från
`solwation/dirigenten-och-orkestern` v0.1.1,
`3ab2b3a59a8deb5d8734c258af4016a8c03b6caf`; originalets apphistorik importeras inte.
Projektpolicyn länkar till konkreta regler för minsta tillräckliga kapacitet,
resonemang, kontext och motiverad eskalering. Modellval sker när verktyget stöder det;
resurshushållning gäller även med låst modell. Acceptans och publiceringskrav behålls.
Ingen appkod, personlig resurs, lagring, spelmekanik eller tjänsteintegration ingår.
Verifiering: exakt kärnrelease, dokumentdiff/länkar/motsägelser, `git diff --check`,
`npm test` (94 moduler) och `npm run build`. Pages-resultatet länkas i #142.


## Upptäckt av orkesteruppdateringar, #143

Granskad originalkälla: `635bd3f9f292b17f4e63bf737c6411c91976c2e3`
(original #1522). Endast den lokala underhållssektionen i `.orchestra/project.md`
och README-förklaringen anpassas. Generisk procedur kommer från
`solwation/dirigenten-och-orkestern`, `cbddafa3193870c7f0693064ae303cc4d6657ff0`.
Installerad kärna/pin v0.1.1 behålls: start-/återupptagningskontrollen upptäcker
stabila releaser och versionstaggar och föreslår relevanta buggfixar. Övriga
uppgraderingar är valfria; importer är fortsatt granskade och uttryckliga.
Ingen appkod, personlig resurs, lagring, spelmekanik eller tjänsteintegration ingår.
Verifiering: diff/länkar/motsägelser och oförändrad kärna/pin, `git diff --check`,
`npm test` och `npm run build`. Pages-resultatet länkas i #143.


## Orkester v0.1.2 med fas-hooks, #144

Granskad originalkälla: `69cc95125` (original #1523). Den generiska kärnan importeras
som granskad subtree från `solwation/dirigenten-och-orkestern` v0.1.2,
`ce0d93613be74c0bf653377629500b404fb8b966`. `## Repository hooks` i
`.orchestra/project.md` blir fas-hooks (planering–uppföljning) med kvarterets egna
regler: publika gränser, uppströmsgranskning, `npm test`/`npm run build` även för
dokument och faktisk Pages-körning före stängning. Rapportintaget är fortsatt en
köintags-hook som bara körs i en separat originalcheckout. Originalets resultatbilder,
changelog och rapporttjänst ingår inte.
Ingen appkod, personlig resurs, lagring, spelmekanik eller tjänsteintegration ingår.
Verifiering: identisk kärna, diff/länkar/motsägelser, `git diff --check`, `npm test`
och `npm run build`. Pages-resultatet länkas i #144.


## Spalt i trappväggen, #145

Importerad från originalet: `1fddc8b91406384424c08c21f94e5208c877df3b` (original #1526). `STAIR.niche` i `src/config.js` och ett fyllnadsblock i `buildStructure` (`src/world.js`) direkt efter `buildStairs`: Entréplans norra vägg har en 12 cm djup inbuktning (x 3,9814–4,5313, z 5,5844–5,7044) som gick upp till taket och syntes som en mörk spalt vid flight B:s översta steg. Den fylls från varje stegs undersida (`stairUnderside`) upp till väggens topp (`slabY0`), bara när planen har inbuktningen; nischen i skrubben under trappan (`NICHE` i `src/cleaning.js`) är kvar. Originalets ändringslogg ingår inte. Verifiering: `npm test`, `npm run build` och före/efter-bilder i Chromium (`docs/verification/145/`).


## Täta grannhusens gavlar, #150

Importerad från `bad16e072f7a883bc7f8f99281af6b677a393855`
([original #1527](https://github.com/solwation/lunden-3d-apartment/issues/1527)):
enbart väggslingan i `buildBackdrop` i `src/sitebackdrop.js`. Väggkanter som
korsar sadeltakets nock delas vid korsningen, så väggtoppen följer båda takfallen.
Det tätar 24 tidigare öppna gaveltrianglar på tolv kartlagda grannhus i väster,
öster och norr, inklusive Consensum och Norra tegelpaviljongen. Befintliga
fasadbatcher, tak, fönster, plana tak och särskilda fasadbyggare behålls.
`src/southbackdrop.js` ingår inte; dess motsvarande port följs i #158.
Originalets ändringslogg och utvecklingsdokument har inte importerats. Inga nya
beroenden, resurser, tjänster eller lagringsnycklar tillkommer.

Verifiering och begränsningar finns i [verifieringsanteckningen](verification.md#täta-grannhusens-gavlar-150).


## Sankt Lars väg 41, #151

Selektiv arkitekturport från [originalets #1529](https://github.com/solwation/lunden-3d-apartment/issues/1529),
exakt granskad källa `2f3d17955663e013240ed40c949448045a4ae234`.
Importerade delar: `src/stlars41.js`, endast St Lars 41-posten (OSM way
145221569) i `src/config.js` och det anpassade `tools/stlars41test.mjs`.
Huvudbyggnaden får tre våningar ovan sockeln, lägre tvåvåningsflygel,
trapptorn vid 41A/41B, valmade plåttak och skorstenar. Befintlig OSM-kontur,
terränganknytning och sammanslagna fasad-/tak-/glasbatcher behålls;
modellens `roofY` följer nu de ritade taken. Mått, färger och de delar av
fasaden som inte syns i referenserna är modellantaganden.

Fotona har enbart varit originalets arkitekturreferenser och importeras inte.
Originalets resultatbilder, ändringslogg och miljödokument ingår inte.
Inga nya beroenden, texturer, lampor, lagringsnycklar, nätanrop eller
tjänster tillkommer; låsta beroenden installerades med `npm ci` (0 kända
sårbarheter). Befintlig källattribution och licenser behålls.
Motsvarighetskontroll: ändringen gäller enbart den namngivna byggnaden;
A/B/C/L använder andra byggare och får inga nya mått eller öppningar.
Verifiering redovisas i [verifieringsloggen](verification.md).


## Vägbrons räcken och trottoar, #153

Importerad från `ef5c6ef1fc2bb92e45348defd386958b42521c41`
([original #1530](https://github.com/solwation/lunden-3d-apartment/issues/1530)):
vägbrons byggloop och hjälpfunktioner i `src/riverbridge.js`, enbart
`SITE.bridges.roadDeck` i `src/config.js` och GC-fackverkets gröna färg.
Västsidan får upphöjd trottoar, granitkant, vägräcke och grönt räcke med
krysstag/täta spjälor; östsidan får granitkant, vägräcke och svart plåträcke
med överliggare. Kantbalkarna når fortfarande från den befintliga undersidan.
Alla nya mått och färger är fototolkade visuella antaganden, inte inmätning.
Originalets foton, ändringslogg och utvecklingsdokument importeras inte.

Publicens `trimApproach` och GC-anslutning behålls. Däck, frihöjd, broplacering,
pelare, kollisionsräcken och vattennivåer ändras inte. Färgvariationerna använder
vertexfärger inom de fyra befintliga materialbatcherna. Inga nya beroenden,
resurser, nätverksanrop eller lagringsnycklar tillkommer. Brohasharna i
`tools/riverfalltest.mjs` uppdateras till originalets nya granskade baslinje;
parkstråkens hash behålls. Se [verifieringen](verification.md#vägbrons-räcken-och-trottoar-153).


## Höje ås brovy med vass, #154

Selektiv port från [originalets #1531](https://github.com/solwation/lunden-3d-apartment/issues/1531),
exakt källa `4aa3087a7478d6734593b96eece5c40d4ecbdd23`.
Importerade block: `SITE.river.widths`/`valleyWidths`,
`SITE.riverPark.bridgeView` och dess `bridge-west`-trädfält i `src/config.js`,
`riverAt`/`shoreEnd` i `src/riverbridge.js`, vegetation i `src/riverpark.js`
och trädtyperna `weepingBirch`/`willow` i `src/surroundings.js`.
Vattenfåran blir smalare vid broarna, med vass i vattenbrynet, tätare
undervegetation och hängande trädkronor. Tidigare dalbredder behåller
strandens yttre fotavtryck, gångvägen, bropelare och frigång; nivåer och
fallet längs ån behålls. Alla nya bredder, arter och placeringar är
visuella antaganden från originalets arkiverade referens.

Publicens `trimApproach`/asfaltklippning behålls. Vägbrons geometri och
färg från originalets #1530 hör till den separata publika #153; dess block
ändras inte här. Originalets HTML-prov anpassas till
`tools/riverbridgeviewtest.mjs` och den befintliga `tools/riverat-check.mjs`.
Den ursprungliga jetpackpunkten blir en kontroll av torr bank och ståhöjd
fyra meter från bromitt; inga spelmekaniker importeras.

Inga originalfoton, resultatbilder, ändringsloggar, persondata, tjänster,
nya beroenden eller lagringsnycklar ingår. Befintliga fyra parkbatcher och
trädens instansmaterial återanvänds. Låsta beroenden installerades med
`npm ci` (0 kända sårbarheter). Egna bildpar och verifiering finns i
[verifieringsloggen](verification.md).


## HepCat-husets tak och fasader, #155

Importerad från `e6652e3b07f30ae17416521b4fcb0f86c20f0211`
([original #1533](https://github.com/solwation/lunden-3d-apartment/issues/1533)):
ny `src/hepcat.js`, `SITE.hepcat.model` och berörda HepCat-poster i
`src/config.js`, enbart HepCat-blocken för väggar/tak/sockel/takgång/fönsterljus
i `src/surroundings.js` och anpassat `tools/hepcattest.mjs`. De två befintliga
fotavtrycken behålls. Taket har valm i norr, tegelgavel i söder (nr 21), en högre
vit mittdel med tvärgående sadeltak och svart falsad plåt. En skorsten och fasta
stuprör ersätter den tidigare schematiska skorstengruppen. Alla modellmått och
färger är visuella antaganden. Ljus och takstöd följer de nya fönstren/takytorna.

Anpassning: butiksbokstäverna i södergavelns fönster utelämnas, med vanliga fasta
fönster kvar. En genererad 512×512-fasadatlas ersätter två gamla fasadtexturer;
ingen fotofil eller extern resurs tillkommer. Originalets foton, resultatbilder,
ändringslogg, utvecklingsdokument, persondata och tjänster importeras inte.
#150:s gavelrättning är redan på plats. Övrig vegetation, hus A/B/C/L och den
fristående åändringen i #154 ingår inte i denna port. Inga nya beroenden,
lagringsnycklar eller nätverksanrop tillkommer. Se [verifieringen](verification.md#hepcat-husets-tak-och-fasader-155).


## Realgymnasiet, Sankt Lars väg 20, #156

Selektiv port från [originalets #1532](https://github.com/solwation/lunden-3d-apartment/issues/1532),
exakt källa `3c140abd98a52737d566df23aad69874a900f1cb`. Ny
`src/realgym20.js`, endast OSM-post 130681301:s namn, källbeskrivning,
`template` och `model` i `src/config.js`, samt import/anropskrok i
`src/sitebackdrop.js` och anpassat `tools/realgym20test.mjs`.
Kroken skickar publicens `ground`, så sockel och fönster kan följa
terrängen. Det behållna OSM-avtrycket får ett gavelhus, en lägre länga
med kupor och trapptorn samt en högre hall. Alla mått, färger och
fasadtolkningar är visuella antaganden. `roofY` följer de ritade taken.

Fasad, glas och tak går till sina befintliga östbatcher. Hallens tak går
till den mörka takbatchen för att behålla `schoolRoof`-batchens gränser.
Gavelrättningen från #150 och övriga byggnads-/husvarianter A/B/C/L behålls.
`tools/campus-budget-check.mjs` registrerar den nya mallens bidrag i sin
befintliga 16-byggnadsledger; budgettaket ändras inte.

Originalets foton, resultatbilder, ändringslogg och utvecklingsdokument
importeras inte. Inga nya beroenden, texturer, lampor, lagringsnycklar eller
tjänster ingår. Befintlig attribution och licenser behålls. Låsta beroenden
installerades med `npm ci` (0 kända sårbarheter). Verifiering och egna
bilder finns i [verifieringsloggen](verification.md).


## Busskur i skolmurens östra ände, #157

Importerad från `a9776336eeaf4f9e98e384a9403db19acefea60c`
([original #1534](https://github.com/solwation/lunden-3d-apartment/issues/1534)):
ny `src/schoolwall.js`, berörda `SITE.school.wall.shelter`/växthus och
`SITE.street.shelterPaving`/tidtabellstolpe/stenar/hållplatsskylt i
`src/config.js`, motsvarande `schoolGrounds`/takstöd i `src/surroundings.js`,
plattor i `src/street.js` och kollision i `src/farwalk.js`.
Skolmuren kortas till x −26…13,6 och tolkas som 2 m hög; en tegelkur med
indragen bakvägg, kort västgavel, plant tak på stolpe, fast bänk och väggpapperskorg
ansluter österut till x 19,6. Växthuset flyttas från x 13…21 till x 0…8.
Plattor och skylt ansluter hållplatsen till gatan. Alla nya mått/placeringar är
visuella antaganden, inte inmätning.

#146:s markkollision bevaras genom samma gemensamma väggplan som ritning och
takgång: mur, kurväggar, stolpe och växthus är solida medan entré/östände är
öppna. Originalets gångprov anpassas till `tools/farwalk-check.mjs` och ett
riktat `tools/schoolwalltest.mjs`; originalets HTML-test, foton, resultatbilder,
ändringslogg och utvecklingsdokument importeras inte. Befintliga materialbatcher
återanvänds; inga nya texturer, beroenden, nätverkstjänster eller lagringsnycklar.
Övriga hus och vegetation behålls. Se [verifieringen](verification.md#busskur-i-skolmurens-östra-ände-157).


## Hela södergavlar upp till nocken, #158

Selektiv rättning från [originalets #1550](https://github.com/solwation/lunden-3d-apartment/issues/1550),
exakt källa `5ba0493e58576eba70349c63593990373a607eaf`: endast
väggkantsdelningen i `src/southbackdrop.js` (+4/−1 rader). En kant som
korsar sadeltakets nocklinje delas där, så fasadtoppen följer båda
takfallen. Tidigare interpolerades toppen rakt mellan ändpunkterna och
lämnade en öppen triangel mot himlen. 46 generiska sadeltakshus får
92 delade kanter och +184 fasadtrianglar, inom samma batch.

Valmade tak delas inte. Fönsterlogiken fortsätter använda de ursprungliga
hörnen; glas, mark och takgeometri är oförändrade. St Lars 41:s separata
byggare behålls. #150:s väst-/öst-/nordrättning och A/B/C/L:s egna
modeller ändras inte. Riktat `tools/southgabletest.mjs` använder samma
differentiella ray-metod som #150, mot denna publika byggare före/efter.

Inga originalfoton, resultatbilder, ändringslogg, persondata, nya beroenden,
lagringsnycklar eller tjänster importeras. Befintlig attribution och licenser
behålls. Låsta beroenden installerades med `npm ci` (0 kända sårbarheter).
Verifiering och egna bilder redovisas i [verifieringsloggen](verification.md).


## Västra servicevägen 145221612 (#148, 2026-10-23)

Granskad källa: `e1963a313512e4eaea1261217f82a9c0e2e5113f`. Endast
vägposten i `src/config.js` och den neutrala kontrollen
`tools/servicewest1463test.mjs` har överförts. Testet bevarar ett sexnodsutdrag
ur källans frysta OSM-underlag från 2026-10-08 och använder samma befintliga
58°-projektion som publicens övriga vägtester; originalets `sitegeo.js`, HTML-test,
ändringslogg och övriga appdelar följer inte med.

Hela vägen är 113,32 m och ansluter 30633546, 145221573 och 145221576 vid
kartlagda noder. Vid #148 lämnades ytteränden mot 95036048 bar; #152 ansluter nu den kompletta ringen i samma kartnod.
Råtypen är `highway=service`; asfalt och 4,5 m bredd är uttryckliga antaganden.
Publicens befintliga terrängtrianglar, huskroppar, gårdshål, hela bilrutor och
WALK-gräns bevaras. Den oförändrade lampregeln ger med tom trädlista
159→161 kandidater: fyra till längs vägen och de två nu blockerade ändlägena
på 573/576 bort. Det berörda äldre 576-testet ändras därför från fem till fyra;
det är inte en fysisk World- eller mobilbudget.

© OpenStreetMap contributors. Kartdata omfattas av
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), se
[OSM:s attribution](https://www.openstreetmap.org/copyright).
Ingen personlig resurs, gameplay, originalets lagring eller tjänstekoppling importeras.

Den avbrutna config-/test-/dokumentpatchen från tidigare ägare har granskats
och återanvänts i en ny checkout på aktuell public bas `1e1d9f8`. Originalets
sex råpunkter har kontrollerats mot exakt källrevision. Det äldre World-beviset
`633102778d383182f52587ef` bevaras i den gamla checkouten, som lämnats orörd.
Aktuell byggd före/efter-vy och skarv-/armaturkontroll redovisas med egna
nya bilder i [verifieringsloggen](verification.md). Produktändringen gäller
fortsatt bara konfigurationsposten; aktuella parkeringsplan, markkällor och
#158:s gavlar behålls.


## Råsemantik för befintliga serviceinfarter, #149

Granskad originalkälla: `ad87e2b3a21594c0491865a9c8c89c38729d7b5f`
([original #1449](https://github.com/solwation/lunden-3d-apartment/issues/1449)).
OSM 335403605 (56,40 m) och 335403606 (cirka 31 m) fanns redan i
publicen från #127, commit `e9767d1`, med samma kompletta kartpunkter,
4,5 m bredd, asfaltyta och `terrain: 'triangles'`. Ingen väg dupliceras
eller flyttas i listan för att efterlikna originalets senare importordning.

Endast två befintliga poster i `src/config.js` kompletteras med
`highway: 'service'` och normaliserad `surfaceSource`: `guess` för 605,
`osm:paved` för 606. Paved belägger hårdgjord yta, inte asfalt specifikt;
materialvalet asfalt och båda bredderna är fortsatt modellantaganden.
Den befintliga 58°-projektionen, råpunkter, ordning, parkeringsplan, hus
och markkällor behålls. 605 slutar inne i parkering 1379042188; 606
ansluter kartnoden för 36918924/1147690112.

`tools/servicepark1449test.mjs` anpassas selektivt med endast två frysta
primärfeatures ur originalets OSM-underlag och publicens befintliga
projektion. Det skyddar också redan levererad geometri/ordning och
berörda parkeringsdata. Originalets `sitegeo.js`, HTML-test, foton,
resultatbilder, ändringslogg och övriga appdelar importeras inte.
Inga nya beroenden, nätverkstjänster eller lagringsnycklar tillkommer.
© OpenStreetMap contributors, [ODbL/attribution](https://www.openstreetmap.org/copyright).
`npm ci` gav 0 kända sårbarheter. Verifiering finns i
[verifieringsloggen](verification.md).


## Hela serviceringen och separat gångväg, #152

Granskad källa: `ed5a7b251d649f45cc9a182868b57f450e9a2e4e`
([original #1464](https://github.com/solwation/lunden-3d-apartment/issues/1464)).
Befintlig OSM 95036048 kompletteras på samma listplats från fyra till
17 frysta primärpunkter, 514,23 m. De fyra levererade v6-prefixnoderna
från #130/#138 bevaras. Separat OSM 199056947 får sina två
primärpunkter, 40,37 m, `highway: 'footway'`. Varken post dupliceras.
Ringen är serviceväg, 4,5 m; gångvägen är 2 m utan egna vägarmaturer.
Bredd och asfalt är gissningar för båda. Befintlig 58°-projektion behålls.

Råanslutningar vid 36918924, 145221614/592/599 och 145221612:s
tidigare bara ytterände bevaras; gångvägen knyter 145221576 till
ringens kartnod. `tools/servicering1464test.mjs` anpassas med bara dessa
två frysta OSM-features. Servicewest-provet ändras från bar ände till
anslutning endast i ringens källnod. Serviceroad-provet skyddar fortsatt
de första fyra officiella v6-noderna, utan att begränsa vägen till prefixet.
Alla tidigare parkeringsplan, byggnader, markkällor och gavlar behålls.

Publicens `terrain: 'triangles'`, asfaltklippning och befintliga höjd-/
markfunktioner återanvänds. Ringen går över z460; stödet har verifierats
mot faktiskt emitterad och översta synliga gräsyta bortom rutnätet.
Ingen bred terrängfix importeras. #160:s separata markkant-/ramprättning
är inte del av den parade #152-baslinjen och får en egen kombinationskontroll.

Originalets foton, resultatbilder, HTML-prov, ändringslogg, `sitegeo.js`,
personliga resurser och tjänster importeras inte. Inga nya beroenden,
lagringsnycklar eller nätverksanrop tillkommer. © OpenStreetMap
contributors, [ODbL/attribution](https://www.openstreetmap.org/copyright).
`npm ci` gav 0 kända sårbarheter. Egna bilder och kontroller finns i
[verifieringsloggen](verification.md).


## Sammanhängande fjärrgräs i söder, #160

Importerad från `0ff9d52fc8dc3ff61a347dd0b0d3008d7a60d946`
([original #1552](https://github.com/solwation/lunden-3d-apartment/issues/1552)):
enbart `grassMeanColor()` i `src/grass.js` och fjärrplans-/rampblocket i
`src/southbackdrop.js`. Fjärrplanens vertexfärg beräknas från sommargräsets
faktiska detaljtextur i linjär färgrymd, inklusive gräsmönstrets genomsnittliga
blåtonsvärme. En 12 m lång ramp (visuellt antagande) möter den ritade rutnätskanten
vid z 460 där den ligger över fjärrplanet −3,01 m.

Publicens egen ritade kant är verifierad: huvudhöjningen finns kring x −102…−82,
med topp −1,8438 m vid x −94, och en mycket liten höjning kring x −32…−28.
Originalets ungefärliga spann används inte som mätvärde här. Anpassning: endast
positiva höjdskillnader får ramp; övriga fält, höjdfunktioner, banker, hus och
parkerings-/vägdata ändras inte. Allt slås samman i befintlig `south-land` med
befintligt material; inga nya meshar, material, texturer eller ritanrop tillkommer.

`tools/southfar-ground-test.mjs` testar riktad kant/färg. Gavelregressionsharnessen
`tools/southgabletest.mjs` jämför nu aktuell markkod med endast den gamla gavelns
väggloop som förevariant och samma deterministiska gräsfärgfixture i båda.
Därmed kräver den fortsatt identisk mark mellan gavelvarianterna utan att frysa
hela marken före denna godkända ändring. Originalets foton, resultatbilder,
ändringslogg och övriga test-/dokumentfiler importeras inte. Inga persondata,
tjänster, lagringsnycklar eller beroenden tillkommer. Se [verifieringen](verification.md#sammanhängande-fjärrgräs-i-söder-160).

## Brofäste och antagen parkering framför Realgymnasiet (#161)

Selektiv källa: `solwation/lunden-3d-apartment` commit
`f9ef2cc0f527af9423b1e5f366af868ae013e9ba` (original #1554).
Endast två nya `SITE.east.access`-poster, `SITE.street.bridgehead` och tillhörande
geometri i `src/street.js` överförs. Konturer, körgång, nominell kapacitet 25,
asfalt, övergångsställe, refug, pollare, skyltar och flaggplacering är visuella
antaganden från källans referensbilder, inte OSM-verifierade uppgifter.
Körgången ansluter till befintliga kartvägen 44447967.

Publicens `parkinglayout.js` och befintliga parkeringsytor används oförändrade:
16 hela rutor ryms, utan bilar, bilmodell eller `fill`-hjälpare. Flaggan är
anpassad till enbart orange färg utan text eller varumärke. Markföljande
zebraränder, refug och pollare delar befintliga materialbatcher; de tre nya
skyltarna/flaggorna har totalt sex sidmeshar. Refugen är visuell som i källan;
ingen ny kollisionsregel införs. `tools/bridgehead1554test.mjs` ersätter källans
HTML-prov med tre offentliga komponentprov, utan bil-/originalbudgetberoenden.
Befintlig lot-regel utesluter en vägarmatur inne i den nya konturen.

Inga foton, originalresultatbilder, ändringsloggar, persondata, tjänster,
lagringsnycklar eller beroenden importeras. Se [verifiering](verification.md#brofäste-och-antagen-parkering-161).


## Delad tegelstil för södra paviljonger, #164

Granskad källa: `c3b468830bfc8cb869b8332377c830cdd7454ecd`
([original #1556](https://github.com/solwation/lunden-3d-apartment/issues/1556)).
Urval: nya `src/brickstyle.js`, nr 41:s refaktor i `src/stlars41.js`,
enbart `SITE.south.brickStyle` och fasad-/fönsterkroken i publicens
`src/southbackdrop.js`. Sankt Lars väg 42/43/44/45/46/47/54 får rött
tegel, vit sockel, takfotsfris, gördelgesims och vita fönsterramar med
flack segmentspets. Mått, färger och placeringar är visuella antaganden;
de sju paviljongernas fasader har inte verifierats mot egna foton.

Varje offentlig byggnadspost, OSM-polygon (inklusive 44:s gård),
våningsantal, tak, bas/fasadfot och `roofY` behålls. Nr 41 använder samma
stilverktyg med byte-identiska ordnade positioner/normaler/färger före/efter.
Originalets senare markgraderingar, parkeringslayout och `keepBase`-poster
överförs inte. Publicens mark-/asfaltklippning och tidigare väganpassningar
är kvar. Tvåvåningshus/radhus och A/B/C/L:s separata byggare ändras inte.

`tools/brickstyletest.mjs` överförs och får ett publikt nr 41-hashprov.
Befintligt `southgabletest.mjs` delar den nya paviljongstilen mellan sina
båda gavelvarianter, så det fortsätter isolera gavelrättningen från #158.
Originalets foton, resultatbilder, ändringslogg, rapportdata, HTML-prov,
budgetändring och utvecklingsdokument ingår inte i produkten. Befintlig
attribution/licens behålls; inga nya beroenden, texturer, lampor, meshar,
lagringsnycklar eller nätverks-/speltjänster tillkommer. Befintliga fyra
sydytbatcher och två trädinstansbatcher används.

Originalets höjda sydtak tillämpas inte här. Public saknar ett motsvarande
lokalt sydtak; den faktiska ökningen mäts i befintliga batcher utan nytt
tak. Den befintliga Androidöstbudgeten 40 843 är oförändrad och passerar.
Se [verifieringen](verification.md#delad-tegelstil-för-södra-paviljonger-164).

## Mjukare kantlinjer, #165

Granskad källa: `814603f755e69da5e7d1d6adcb32a2a23ce21e35`
([original #1579](https://github.com/solwation/lunden-3d-apartment/issues/1579)).
Urval: enbart `src/architectureedges.js` och `tools/architecturetest.html`
(det senare som nytt nodprov `tools/architectureedgestest.mjs` och
webbläsarkontrollen `tools/architectureedges-check.mjs`). Kantlinjerna får byggytans
materialfärg (även per materialgrupp) med mörkningsfaktorn 0,62 (visuell
gissning) som 8-bitars normaliserad vertexfärg i det befintliga
linjebatchet. Samma ändring gjordes i `src/architectural-edges.js`
(trapphus/garage, dörrar, hiss), som är en lokal kopia med egen
djuppåverkan. Originalets ändringslogg, rapportbilder och HTML-prov ingår inte.
Inga nya beroenden, material, ritanrop eller trianglar.

## Kantlinjernas konstruktionsdata frigörs, #166

Granskad källa: `aee89d9dc6926d25749c26a059aaefac8e2eb3ce`
([original #1590](https://github.com/solwation/lunden-3d-apartment/issues/1590)).
Urval: enbart `src/architectureedges.js`. `material.onBeforeCompile` och `line.raycast`
var closures skapade inne i `architectureEdges()`, så V8 höll hela funktionens scope
(solids, triangelträd, veckindex) vid liv under hela sessionen. De är nu funktioner på
modulnivå (`edgeDepthOffset`, `noRaycast`) med oförändrad shaderkod. Samma ändring
gjordes i `src/architectural-edges.js` (trapphus/garage, dörrar, hiss), som är en lokal
kopia och behåller sitt eget djupförskjutningsvärde (enbart 1 mm, utan 0,4 %-termen).
Originalets ändringslogg och prestandadokument ingår inte. Inga nya beroenden,
material, ritanrop eller trianglar.

## Tegelhusens vindning mot normalen, #167

Granskad källa: `04612dce1ef6ac13ca780747fe4e5d4ba2f8aac6`
([original #1614](https://github.com/solwation/lunden-3d-apartment/issues/1614)).
Urval: `tri`/`upTri` i `src/brickstyle.js` och vindningstesterna i `tools/brickstyletest.mjs`.
Varje triangel vindas nu så att dess geometriska normal stämmer med den skrivna; före var
hälften omvända och belystes från skuggsidan (DoubleSide). Det lokala byte-för-byte-testet av
nr 41 har nya positionshashar (bara hörnordningen inom trianglarna ändras; normaler och färger
är identiska). Originalets ändringslogg, foton och bilder ingår inte. Inga nya beroenden,
material, ritanrop eller trianglar.

## Kantlinjer på vertexfärgade ytor, #168

Granskad källa: `8314c8f6` ([original #1615](https://github.com/solwation/lunden-3d-apartment/issues/1615)).
Urval: `edgeSurfaceColors` i både `src/architectureedges.js` och den lokala kopian
`src/architectural-edges.js` (trapphus/garage): ett ensamt material med `vertexColors` och
ett `color`-attribut räknas som en grupp över hela geometrin, så kanterna följer de målade
hörnen i stället för materialets vita grundfärg (ljusgrå linjer på mörka trappsteg, dörrar och
karmar). Originalets lekstuga, ändringslogg och bilder ingår inte. Inga nya beroenden,
material, ritanrop eller trianglar.

## Omförsök vid misslyckad eller hängd startimport, #170

Överförd från `e649a763` (original #1627) och `d46872fc` (original #1630). Inline-skyddet i `index.html` gjorde ett enda `import('./src/main.js')` (i `dist/` den paketerade filen), så ett tillfälligt 404/nätfel eller en hängd anslutning gav felkortet direkt. Nu anropar skyddet `importWithRetry(MAIN)`, ett beroendefritt omslag med samma beteende som originalets `importWithRetry` i `src/startuprecovery.js`: ett nytt försök med ny URL (`?r=1`, webbläsaren cachar ett misslyckat modulsvar per URL) efter 3 s, därefter en enda omladdning per 5 minuter (`sessionStorage`-nyckeln `kvarteret-lunden.import-reload`), och först sedan felkortet. Stalldetektorn (#1630) räknar importen som misslyckad när ingen begäran slutförts på 30 s (Resource Timing) medan kortet fortfarande säger ”Hämtar programfilerna”; ett långsamt men framskridande nät och själva husbygget utlöser den inte. Bara orsaken `import` (`causeOf`) försöks igen; WebGL-, data- och scenfel kastas vidare. Värdena finns som `STARTUP.importRetries`, `importRetryDelay`, `importReloadWindow` och `importStallTimeout` i `src/config.js` (*gissning*, literaler i `index.html`).

Ändrat från originalet: ingen omkontroll av publicerad version före försöket (`prepareStartup`/`recheck` finns inte här; projektets uppdateringsflöde ligger i `src/updates.js`), eftersom `dist/` är en enda paketerad fil utan statiska beroenden som kan komma från olika byggen. Kraschloggen (`recordStartupFailure`/`takeStartupFailure`, `module`/`tries`) och Cloudflare har inte förts över. `bootstrap.js` och `startuprecovery.js` finns inte här. CSP-hashen är omräknad; `npm test` kräver nu `importWithRetry(MAIN)` i skyddet.

Verifiering: `npm test`, `npm run build`, `tools/importretry-check.mjs` (normal start oförändrad med en begäran; första begäran 404 respektive avbruten ger ett försök med `r=1` och riktig scenstart; ihållande 404 ger omladdning och sedan felkort med orsak `import`; stallfall och ingen omladdningsloop) och `tools/startup-error-check.mjs`.


## Orkester v0.6.0 och återupptagning, #172

Den generiska kärnan importeras direkt från
`solwation/dirigenten-och-orkestern` **v0.6.0**,
`aecd631907c3374800e562c98125d905863ff925`, som squashad subtree.
Installerad tidigare version var v0.4.1 `5e48d8370f051f5a15bbb740881dbf51187316a9`;
hela mellanliggande instruktionsdiffen inklusive v0.5.0 är granskad.
Exakt importerad trädhash är `6442bd8c017d6bff86130ad9a8a3bc82f6ce6680`.
Subtree-merge och `git-subtree-*`-proveniens bevaras för nästa uppdatering.
Originalets motsvarande adoption är `a1392712`
([#1666](https://github.com/solwation/lunden-3d-apartment/issues/1666)),
men inga originalfiler eller någon originalhistorik importeras.

0.6.0 prioriterar återupptagning av oavslutat lokalt arbete. En lokal kopia får
tas bort först när innehållet bevisligen finns på main; synligt aktiva agenters
arbete lämnas orört. Den blandade uppdateringens 0.5.0 ger sessions-id med värd
och modell; befintliga id:n behövde inte byta namn. Vid detta historiska införande
behölls köordning, dåvarande tvåarbetartak, 300-sekunderspollning, 60-minutersbevakning,
Issueflow och publicens innehålls-/tjänstegränser. Det gamla kapacitetstaket ersätts
av [#273:s laststyrda regel](../.orchestra/project.md#dynamic-active-capacity). Originalets rapportintag körs bara i originalcheckouten.

Användarens automatiska stabila uppdateringsbeslut i `5329b779` är bevarat i
projektpolicyn; README är samstämmig med det. Inga appfiler, resurser, beroenden,
lagringsnycklar, spelmekaniker eller Cloudflare-integrationer ändras. Därför finns
ingen ny resultatbild eller appändringslogg. Kontroller: exakt kärnträd, hela
diffen, lokala dokumentlänkar och värdregler samt obligatoriska `npm test` och
`npm run build`. Faktisk Pages-körning och publiceringsrevision redovisas i #172.

## Blågrå campustak per byggnad, #173

Överförd från `230e23f6e3b870e1ca2307ff190b075670af4fcc` (original #1679): `SITE.east.roofColors`
(`styles` per `campus.style`, `classic`, `sources`; alla värden *guess*) i `src/config.js`, neutral
sömtextur och `schoolRoofTint()` i `src/schoolfacade.js`, samt `tintRoof()`, `vertexColors` på
`schoolRoof` och en säsongskrok i `src/sitebackdrop.js` som stänger av vertexfärgerna i snömånaderna
så att taken förblir vita. Taken tonas via vertexfärger i den delade `schoolRoof`-batchen: inga nya
ritanrop eller trianglar. Orörda tak (Realgymnasiet Sankt Lars väg 20) behåller den mörka plåten.
Originalets referensbilder, changelogpost och dokumentationsrad är inte importerade (ingen changelog
här); koden är identisk med originalets utom att `sitebackdrop.js` anpassades för nedströms rader.
[Verifiering](verification.md#blågrå-campustak-173).

## Skorstenslock på östra campus behåller sin färg, #185

Överförd från `3cb0dc816635588961457ff958ca892bc24bf28a` (original #1696, följdport till #173):
`tintRoof()` i `src/sitebackdrop.js` använder `??=` så att geometri som redan har `userData.tint`
behåller den, och skorstenslocken i `src/schoolfacade.js` och `src/campusfacades.js` får
`tint(..., schoolRoofTint())` (grå plåt i stället för byggnadens blågrå taktoner).
`campusfacades.js` importerar `schoolRoofTint` från `schoolfacade.js`; den cirkulära importen är säker
eftersom anropet sker vid körning. Samma batch, inga nya ritanrop. Originalets changelogpost och
utvecklingsdokumentation är inte importerade (ingen changelog här); koden är identisk med originalets.
[Verifiering](verification.md#skorstenslock-på-östra-campus-185).

## Karpvägen: färger och våningar, #174

Överförd från `f4376d56f5bb6135f94059914e46d2080ec2f764` (original #1680): rena *guess*-värden i
`src/config.js`: `SITE.west.facade` `0xd1c6b2` → `0xe3e1dc`, `SITE.west.roof` `0x56605d` → `0x4a5664`,
`SITE.west.karp.colors.roof` `0x34373a` → `0x465263` och `levels` 3 → 4 för Östra långan vid Karpvägen
(`88457595`). Fotavtryck oförändrade; inga nya ritanrop. Originalets changelogpost och
dokumentationsrad är inte importerade. [Verifiering](verification.md#karpvägen-färger-och-våningar-174).

## Tätare skog i ådalen, #175

Överförd från `898625ec98677979aad754e620282cb0da205808` (original #1674): `parkTreeSpots` i
`src/riverpark.js` får plättegenskaperna `spacing` (minsta avstånd, även mot tidigare träds eget
avstånd) och `exact` (`n` multipliceras inte med `treeDensity`), samt två nya plättar i
`SITE.riverPark.patches` (`forest-165719099`, `forest-333646812`, OSM-polygoner i planens
koordinater, `n`/`scale` *guess*). Befintliga plättar och `parkTreeSpots` var identiska med
originalet före porten; koden är identisk. Originalets changelogpost, dokumentationsrad och
`tools/riverparktest.html` (finns inte här) är inte importerade, och inga ekorrar eller
paddockkontroller följer med. Originalets #1685 (fler plättar) portas separat.
[Verifiering](verification.md#tätare-skog-i-ådalen-175).

## Grönare gräsmark, höstbrunning från oktober, #176

Överförd från `a4859f58a5942e2741301cc49bcb63b99804e0f9` (original #1681) och `3f51a4bd98495692dc76d03f222918358134dc29`
(original #1695): `GRASS.summer` `0x718b50` → `0x609548` och `GRASS.autumnMix` är nu per månad
(`{ 9: 0.12, 10: 0.5, 11: 0.6 }`, alla *guess*) i `src/config.js`; `src/grass.js` läser `G.autumnMix[month] ?? 0`,
skapar canvasen med `willReadFrequently: true` och `grassMeanColor` ger reservfärgen sommarfärg × 0,8 om avläsningen blir helt
noll. Enda läsaren av `autumnMix` nedströms var `grass.js`; testen `tools/southfar-ground-test.mjs` läser inte
`GRASS.summer` som hexvärde (originalets `southbackdroptest.html` finns inte här). Originalets changelogpost är inte
importerad (ingen changelog). [Verifiering](verification.md#grönare-gräsmark-höstbrunning-från-oktober-176).

## Ån ligger nere i marken, #177

Överförd från `b8649913a0b25c97b083d2d2772538a38b6b198d` (original #1684): `SITE.bridges.waterY` -6,2 → -7
och `bedY` -6,8 → -7,6 (*guess*, `shoreY` oförändrad) i `src/config.js`, samt per-hörn-breddning av
vattenbandet med `min(bank*bankScale*.4, 2.5)` i `src/riverbridge.js`. `tools/riverfalltest.mjs`: nya
konstanter, omräknad betonghash (`337755db…`) och korridortestet. `SITE.bridges` och `riverbridge.js` var
identiska med originalet före porten bortsett från nedströms `trimApproach`, som är orört. Originalets
changelogpost, dokumentationsrad och referensbilder är inte importerade (ingen changelog här).
[Verifiering](verification.md#ån-ligger-nere-i-marken-177).

## Telefonprofilen kraschar inte på frigjord geometri, #178

Överförd från `40e53ed73b1aea81813e392ea6a4ee357d9a3c43` (original #1691; bakgrund #1688, `1d5e7ce3`): `canary()`,
`reportFreed()` (WeakSet, en rapport per attribut) och etiketter (`cpuFreedName`, `cpuFreedLabel`, `userData.freeLabel`) i
`src/lowmemory.js`, samt `tools/lowmemcanarytest.mjs`. En frigjord attributs `needsUpdate = true` höjer inte längre `version`,
så three kastar inte "Resizing buffer attributes is not supported"; i stället loggas `console.error` med attribut- och
geometrinamn. Nedströms fanns bara `freeGeometryAfterUpload`; `canary()` fanns inte alls och lades till i sin slutliga form
(klon-varningen blir också `console.error`). Anpassat: originalets `bedCare`-undantag finns inte nedströms, och `src/crashlog.js`
finns inte här (ingen Cloudflare), så `console.error` är enda spåret. Bion (#1688) finns inte nedströms och portas inte.
Originalets changelogpost och dokumentationsrad är inte importerade. [Verifiering](verification.md#telefonprofilen-frigjord-geometri-178).

## Stora lövträd mellan sjukhushusen, #179

Överförd från `3b13397cf60894bb02972c691e6c9376a8758aa3` (original #1675): `SITE.south.bigTrees` i `src/config.js` (höjd, radie,
avstånd, frigång, fem gräsytepolygoner, alla *guess*) och placering i `src/southbackdrop.js` efter de glesa skogsträden som fler
instanser i `south-trunks`/`south-crowns` (tjockare stammar, avstånd till fotavtryck, vägar, parkeringar och fält;
`userData.bigTrees` skild från `userData.trees`). Patchen gick att tillämpa oförändrad; anpassat: parkeringskontrollen räknar
även `SITE.south.legacyClearings` (finns bara nedströms). Byggnads- och parkeringspolygonerna var identiska med originalet; nedströms
har tio fler `access`-vägar, vilket ger 23 i stället för 27 träd. Originalets changelogpost, dokumentationsrad och
`tools/southbackdroptest.html` (finns inte här) är inte importerade. [Verifiering](verification.md#stora-lövträd-mellan-sjukhushusen-179).


## Paviljongtak med kupor och skorstenar, #180

Överförd från `02003c7889ff2b6bc466480988bf0f4e7c692044` (original #1676): nya `src/pavilionroof.js` (gavelkupor, mittgavel,
skorstenar), blocket `SITE.south.pavilionRoof` (alla värden *guess*) och i `src/southbackdrop.js` ett anrop per paviljong i
`brickStyle.sources`, blågrå takfärg, takmaterial med vertexfärger (`S.roofColor` blir standardfärg för takgeometri utan egen) och
en säsongskrok som stänger av takets vertexfärger i snömånaderna. Nedströms hade samma sju paviljonger i `brickStyle.sources`,
samma takbatch och samma säsongsmekanism (`registerSeasonal`) före porten; koden är identisk. Originalets changelogpost,
dokumentationsrader och `tools/southbackdroptest.html` (finns inte här) är inte importerade. Referensbilderna följer inte med.
[Verifiering](verification.md#paviljongtak-med-kupor-och-skorstenar-180).

## Världens kant: avlägsna kulisser, #181

Överförd från `55e83be892806b243cf45eef993d15b12b788a8a` (original #1682; testantal `2c8c63be`): nya `src/edgebackdrop.js`
och blocket `EDGE_BACKDROP` (alla värden *guess*) i `src/config.js` (fjäderkant runt terrängrektangeln, markplatta norr om den,
åkerlappar, cykelväg, Malmövägen, lådhus och industrihallar i två sammanslagna ritanrop samt trädrader och skogsplättar som
fler instanser i `south-trunks`/`south-crowns`). Hookar: en import och `trees.push(...edgeTreeSpots())` i `src/southbackdrop.js`
(`userData.trees` utesluter kantträd, ny `userData.edgeTrees`) och `group.add(buildEdgeBackdrop(renderedTerrainY))` i
`src/surroundings.js`. Nedströms hade samma `SITE.backgroundGround`, `SITE.south.treeHeight/treeRadius` och
`lowMemory`/`registerSnow`/`registerSeasonal`; koden är identisk. Anpassat: kommentaren i `EDGE_BACKDROP` pekar inte på
originalets `docs/references/google-3d-…` (importeras inte); anropet i `surroundings.js` står efter `group.add(south)` eftersom
nedströms `southBackdropParts` har annan signatur. `tools/edgebackdroptest.mjs` är oförändrad (20 av 20). Originalets
changelogpost, dokumentationsrader, `tools/southbackdroptest.html` och `tools/parking1452test.html` (finns inte här, så
inga exakta triangeltal behövde uppdateras) är inte importerade. [Verifiering](verification.md#världens-kant-avlägsna-kulisser-181).

## Mer skog på ådalens övriga sluttningar, #184

Överförd från `23112ed9e146f6002a3fa4ca6c7e54f106650beb` (original #1685): fem gissade skogsplättar sist i `SITE.riverPark.patches`
(`forest-west-north`, `forest-west-south`, `forest-east-north`, `forest-east-south`, `forest-bend-south`; `exact`, `spacing` 8,5 m,
`scale` 1,7–2,5) i `src/config.js`. Patchen gick att tillämpa oförändrad; förutsättningen `spacing`/`exact` i `parkTreeSpots` kom
med #175 (`0cd62f4`). Originalets changelogpost, dokumentationsrad och `tools/riverparktest.html` (finns inte här) är inte importerade;
i stället gjordes en egen Node-kontroll mot config-data. [Verifiering](verification.md#mer-skog-på-ådalens-övriga-sluttningar-184).
## Villorna vid Nattsländegatan, #182

Överförd från `910f8d6301e44408c6c55d08aeaf1de8aec732df` (original #1677): `SITE.south.villas` (fasad, tak, `rise` 0,95 och åtta
solpanelstak, alla värden *guess*) och `SOUTH_VILLAS` i `src/config.js` (de 26 OSM-källorna; återanvänds i `lowRiseWindows.sources`),
samt i `src/southbackdrop.js` fasad- och takfärg per villa via vertexfärger och solpanelerna som en quad per tak i takbatchen.
Nedströms hade samma 26 OSM-id:n i `SITE.south.buildings` och samma `lowRiseWindows`; patchen applicerades för hand eftersom
filerna avviker (nedströms använde redan `wallColor` men målade fasaden med `b.facade`). Originalets changelogpost,
dokumentationsrad och `tools/parking1452test.html` (finns inte här) är inte importerade. Förutsättningen #180 (takvertexfärger) ingick.
[Verifiering](verification.md#villorna-vid-nattsländegatan-182).

## Vitputsade hus med rött tegeltak vid Sankt Lars väg söder, #183

Överförd från `ed63071a311ffefd5d6540ab12a3ada35526d4e9` (original #1678): `SITE.south.whiteHouses` (vit puts, rött tegeltak,
`rise` 1,6 och underblocket `barn` med mörkt, brantare och högre tak på OSM 88457556, alla värden *guess*) och konstanten
`SOUTH_LARS_VAG` (13 OSM-id:n, återanvänds i `lowRiseWindows.sources`) i `src/config.js`, samt i `src/southbackdrop.js` en
generalisering av villornas tintmekanism (`WB`/`roofColor`: fasad-, takhöjd och takfärg per hus via vertexfärger). Nedströms hade samma
18 OSM-id:n plus ladan 88457556 i `SITE.south.buildings` och samma `lowRiseWindows`-rad; `wallColor` fanns redan från #182, så
patchen applicerades för hand. Originalets changelogpost och dokumentationsrad är inte importerade. Förutsättningarna #180
(`cbacdac`) och #182 (`a5cd533`) ingick. [Verifiering](verification.md#vitputsade-hus-med-rött-tegeltak-vid-sankt-lars-väg-söder-183).

## Busskuren i skolmurens ände efter närbilden (#187, original #1702)

Port från `aaa86e6ed2247c21168d1d1ae200761c2b2dd261`: `school.wall.shelter` i `src/config.js` (`wallEast`, tjockare tak med `out`/`beam`, grå stolpe, ljus bänk, högre papperskorg, `pipe`, `sign`, `cabinet`, `boulder`; `stones` tömd eftersom stenblocket nu är `boulder`), `src/schoolwall.js` (murens fortsättning österut, skåpet som kollisionsfast), `src/street.js` (plattytan följer murens nya ände, stenblocket ritas) och skolgrunden i `src/surroundings.js` (eget `timber`-mesh för taket, +1 ritanrop; vertexfärger i ramens batch). Patcharna applicerades utan konflikt. Utesluten: originalets changelogpost och miljödokumentation. Farwalk-kontrollerna är anpassade i `tools/farwalk-check.mjs` (ny väg runt skåpet, stolpe-, murförlängnings- och skåpprov) och `tools/schoolwalltest.mjs`. [Verifiering](verification.md#busskuren-i-skolmurens-ände-187).

## Parkeringsrad vid bron och lågt tegelhus (#188)

Överförd från `2a24aea5c0181f4fa8204eb02e48c03c52383e9f` (original #1703). Valt: tillvalet `row` i
`src/parkinglayout.js` (en rad om sju rutor vinkelrätt mot Sankt Lars väg), `windows:false` i `src/sitebackdrop.js`, parkeringen
`guess-1554` som rad (kapacitet 7, `guess-1554-aisle` borttagen) och det låga tegelhuset `guess-1703` (platt mörkt tak, geometri *guess*) i
`src/config.js`, samt anpassning av `tools/bridgehead1554test.mjs`. Uteslutet: `reversed`, `noseToAisle` och `fill` (nedströms har parkeringarna
inga bilar, så de saknar verkan), källans `.html`-test för östra campus (nedströms finns ingen motsvarighet; antalet byggnader prövas inte där),
ändringslogg och `docs/development/environment.md` (finns inte nedströms). Förutsättningarna #161 (bridgehead/#1554), Realgymnasiets geometri
och de OSM-baserade parkeringarna i öster fanns redan. [Verifiering](verification.md#parkeringsrad-vid-bron-och-lågt-tegelhus-188).

## Gåbart område söderut till Sankt Lars väg 42, #191

Överförd från `0503758e2c47dcf6613a7a861448b02346d6921d` (original #1714, bildcommit `44766323`): `WALK.z1` 250 → 452 (*guess*;
`SITE.backgroundGround.z1` är 460 även nedströms), `southTreeFeet` i `src/surroundings.js` (sydkulissens `userData.trees` och
`bigTrees`, inte kantraderna) och trunk-diamanter för dem i `src/farwalk.js`. Nedströms `WALK` behåller `wade`, `rescue` och
`maxSlope 1,2`. Testerna anpassades: `tools/farwalk-check.mjs` fick södergångarna (till fots till 42, runt 44, väggarna vid 47/54,
en trädstam, södra kanten); upstreams cykelgångar och `perfcount`-spotarna utesluts (nedströms finns ingen cykel eller `perfcount`).
`servicepark1449test`, `servicewest1463test` och `servicering1464test` hävdade `WALK.z1 === 250`/"vägen ligger söder om gränsen"
och jämför nu mot den gamla gränsen 250. Originalets changelogpost och miljödokumentation är inte importerade.
[Verifiering](verification.md#gåbart-område-söderut-till-sankt-lars-väg-42-191).

## Orkester v0.6.1, #189

Den generiska kärnan uppdaterad från v0.6.0 `aecd631907c3374800e562c98125d905863ff925` till
`solwation/dirigenten-och-orkestern` **v0.6.1** `432e1879416a91215b4e174699c7af705fd0359d` (versionstagg)
med `git subtree pull --squash`; importerad trädhash `5529ad7549d96cd093894fb67ee3f04d84d2ef72` är identisk med uppströms.
Hela instruktionsdiffen (3 commits) är granskad. Nytt: kärnans egen `/orkester` startar kösession, korta turer i den delade
verifieringskön, skilda infogningsankare och behåll-båda vid konflikter i loggar som bara växer, chattsvar skrivs in på
issuet, arbetare stoppar processer via PID, committar vid delmål och skickar inga personuppgifter till externa tjänster.
Inget motsäger värdreglerna: här startar `/orkester` redan en kösession, arbetare committar lokalt och dirigenten publicerar
(ingen push från arbetare, inga PR). Inga appfiler ändras. Originalets motsvarande import spåras i
[#1717](https://github.com/solwation/lunden-3d-apartment/issues/1717).

## Gång- och cykelbana på båda sidor av vägbron (#194, original #1704)

Port av originalets `1e2824e6` (bildcommit `22d5f32d`) som diff: `roadDeck.eastWalk` (3 m) och `roadDeck.westFill` (0,75 m) i
`SITE.bridges.roadDeck`, `deckAt`/`deckUnderAt` över hela bredden (`inSlab`), `parapet()` återanvänds på östra ytterkanten,
östra plattan, landfästena och kantbalken breddas, svarta plåtkanten och västra räcket tas bort, `railSegs(..., sides)` i
`src/farwalk.js`, asfaltanslutningar i båda ändar (nedströms med `trimApproach`), `tools/eastwalk1704test.mjs`, nya gångar i
`tools/farwalk-check.mjs` och omräknade hashar i `tools/riverfalltest.mjs` (identiska med originalets). Nedströms `roadDeck`
motsvarade originalets föregående tillstånd. Utesluts: originalets changelogpost, miljödokumentation, `farwalktest.html`
(nedströms `farwalk-check.mjs`) och bildfilerna (nya egna bilder). Ingen cykel nedströms; "cykelbana" är bara namnet på banan.
[Verifiering](verification.md#gång--och-cykelbana-på-båda-sidor-av-vägbron-194).


## Trädkronor utan lådformat block, #193

Överförd från `212dd610` (original #1723): `FOLIAGE.coreScale` (far 0,62) och `FOLIAGE.cardScale` (far 1,4) i `src/config.js` (*guess*, efter ögonmått) och deras användning i `lobeGeometry` i `src/foliage.js`. En fjärrlob har bara 8 (mobil 5) lövkort, så dess täta kärna syntes som ett kantigt block i kronan från södra gatan; kärnan är nu mindre och korten större. Samma trianglar per lob, samma ritanrop, inga nya texturer. Gäller sydkulissens skog, de stora träden och kantträden (delar `lobeGeometry('far')`). Originalets ändringslogg och utvecklingsdokument är inte förda över (projektet har ingen ändringslogg).

Verifiering: `npm test`, `npm run build` och Chromium (SwiftShader) före/efter från samma kamera vid en sydkrona nära Sankt Lars väg 42: blocket borta, ritanrop 20 → 20, trianglar 303 881 → 303 881, texturer 44 → 44, inga sidfel. Resultatbilder: [före](verification/193/fore.png), [efter](verification/193/efter.png).

## Entréer på paviljongerna i söder, #195

Överförd från `e0827648` (bilder `0d42c50a`, original #1722): `planEntrances(b, streets)` och femte parametern `{streets, ground}` till `brickPavilion` i `src/brickstyle.js` (1–2 entréer per paviljong med vit karm, mörkgrön dubbeldörr, litet tak och trappsteg mot marken, allt i fasad-batchen; markfönster under dörrarna utelämnas), `SITE.south.brickEntrance` i `src/config.js` (alla mått *guess*), gatorna (Sankt Lars väg, `S.access`, `S.paths`) samlade i `src/southbackdrop.js`, och entrékontrollen i `tools/brickstyletest.mjs`. Patchen gick på utan avvikelser i `brickstyle.js`; config, southbackdrop och testet applicerades för hand (olika omgivande rader). Originalets ändringslogg och miljödokument är inte förda över (ingen ändringslogg här; ingen motsvarande miljöfil).

Verifiering: `node --test tools/brickstyletest.mjs` 6/6, `npm test` och `npm run build` gröna. Chromium (SwiftShader) före/efter, 1100x760, samma kamera 11 m framför entrén, UI-överlägget dolt: nr 42:s nordvästra entré 410 → 410 ritanrop, 769 206 → 769 430 trianglar, 52 → 52 texturer; nr 45:s entré 924 → 924 ritanrop, 975 632 → 975 856 trianglar, 59 → 59 texturer; inga sidfel. Marken är i stort sett plan vid dörrarna, så trappstegen blir en avsats med få eller inga extra steg. Bilder: [42 före](verification/195/sl42-fore.png), [42 efter](verification/195/sl42-efter.png), [45 före](verification/195/sl45-fore.png), [45 efter](verification/195/sl45-efter.png).

## Inre grönt räcke på vägbron, #196

Överförd från `3c92d4b5` (original #1730): `roadDeck.inner` (`west`/`east`, *guess*) i `src/config.js` och två extra `parapet`-anrop i `src/riverbridge.js`; endast stålbatchen växer.

Verifiering: `node --test tools/riverfalltest.mjs tools/eastwalk1704test.mjs`, `npm test`, `npm run build` och `tools/farwalk-check.mjs` gröna. Detaljer och bilder: [verification.md, #196](verification.md#inre-grönt-räcke-mellan-vägräcke-och-gc-bana-196).

## Klockhusets mittparti mot parken, #197

Överförd från `5d3437ed` (original #1733, första rättelsen): `campus.centre` i `src/config.js` vänd mot parken (risalit, fronton, bågfönster och torn). Inte överfört: brevlådan (#1706, spelinslag).

Verifiering: `npm test`, `npm run build` och `tools/farwalk-check.mjs` gröna. Detaljer och bilder: [verification.md, #197](verification.md#klockhusets-mittparti-vänt-mot-parken-197).

## Lågt tegelhus vid bron, #198

Överförd från `0f81d668` (original #1731): ny polygon för `guess-1703` i `src/config.js` och det valfria fältet `sunk` i `src/sitebackdrop.js`. Alla mått *guess*.

Verifiering: `node --test tools/bridgehead1554test.mjs`, `npm test` och `npm run build` gröna; inga nya ritanrop. Detaljer och bilder: [verification.md, #198](verification.md#lågt-tegelhus-vid-bron-flyttat-och-sänkt-198).

## Parkeringsraden vid kantstenen, #199

Överförd från `6346d821` (original #1735): `guess-1554` (rad och polygon) och västkanten på `guess-1703` i `src/config.js`. Inte överfört: bilmodellens fält (`fill`/`reversed`/`noseToAisle`), eftersom bilmodellen saknas här.

Verifiering: `node --test tools/bridgehead1554test.mjs tools/edgebackdroptest.mjs` gröna. Detaljer och bilder: [verification.md, #199](verification.md#parkeringsraden-vid-bron-flyttad-mot-kantstenen-199).

## Låg byggnad bakom Realgymnasiets sal, #200

Överförd från `e5c7a796` (original #1732): `guess-1732-ne`/`-recess`/`-sw`/`-annex` ersätter `Komplementbyggnad 88457600` i `src/config.js`, och det valfria fältet `units` (takaggregat) i `src/sitebackdrop.js`. Ny `tools/eastlowbuildingtest.mjs` ersätter originalets `eastbackdroptest`-kontroll.

Verifiering: `npm test`, `npm run build`, `eastlowbuildingtest`, `realgym20test` och `bridgehead1554test` gröna. Detaljer och bilder: [verification.md, #200](verification.md#låg-byggnad-och-tillbyggnad-bakom-realgymnasiets-sal-200).

## Branta valmtak och Klockhusets gårdsvolym, #201

Överförd från `fcfc0646` och `d736d4f1` (original #1733/#1734): valmtaksgeneratorn och `buildCourt` i `src/campusfacades.js`, samt `hip`, sektioner och `roofs` i `src/config.js`. Inte överfört: brevlådan (#1706).

Verifiering: `npm test`, `npm run build`, `tools/east-campus-check.mjs` och `tools/farwalk-check.mjs` gröna. Taken jämfördes med originalets kod och var identiska utom brevlådan. Detaljer och bilder: [verification.md, #201](verification.md#branta-valmtak-per-del-och-klockhusets-gårdsvolym-201).

## Fler och större träd vid Klockhuset, #202

Överförd från `0f3679db` (original #1738): `SITE.east.treeScale` och fyra nya `treePatches` i `src/config.js`. Alla värden *guess*.

Verifiering: `npm test` och `npm run build` gröna. Ingen trädtest finns här. Detaljer och bilder: [verification.md, #202](verification.md#fler-och-större-träd-vid-klockhuset-202).

## Lekplats på Sankt Thomas skolgård, #203

Överförd från `60d560e1` (original #1737): ny `src/schoolyard.js`, `drape()` utbruten i `src/sitebackdrop.js` och `yard` på 145221572 i `src/config.js`. Gårdsposterna rättades först i #204 (se #59-avsnittet). `CAMPUS_LOD.maxTris` höjdes från 40 843 till 41 700 (+749 trianglar för lekplatsen; originalet har den i alla profiler).

Verifiering: `npm test`, `npm run build`, `tools/east-campus-check.mjs` och `tools/campus-budget-check.mjs` gröna (telefon 41 363 trianglar). Detaljer och bilder: [verification.md, #203](verification.md#lekplats-på-sankt-thomas-skolgård-203).

## Klockhusets torn fritt från taket och öppen gård i byggnad 88, #209

Överförd från `8f41bd54` (original #1743) och `95e5b176` (original #1744), bara i `src/config.js`: Klockhusets `tower.base` 1,4 → 3,0 så att sockeln och urtavlorna står fria från takfallet, och `inward: true` borttaget ur `anshelm.roof` så att byggnad 88:s tak faller tillbaka till takfoten vid den öppna gården utan glasvägg (alla mått *guess*). Originalets `tools/eastbackdroptest.html` och changelog finns inte här.

Verifiering: `npm test`, `npm run build` och Chromium-prov (SwiftShader) av scenen: strålar in mot gården träffade glas vid x 36,1 före och inga efter (höjd 10–13 m), takhöjden vid gården 14,5 → 10,3 m. Före/efter-bilder: [verification.md, #209](verification.md#klockhusets-torn-fritt-från-taket-och-öppen-gård-i-byggnad-88-209).


## Nordic Wellness S:t Lars Sportcenter ersätter NTI-skolan, #210

Importerad från `aff257de94f6c820b7312445a7ee51d5fac59e92` (original #1745): `src/nordicgym.js`, `template:'nordicgym'` i `src/sitebackdrop.js`, posten `guess-1745` i `SITE.east` (ersätter den klassiska skolposten för OSM-väg `88457612`, ingen dubblett) och uppslaget via `osm` i `src/surroundings.js`, samt OSM-källfilen `docs/references/surrounding-views/nordic-wellness-osm-check-2026-10-31.json`. Fotavtrycket är ytterrektangeln av OSM-vägen (cirka 55 x 19 m); våningar, höjder, solpaneltak, låg sydvästdel och glashörnet i sydost är *gissningar* (*guess*) från originalets Google 3D-vyer. Dessa skärmdumpar har inte kopierats hit. Inga personliga resurser, spelinslag eller tjänster ingår; originalets `eastbackdroptest.html` och ändringslogg finns inte här.

Verifiering: `npm test`, `npm run build` och scenprov i Chromium (en gymbyggnad `guess-1745` på x -38,9...15,9, z -71,3...-52,5, tre våningar, ingen kvarvarande NTI-post, inga sidfel) samt före/efter-bilder i `docs/verification/210/`.


## Nordic Wellness flyttas, NTI-skolan återställs, #212

Importerad från `7b901876ec00857b6132578a47796db75667593e` (original #1756, rättelse av #1745/#210): skolposten för OSM-väg `88457612` är tillbaka i `SITE.east` exakt som före #210, uppslaget i `schoolGrounds` i `src/surroundings.js` går på `source==='88457612'` igen, och gymposten är nu `guess-1756` (x -231,5...-176,5, z -246,5...-227,5, `model.unit` på (-179,9, -237)) vid Sankt Lars väg 90–92, utanför gångytan. Referens-JSON:en fick en rättelse. `tools/eastbackdroptest.html` och ändringsloggen finns inte här.

Teleportplatsen Nordic Wellness (#211) flyttades till x -226, z -197 (gångytans norra kant, `yaw -0,62`, `pitch 0,12`) med sidan och glashörnet i bild; punkten valdes där stödhöjden stämmer med `groundY`/`renderedTerrainY`.

Verifiering: `npm test`, `npm run build`, `tools/place-shortcuts-check.mjs`, `tools/places-browser-check.mjs`, `tools/place-picker-check.mjs` samt bilder i [docs/verification/212/](verification/212/README.md).


## Nordic Wellness flyttas öster om Sankt Lars väg, #213

Importerad från `b7b3e82e78ab1632616a5638968a2304a5b744ed` (original #1762, rättelse av #1756/#212): gymposten är nu `guess-1762` (ersätter `guess-1756`) på OSM-väg `1136415461`, öster om Sankt Lars väg mellan vägen och Skånevägen: ytterrektangeln 68,8 x 36,7 m, vriden 8,7 grader, plan x -206,7...-160,0, z -367,5...-294,0, alltså norr om gångytan (z >= -200). `src/nordicgym.js` bygger nu i fotavtryckets eget led och vrider det på plats. Referens-JSON:en fick `correction_2026-11-01_1762`, Overpass-frågan och vägens geometri; #212:s egen rättelsetext behölls. Originalets bilder, `tools/eastbackdroptest.html` och ändringslogg finns inte här.

Teleportplatsen Nordic Wellness flyttades till x -140, z -197 (gångytans norra kant, gångstråk, `yaw 0,31`, `pitch 0,1`, markhöjd 4,96 från `groundY`/`renderedTerrainY`); gymmet ligger cirka 100 m rakt norrut, sidan mot vägen, glashörnet och lågdelen i bild.

Verifiering: `npm test`, `npm run build` och Chromium-bilder i [docs/verification/213/](verification/213/README.md).


## Plankskärmar på uteplatserna, #214

Överförd från `925ee9928c0ad503d06e5623390504d28297f869` (original #1786): ny `src/screenwall.js`, `SCREEN_WALL` i `src/config.js`, grannarnas uteplatsväggar och takterrassernas skärmar i `src/exterior.js` (`screenWallParts` slås ihop i befintligt stängselparti) samt `M.fence` med brädtextur och L1007:s egna två väggar i `src/world.js`. Tjocklek, kollision och mått är oförändrade, inga nya material eller draw calls; alla värden *guess*. Originalets ändringslogg och miljödokument finns inte här. Texturens slumpfrö är `214`.

Verifiering: `npm test`, `npm run build` och före/efter-bilder med samma antal draw calls: [docs/verification/214/](verification/214/README.md).

## Nordic Wellness vänds mot vägen, Grenhuset läggs till, #216

Importerad från `761257f9aea9daab76d7112304d60f9f7d57a85f` (original #1788): `src/nordicgym.js` vänder gymmets glasfasad och glashörn mot Sankt Lars väg (korta västsydvästra sidan och den södra parkfasaden), flyttar lågdelen till gymmets östra ände och bygger Grenhuset (OSM-väg `88457557`, tre våningar tegel med plattak och fönsterrader mot vägen) på västra sidan av vägen. Allt går i östra fondens befintliga `facade`/`roof`/`glass`-batcher: inga nya draw calls, texturer eller ljus (originalet mätte +136 trianglar). Gymposten `guess-1762` i `src/config.js` är oförändrad bortsett från kommentaren. Originalets ändringslogg- och personreferenser ingår inte; kommentarerna hänvisar inte till originalets foton.

Verifiering: `npm test` grön. Resultatbilder i `docs/verification/216/`: `rapportvy.png`, `oversikt-hogt.png`, `fran-vagen.png`, `fran-vagen-grenhuset.png`. Chromium med SwiftShader; ingen fysisk enhet.

## Servicebyggnad, små paviljonger och tegelhus söder om ån, #217

Importerad från `39b98941151dd5683c2b900ea095b2d65411e136` (original #1793): `SITE.south.brickHouses` och `SITE.south.annexes` i `src/config.js`, ny `src/southannex.js` samt `brickHouses`, `annexParts` och `solids` (träd undviker byggnaderna) i `src/southbackdrop.js`. Sankt Lars väg 48 och 49 (OSM `88457584`, `88457589`, samma källor och fotavtryck här) är i rött tegel med mörka tak; den låga vita servicebyggnaden vid nr 47 och två små gavelpaviljonger ritas som lådor i de befintliga `facade`/`roof`-batcherna. Inga nya ritanrop, material eller glas (+132 trianglar). Alla värden är *guess* från originalets visuella granskning. Originalets ändringslogg och referensbilder ingår inte; `keepBase` i originalets bygglista finns inte här och behövs inte. Senare originalcommits (#1794, #1803, #1805, #1806) har egna portningar.

Verifiering: `npm test` grön; före/efter-bilder och ritanrop i [docs/verification/217/](verification/217/README.md). `tools/southgabletest.mjs` (ingår inte i `npm test`) faller på OSM-byggnad `333642383` både före och efter ändringen, orelaterat.

## Höje å förlängd uppströms till Malmövägen, #218

Importerad från `b79b5ab89d597f4e9965edce6b4432e19f22416d` (original #1790), `a7405ae85e7b740a9f6c38d901a6308db9b1668e` (original #1800) och `3f55a411e66094bceb18132ece4bf7bbe7f1d43e` (original #1802). Härvarande `SITE.river.path` slutade på samma hörn som originalets före #1790 (`[204.64,74.37]` … `[-248.18,251.46]`, 19 hörn), så originalets sex OSM-hörn (väg 137217705) läggs först och `SITE.river.upstream` (`count`, `open`, `edgeFade`) samt bredder/bankar för de nya hörnen följer med oförändrade (*guess*). Fallet är fortfarande förankrat vid vägbron; de 19 mätstationerna börjar vid `upstream.count` i `tools/riverfall.mjs`, `tools/riverheight-api.mjs` och `tools/riverfalltest.mjs` (stationspunkterna är identiska med referensexporten).

- `src/surroundings.js`: `riverWeight` med #1790:s öppning öster om x 195–210 och kanttoning samt #1800:s `SITE.river.northFade` (16 m), så steget vid z 60 (upp till 2,27 m för x ~130–195) försvinner. Terrängens förfining använder samma vikt.
- `src/edgebackdrop.js`: `band()` (geringat 6 m vattenband) och `skirtTop()` för det sluttande kantbandet, `EDGE_BACKDROP.rivers` från terrängkanten till Malmövägen, och #1802:s lyft av vägremsor i `ribbon()` över bandet. Samma `edge-land`-mesh, inga nya draw calls. Kantbandet med terränghöjd (`skirtParts(far, ground)`) fanns redan här; `skirtTop` och `band` saknades och följer med här.
- `src/riverbridge.js`: `upstreamRiverZone`. Här finns inget plask eller glid; motsvarigheten är vattenspärren och räddningen till stranden. `waterBlocked`, `tooSteep` och `waterRescue` i `src/farwalk.js` samt z 60-vakterna i `Navigation` (`src/navigation.js`) täcker därför den nya sträckan.
- `src/riverpark.js` och `SITE.riverPark`: trädzonen `upstream-banks` och egna seedade tuvor/buskar längs de nya hörnen; #533:s befintliga placering är orörd.
- Fiskar finns inte här, så originalets fiskdel gäller inte. Originalets ändringslogg, `player.js`, `tools/farwalktest.html`, `tools/bridgetest.html` och `tools/respawntest.cjs` finns inte här. Motsvarande omförankring av stationerna görs i `tools/farwalk-check.mjs`, som också prövar räddningen vid uppströmshörn 1.

Verifiering: `npm test`, `npm run build`, `node --test tools/riverfalltest.mjs` (7/7), `node tools/edgebackdroptest.mjs` (inklusive #1802:s två nya kontroller) och `tools/farwalk-check.mjs` mot källservern (alla, inklusive räddning vid uppströmshörn 1). Före/efter-bilder och höjdmått i [docs/verification/218/](verification/218/README.md). Chromium med SwiftShader; ingen fysisk enhet.
## Thermo Fisher-hallen och två parkeringar i västra kvarteret, #220

Överförd från `21b517a62b2e73dd77b1049cc26f2bf8071cae03` (original #1794) och `198f76ac6eb57a11b947a5c9de810a0ce3fb8c3f` (original #1803): `src/southannex.js` får `roof: 'hip'` (valmat tak) och `wall` / `roofColor` per post (`hipRoof` i `SITE.south.annexes`); hallen, dess låga flygel, en lada och ett hus i skogen är nya `annexes.items` i `src/config.js`. OSM-parkeringarna `145221622` och `145221630` ligger i `SITE.south.parking` som ren asfalt utan rutor (samma konturer som i originalet, hämtade från OSM 2026-11-02; originalets referens-JSON kopierades inte). Kantbandets södra sida i `EDGE_BACKDROP.skirt` börjar vid x 30 i stället för -12, annars täcker bandet parkeringen 145221622. Alla värden är *guess*. Originalets ändringslogg, miljödokument och `tools/southbackdroptest.html` finns inte här, och de två justerade kontrollerna i det testet saknar motsvarighet: nedströms finns inget sådant test.

Verifiering: `npm test` grön; före/efter-bilder, oförändrat antal ritanrop och +746 trianglar per vy i [docs/verification/220/](verification/220/README.md).


## Mörka skifferstak och grönare skolgårdar i norra skolkvarteret, #221

Importerad från `398e9a9cc2b1455fd50868d8f95cea0209a47e5a` (original #1796). `SITE.east.roofColors` hade här samma värden som originalet före #1796 och `styles` (`ward`, `stenhammar`, `anshelm`, `klockhuset`) samt `classic` sänks nu till samma mörka skifferfamilj som `laundry` (`laundry` är oförändrad; #222 hanterar Kunskapsskolans tak). Gårdarna vid Framtiden, Freinet och Höjebroskolan får färgen `0x9a9a90`, Montessorigården nytt grus `0xa89f86`, och Freinet och Montessori får var en gräsoval via befintliga `yard.lawns` (går i `access`-batchen). Alla färger och ovaler är *guess* från originalets visuella granskning. Originalets ändringslogg ingår inte. Lekplatserna (#227) och Kunskapsskolans tak/häck (#222) är egna portningar.

Verifiering: `npm test` grön; före/efter-bilder i [docs/verification/221/](verification/221/README.md). Ritanrop oförändrade i alla tre vyer (+1043 trianglar för gräsovalerna). Chromium med SwiftShader; ingen fysisk enhet.

## Kunskapsskolans tak och häck vid Klockhuset, #222

Importerad från `7fa065d7f7758d7f334834f1c5e7b52653dcb1d7` (original #1797). `SITE.east.roofColors.styles.laundry` (Kunskapsskolan, byggnad 19) ändras från `0x4d5564` till `0x3c4864`; övriga stilar från #221 är orörda. Parkeringen `145221623` (Klockhuset, samma kontur som i originalet) får en `yard` med bara häck (två sträckor med lucka för gångvägen), och en rad i `src/sitebackdrop.js` gör att parkeringar också ritar sin `yard`. Allt är *guess* från originalets visuella granskning. Originalets ändringslogg och miljödokument ingår inte.

Verifiering: `npm test` grön; före/efter-bilder i [docs/verification/222/](verification/222/README.md). Ritanrop oförändrade (176 och 61), +72 trianglar per vy.

## Varierade fasad- och takfärger söder om ån, #219

Importerad från `7684219a197cdd0ad5150c818c5a9c05a0873578` (original #1795): `facades`, `roofs` och `rises` i `SITE.south.villas` och `SITE.south.whiteHouses` i `src/config.js` samt `houseVariant` i `src/southbackdrop.js`. Varje hus väljer färg, takfärg och taklutning ur en liten palett med en stabil hash av OSM-id (ingen slump); ladan 88457556 behåller sitt mörka tak. `villas.sources` och `whiteHouses.sources` är identiska med originalets. Avvikelse: nr 48 och 49 (`brickHouses`, #217) ligger också i `whiteHouses.sources`, så här får `brickHouses` företräde (`PV=V??(BH?null:WB)`); originalets rad låter vit palett gå före tegel. Inga nya ritanrop eller trianglar (före/efter identiska). Alla värden är *guess*. Originalets ändringslogg ingår inte (kvarteret har ingen).

Verifiering: `npm test` grön; före/efter-bilder och ritanrop i [docs/verification/219/](verification/219/README.md).

## Kallby ängar och bostäderna i norr i fonden, #223

Importerad från `cf116e2082c96214422e0879dc63725689cedcfc` (original #1798) och `b17e022fa5eb39f07a4cb89f899f26f13f873425` (original #1808). Kantbandet (`band`, `skirtTop`) kom med #218, så koden gick att föra över nästan oförändrad.

- `EDGE_BACKDROP.footprints` i `src/config.js` (116 OSM-fotavtryck norr och nordväst om terrängen, hämtade 2026-11-02) och `footprintGeometries(ground)` i `src/edgebackdrop.js`: väggar från lägsta markhörnet (följer kantbandet), flata tak, sadeltak på små rektanglar och ett indraget mörkt takvåningsplan på rektangulära block med fyra våningar eller fler. Geometrin slås ihop med de befintliga `edge-houses`-lådorna i samma mesh (inget nytt ritanrop). OSM-utdraget finns i `docs/references/surrounding-views/osm-north-2026-11-02.json`.
- `EDGE_BACKDROP.ground` (136 OSM-parkeringar, gräsytor, buskmark, vägar, stigar och ett dike) och `groundParts()`, som läggs i `edge-land` och hoppar över allt närmare än 90 m från terrängen (kantbandet lutar över det). `E.lowMemory.ground = false`: telefoner får varken fotavtrycken (`houses: false` gäller samma mesh) eller markytorna. Originalets markutdrag `docs/references/surrounding-views/osm-north-ground-2026-11-02.json` följer med.
- `tools/edgebackdroptest.mjs`: originalets 8 + 6 kontroller, oförändrade.
- Alla färger, våningshöjder och takformer är *guess* från originalets visuella granskning. Originalets ändringslogg och miljödokument ingår inte (finns inte här); träden som döljer markytorna ovanifrån (#1804) är en egen portning.

Verifiering: `npm test`, `node tools/edgebackdroptest.mjs`; före/efter-bilder, ritanrop och trianglar i [docs/verification/223/](verification/223/README.md).

## Klippta häckar längs sjukhusparkeringarna söder om ån, #225

Importerad från `00add7eadb7a523426afea00ae389dc2a9d68240` (original #1805): `SITE.south.yard` i `src/config.js` (33 häckboxar, 1,0 x 0,8 m, en långsida vid vardera OSM-parkeringen 145221619, 145221626, 145221628 och 145221629) och en rad i `src/southbackdrop.js` som ritar dem med `schoolyardParts` (#222) i södra fondens `land`-batch. Parkeringskonturerna är identiska med originalets, så häcklinjerna är oförändrade. Telefoner (`lowMemory`) hoppar över dem. Alla mått och färgen är *guess*. Originalets ändringslogg, miljö- och prestandadokument och `tools/southbackdroptest.html` ingår inte (nedströms finns inget sådant test).

Verifiering: `npm test` grön; före/efter-bilder i [docs/verification/225/](verification/225/README.md). Ritanrop oförändrade, +396 trianglar per vy på desktop, 0 på telefon (`?lowmem`).


## Mörkare sommarkronor och tätare ådal, #224

Importerad från `c34d9a0e8cb30f0cacde95ca9ecb71e9ef2b1b89` (original #1804). `SEASON.trees` för maj–september (mörkare och blåare; övriga månader orörda), `SITE.south.treeHeight`/`treeRadius` (7–16 / 2.8–6.4 m) och `SITE.riverPark.treeScale` (1.2–2.6) hade här samma värden som originalet före #1804. Nytt: `SITE.riverPark.infill` (36 mindre träd i sex ådalsfält), `parkInfillSpots` i `src/riverpark.js` och ett sista block i `trees()` i `src/surroundings.js` med egen slumpström och egen seed; det hoppar över mobiler (`lowMemory`). #218:s `upstream-banks` och dess växtlighet är orörda eftersom infyllnaden bara läser `parkTreeSpots` och aldrig delar dess slumpström. Alla värden är *guess* efter ögonmått. Originalets ändringslogg och miljö-, växt- och prestandadokument ingår inte.

Verifiering: `npm test` grön (inklusive `tools/seasoncrowntest.mjs`); före/efter-bilder, instans- och ritanropsmätning i [docs/verification/224/](verification/224/README.md). Trädkronor 2208 -> 2244 på dator, oförändrat på mobil; samma antal InstancedMesh (21/20).

## Klippta häckar kring tomterna i söder, #226

Importerad från `308b12b6edbede82daeccfb3d4712d6318e845ea` (original #1806): `src/southgardens.js` (oförändrad), `SITE.south.gardens` som egen delblock efter `whiteHouses` i `src/config.js` och en rad i `src/southbackdrop.js` som lägger häckarna i fasadbatchen (`gardenParts`, hoppas över av `lowMemory`). Villa- och vithuskällorna, vägarna (`paths`, `access`), parkeringarna och byggnaderna ger samma 136 häckdelar som i originalet (kontrollerat med `gardenHedges()`), så layouten är oförändrad. Hus, vägar och parkeringar som häckarna undviker kommer från #219, #223 och #225. Alla mått och färgen är *guess*. Originalets ändringslogg, miljö- och prestandadokument och `tools/southbackdroptest.html` ingår inte (nedströms finns inget sådant test).

Verifiering: `npm test` grön; före/efter-bilder i [docs/verification/226/](verification/226/README.md). Ritanrop oförändrade (26/26), +544 trianglar per vy på desktop, 0 på telefon (`?lowmem`).

## #228: `tools/southgabletest.mjs` stale pitch expectation

The test's gable-ray subtest failed for OSM building `333642383` (a villa) because it computed the ridge from `b.rise`, while the builder draws the villa/white-house pitch variant (`houseVariant(...rises...)`, public #182/#183/#219). Not a missing port: the original has no such test and no `333642383` in its data. The test now mirrors the drawn pitch via the exported `houseVariant`; no check was loosened (same 46 bodies, 92 edges, two triangles per split edge).

## Lekhörn och staket på skolgårdarna, #227

Importerad från `d177f330ec234ee64e198a4f5afff220516176f7` (original #1807): `src/schoolyard.js` (valfritt `detail`-block per gård med `pads`, `bench` och häckfärgen `color` som staket; hoppas över under `lowMemory`) och `YARD_COLORS_1807` med `detail`-data för Förskolan Framtiden, Freinet, Höjebroskolan och Montessori i `SITE.east.access` i `src/config.js`. Polygonerna för de fyra gårdarna är identiska med originalets, så inga hörn hamnar under byggnader (kontrollerat i översiktsbilden). Framtidens gård fick nu ett `yard`-fält (saknades efter #221).

Originalets ändringslogg, miljö- och prestandadokument samt Nerf/huvudträffsposter ingår inte. Originalets desktopbudget i `tools/eastbackdroptest.html` (84 700 till 87 800) finns inte här; inget motsvarande desktoptak finns i `tools/`, och telefonbudgeten `CAMPUS_LOD.maxTris` är orörd eftersom telefoner inte får något nytt.

Verifiering: `npm test` grön; före/efter-bilder i [docs/verification/227/](verification/227/README.md). Ritanrop oförändrade, +1 830 trianglar per vy på desktop, 0 på telefon (`?lowmem`).


## Orkesterkärna v0.7.1, #229

Direktimport av den officiella releasen `solwation/dirigenten-och-orkestern` v0.7.1,
`94c81f236bf892e979ecf1b20ede9d12885cc3d2`, via granskad squashad subtree från v0.7.0
(`2bd00217aa1704134c6e2a3d5c9614c6b7fdbfbe`). Hela paketträdet är identiskt med den fastställda releasen;
merge-historik och git-subtree-trailers bevaras. Original #1816 är en parallell uppdatering av samma generiska källa,
inte en import av originalets apphistorik.

Sex generiska dokument ändras: bildbevis i slutkommentarer för UI/UX, styling och 2D/3D-rendering förtydligas,
och installationsexemplen använder v0.7.1. `.orchestra/project.md` uppdaterar pin/proveniens och behåller publicens
obligatoriska test/build/Pages-krav, innehålls-/lagrings-/nätverksgränser, repoordning, prioritet, ägarskap och timers.
En generell text om otillgänglig bildfångst upphäver inte en obligatorisk värd-/användargrind.
Ingen appkod, personlig resurs, originalbild, spelmekanik, lagring eller tjänst importeras.

Verifiering: exakt subtree-tree, paketets relativa länkar, riktade länkar/ankare i värdpolicyn, dokumentdiff/motsägelser,
`npm test` och `npm run build`. Detta är instruktionstext utan meningsfullt visuellt appresultat; ingen browser eller bild
krävs. Dirigenten länkar publicerad revision och faktisk Pages-körning i #229 före stängning.

## Vägar och trottoarer fortsätter bort i dimman, #230

Granskad exakt originalkälla: `b7dbf569f3b55b8ee3d8fd71087dc3a40d384c4a` (original #1812).
Enbart `ROAD_ENDS` i `src/config.js`, den rena `src/roadends.js`, samt `roadEndParts` och dess
importer/anrop i `src/edgebackdrop.js` är överförda. `skirtTop`, `COLORS.paving`, `cutAtTerrain`
och befintlig `ground.grid` fanns redan här. De sju valda väg-/parkändarna och kantfondens egna
väg-/cykelstråk får fortsättningar längs sina sista kartlagda tangenter. Fortsättningen är ett
uttryckligt visuellt antagande; källornas hörn, ordning, bredder, trottoarer och kollisionsdata
ändras inte. Parkstråkens kartlagda delar utanför befintlig ritklippning återställs och överlappar
sista hela ritade quad; klippgränserna här är samma x −270/330 och z 260 som i källan.

Lokala `WALK` är oförändrat (x −260…320, z −200…452). Dimändpunkterna räknas från just det
publika projektets `WALK` vid körning; inga senare originalvärden har kopierats. Ett extra prov
vidgar tillfälligt alla lokala gånggränser och kräver nya dimändpunkter, för att skydda kommande
#232. Remsorna följer befintlig lokal terräng/kantband och slås ihop med `edge-land`: inga nya
material, texturer, ljus eller ritanrop. Telefoner behåller samma vägfortsättningar i markbatchen.

Originalets spel-/djur-/huvudträffsdata, ändringslogg, miljödokument, rapporter, bilder, verktygens
privata modulupplösning och git-historik ingår inte. Testet `tools/roadendstest.mjs` är ett granskat
neutralt kontrakt med publik Three-installation och två extra lokala WALK-kontroller.

Verifiering: 26 väg-/skarvkontrakt (336 kvartsmeterspunkter, noll glipor), befintligt
`tools/edgebackdroptest.mjs`, `npm test`, `npm run build`, och egen faktisk skolvy före/efter med
oförändrade original-lagringsmarkörer och inga externa nätanrop. [Resultat och egna bilder](verification/230/README.md).

## Åns fortsättning genom terrängkanten, #231

Selektiv import från originalets `59d737b28a7d46deb95b0c2688f897e73013cd7d` (#1814): den neutrala
`src/riveredge.js`, fortsatt OSM-planlinje och `EDGE_BACKDROP.riverContinuation`, append-only-flödet i
`src/riverbridge.js`, kanalens smala undantag från kantutjämning i `src/surroundings.js` och klippning av de
befintliga far-ground-planen i `src/southbackdrop.js`. `src/edgebackdrop.js` skär ut kanalen och lägger vatten/bankar
i sin befintliga landbatch före väg-/gånglagren. Ingen ny mesh eller nytt material behövs.

Publicens gamla 25 stationer, fallankare, brohöjder, broarnas egna `trimApproach`-anslutning, övriga mark-/southdata och
navigationsgränser behålls. Vatten fortsätter under den nedsänkta banksluttningen; kanten ansluter till publicens
ritade terräng. Planläget följer arkiverad OSM way 137217705, med ett separat neutralt utdrag i
[referensen](references/surrounding-views/river-137217705-2026-10-08.json). Den sista västpunkten är en antagen tangent
bakom dimman. Bredd, bankmått, förlängd relativ fallprofil och konstant vattennivå utanför terrängen är visuella
antaganden, inte nya höjdmätningar.

Originalets ponny-/ekorr-/fisk-/spel-/servicekopplingar, rapport-/resultatbilder, apphistorik och generella config-/världsändringar
importeras inte. Originalets tester används endast efter anpassning till den publika datan och navigationen.
Kontroller och egna bilder dokumenteras under [verifiering #231](verification.md#åns-fortsättning-231).

## Neutral promenadyta i väster, #232

Exakt granskad originalkälla: `e69459ae71274ee8d87d325c8f834a90b562ac8a` (original #1817).
Endast den neutrala ändringen `WALK.x0: -260 → -285` i `src/config.js` är överförd,
med en egen neutral marginalkommentar. Övriga WALK-värden är exakt publicens tidigare
värden: x1 320, z0 −200, z1 452, cell40, wade2, rescue3, maxSlope1.2 och befintliga
träd-/kroppsmarginaler. Originalets maxSlope0.7, glid-/plaskmekanik och övriga Player-
eller hag-/djurändringar har inte importerats. Inga bilder, resurser, tjänster, lagring
eller git-historik från originalet är överförda.

Publicens befintliga ritade terräng slutar vid x −350…340, z −340…460. Hela WALK
ligger kvar innanför den; marginalerna är väst65, öst20, nord140 och syd8 meter.
`tools/walkboundstest.mjs` skyddar dessa gränser och de publika inställningarna.
`tools/westwalk-check.mjs` använder verklig public Navigation, med en enda startpunkt
före en sammanhängande promenad över gamla västgränsen och genom västremsan vid z20–40.
Separata korta hinder-/vattenförsök kontrollerar nya ytterkanten, befintlig byggnad och
vattenbarriären. Ingen privat Player-testkod har kopierats. Rutten ligger långt från
#231:s ändrade åprofil; #230:s WALK-beroende roadEnd-kontrakt kontrolleras tillsammans
vid dirigentens integration, utan en ny bred browserrunda.

Verifiering: riktade gränskontrakt, faktisk före/efter-promenad med terrängtäckning längs
hela gånggränsen, bibehållet nät-/lagringsskydd, `npm test` och `npm run build`.
[Egna granskade nådd-platsbilder och mätvärden](verification/232/README.md).


## Skolgräsets material och årstider, #233

Exakt granskad originalkälla: `0519f127e9ec6574bdf9226c17aa0e2f244b8c2c` (original #1813).
Selektivt överförda delar är endast lawn-markeringen i `src/schoolyard.js`, import av
`grassUV`/`grassMaterial` samt extraktion till `parts.lawn` och dess icke-kastande
skuggflagga i `src/sitebackdrop.js`. Kommentaren om batcherna är anpassad till resultatet.
Publicens statiska gungsitsar är kvar; ingen OutdoorSeats/input/Rest- eller spelkod,
personlig resurs, originalbild, tjänst, lagring eller git-historik har importerats.

De fem aktuella lawn-posterna (tre basytor, två desktopdetaljer) behåller exakt sina
kartpolygoner, höjder, lyft och trianglar. Sand, lek-/sportytor, häckar och åtta statiska
gungsitsar är oförändrade. Befintlig grästextur och shader används med world-metre UV;
djupbias följer befintlig access-yta, gräset tar emot men kastar inte skuggor. En enda
ny sammanhållen `east-lawn`-batch, inget nytt ljus eller textur. Färg och delad map följer
exakt terrängens standardgräs i sommar, höst, snö och tillbaka till sommar.

Verifiering: `tools/schoolgrass-check.mjs` prövar faktiskt emitterade positioner/normaler
(51 798 vertexar totalt, samma hash före/efter; lawn5 385), icke-lawn-geometri, polygoner,
statiska sitsar, material/UV/skuggflagga och säsongsåtergång. Egna skolöversikter från
samma kamera i juni och november visar färgändringen; oförändrade trianglar och ett
extra ritanrop. `npm test`/`npm run build` samt faktisk nät-/lagringsisolering är gröna.
[Egna bilder, exakta kommandon och råresultat](verification/233/README.md).

## Passivt utegym i trä vid Karpvägen, #234

Selektiv neutral extraktion från originalets `52be76d1e4d50521edb042c99805cbbdbcf21140` (#1811),
vars produktkod motsvarar verifierade `ca95c15f0f81110768dba9cfa2e13d5098479860`.
`src/outdoorgym.js` är en separat passiv builder: räcke med stöd, träbänk med fast stock, låg stegbräda och flisyta.
`OUTDOOR_GYM` i `src/config.js` innehåller enbart statiska geometrimått, materialfärger och placering.
Publicens egna terränghöjder används genom `renderedTerrainY` i `src/surroundings.js`; markdata och navigationens
befintliga regler ändras inte. `src/farwalk.js` registrerar samma stöd-/brädfotavtryck som buildern ritar.
Räckets två stöd inklusive snedsträvor blockerar, medan passagen under själva stången är fri.

Allt trä inklusive stocken slås i en fast batch; metall och flis har varsin batch: totalt 3 material/ritanrop och
840 trianglar. Träet använder publicens plana färg-/materialstil, så originalets woodgrain-modul och textur behövs inte.
Övriga granskade beroenden är befintliga Three.js/mergeGeometries och publicens config/mark-/kollisionssystem.
Placering (-143,33), vridning, mått, färger och frigång är bildtolkade antaganden, inte verifierad Peab-utrustning.

Originalets exercise-/Rest-/kamera-/input-/animationsstate, pickables/targets, repetitioner, poäng,
lagring/tjänster, originalbilder och privat historik importeras inte. Ingen ny UI- eller interaktionsväg skapas.
Egna bilder och scoped kontroller finns under [verifiering #234](verification.md#passivt-utegym-234).

## Godkänt undantag för miljödjur, #235–238

Användarbeslut 2026-11-03 i #235–238: generiska ankor, utekatter, ekorrar och åfiskar får
finnas enbart som omgivning, jämte de befintliga ponnyerna. Det är ett snävt undantag
från förbudet mot karaktärer, inte ett tillstånd till andra karaktärer eller till matning,
klappning, fångst, klick-/E-mål, poäng, ljud, personliga namn eller spelberoenden.
Gränsen för personliga resurser, originalets lagring och tjänster är oförändrad.
AGENTS.md och README beskriver samma avgränsning. Varje djurport verifieras separat;
denna dokumentation gör inte #236–238 implementerade.

## Passiv ankflock vid Höje å, #235

Exakt granskad originalkälla: `578ecc09b02c7355e299fc58d0e0127b622ee85a` (original #1815).
Selektivt överfört: modellbyggaren från `src/ducks.js`, lokala sim-/gångsteg och
slumpgenerator från `src/duckbrain.js`, samt enbart modell-, rörelse-, avstånds- och
habitatvärden ur `DUCKS` i `src/config.js`. Mått och placering är visuella antaganden.
Inget från senare belönings-/brödändringar importeras. Ingen originalbild eller
personlig resurs/historik importeras.

Publicens `riverAt` och `waterYAt` väljer den lokala åns tangent och vattennivå; markhöjden
kommer från publicens `renderedTerrainY`, så strandfötterna följer den ritade ytan.
Livsmiljön ligger i den västliga åparken, skild från broar och hage. Fyra `Mesh` delar
samma geometri och material; inga skuggor eller ljus tillkommer. Fjärran/underjordiska
ankor ritas inte och avlägsna ankor simuleras inte.

Bortvalt: allt bröd/Life/Items, matlockning och matning, cooldown/ätande, mål och pickboxar,
E/klick/text/notiser, holdable/audio/quack, poäng/statistik/medaljer, synk, tjänster och
lagring. Publicens huvudloop lägger enbart till flockens skapande och uppdatering;
fokus- och interaktionslistorna är oförändrade.

Verifiering: deterministiska 600-sekundersförlopp för fyra ankor och granskad beroendegräns,
`npm test`, `npm run build` samt riktig publik åvy med rörelse, yt-/habitatkontroll,
exakt ritdelta och oförändrade originalmarkörer i lagringen/inga externa nätanrop.
[Egna bilder, källhashar, mätvärden och begränsningar](verification/235/README.md).


## Generiska passiva utekatter, #236

Granskad originalkälla `578ecc09b02c7355e299fc58d0e0127b622ee85a` (original #1767/#1772).
Användarens uttryckliga beslut i publik #236 tillåter dessa generiska omgivningskatter som ett avgränsat undantag från karaktärsregeln. Inga andra originalkaraktärer följer med.

`src/outdoorcatroute.js` och dess fyra rena kontrakttester är direkt selektivt överförda. De fyra kartlagda slingorna, restiderna, faserna, hastigheten .42 m/s samt 32 m/18 m ritgränser och 7 m närgräns finns i eget `OUTDOOR_CATS`-block i `src/config.js`. Samtliga individuella namn, rasetiketter, temperament och specialpälsar har tagits bort; alla fyra är generiska grå katter i originalets neutrala grundproportioner. Placering, storlek, former och tider är visuella antaganden, inga verifierade djur på plats.

`src/outdoorcatbrain.js` är en neutral extraktion av bara konstruktorns routePlan och scheduled()-lager; den läser lokal `Date.now()` genom rendererns utbytbara klocka. Brainens besökarreaktioner, behov, bytesdjur, fjärilar, klättring och övriga utflykter väljs bort. Schemat räcker för gång, vila/tvätt/sömn och exakt omladdningsdeterminism; ekorrporten #237 är ingen förutsättning.

`src/catpuppet.js` extraherar endast procedurgeometrin buildCat och createCatPuppet-idén samt sit/walk-pose/benrörelse från `src/cat.js`. Grundproportionerna och tvätt-/sömnposen från `src/outdoorcats.js` behålls. Segmenteringen minskas till 8×6 för sfärer, 6 för benens svarvning och 12×5 för svansen. Originalets många separata kroppsdelar blir en enda vertexfärgad mesh per katt: närposen skriver om befintliga positions-/normalbuffer, medan fjärrvyn använder cachade sitt-/gångposer. Ingen extra textur, skugga eller belysning krävs. Kostnaden är 2 040 trianglar och ett ritanrop per synlig katt även på telefon; all geometri är lokalt genererad och inga originalbilder följer med.

`src/main.js` äger fristående `ambientCats`, använder publikens egna markhöjder och `lowMemory`, döljer dem vid inomhus-/trapphus-/garagevy och registrerar inga interaktions- eller kollisionsmål. Vintersäsongen följer publikens befintliga säsongshook. `?nocats` är en lokal avstängningsflagga. Originalets CatSpawner, near-promotion, kattnamn/etiketter, familjekatt, kattkort, klappa/bära/mata, fiskobjekt, ljud, tasspår, poäng, lagring, tidssynk, tjänster, privata tillgångar och git-historik importeras inte. Tillämplig källattribution finns kvar i de extraherade modulerna.

Verifiering: `npm test`, `npm run build`, fyra rena rutttester, `tools/outdoorcats-check.mjs` (766 faktiska mark-/väg-/vattenpunkter, emitterad geometri, animation/determinism, LOD, årstids-/innegräns och publik källisolering) samt faktisk gårds-/parkvy på dator/telefon och fixed-time omladdning. Egna bilder, råa mätvärden och källhashar finns i [verifiering #236](verification/236/README.md).


## Åtta anonyma slingkatter, #260

Granskad originalkälla `f4038daae71cb0ac1c9ca1faeabc6d657f3ac223` (original #1882). Undantaget i #235–238 gäller fortfarande; inga namn, raser, temperament, pärmsidor eller bestiariedata följer med.

`src/outdoorcatroute.js` får originalets #1840-varv: `routePlan(..., vary)` med omvänd riktning, `lapPlan` och konstanta tidsluckor; utan `vary` är beteendet oförändrat. Åtta slingor (`route`, `rest`, `phase`, `vary`) ligger i ett eget `OUTDOOR_CATS.loops`, så de fyra utforskande katterna (#245) och deras id/hem är orörda. `OutdoorCatBrain` använder slingan när specen har `route` (ingen klättring/sittplats); vila, tvätt, sömn, nosmöte och återgång fungerar som förut. Varje katt har en enda generisk pälsfärg ungefär efter originalets päls (*guess*). Rit-/telefon-/närgränser (32/18/7 m) och 2 040 trianglar per katt är oförändrade.

Kontroll mot den publika scenen (`tools/outdoorcats260-check.mjs`, produktionens `createCatClear` per ben samt mark/vatten/steg; `tools/outdoorcats-check.mjs` för slutna, deterministiska tvåriktningsvarv, byggnader, vägar och hagen): sex slingor (klocktornsparken, skolgården, hästhagen, ån västerut/österut, södra åstranden) är oförändrade. Gräsmattan mellan Hus A/B fick tre böjar med vilotid 0 runt publikens stammar vid (−18,5; 35,5), (−14,8; 38,9) och (−21; 44,4). Slingan bland träden vid Sankt Lars väg korsade publikens södra körbanor (väg 189432572 och de äldre parkeringsövergångarna) och ersattes av en mindre slinga på gräset mellan dem (*guess*). Ingen slinga utgick. Originalets pärm-/bestiarieändringar, täckningstest mot fångad originalscen, verifieringsfiler och ändringslogg importeras inte.

## Passiva fiskar och vattenringar i Höje å, #238

Selektiv granskad originalkälla `578ecc09b02c7355e299fc58d0e0127b622ee85a` (original #1752).
Användarens beslut i publik #238 tillåter generiska omgivningsfiskar som ett smalt undantag från karaktärsregeln. Bara `src/riverfish.js`, `src/riverfishswim.js` och ett eget `RIVER_FISH`-block har extraherats och anpassats. Inga originalbilder eller git-historik har importerats; källattribution finns i modulerna.

Populationen använder fast lokalt seed 1754, 18 fiskar med id 0–17 och oföränderlig födelse 0. Rena fisk-/ringfunktioner får `Date.now()/1000 - epoch` från lokal klocka, utan rum, tidssynk eller sparad state. Sex generiska fiskarter, mått, vikter, sim-/uppstigningstider, färger och silhuettmått är originalets visuella antaganden, inte verifierad artförekomst i ån.

Simgeometrin läser publikens fulla `riverPath`, inklusive #231:s fortsättning, och `riverAt` för kanalbredd. Originalets duplicerade fallformel ersätts av de lokala `waterYAt` och `riverGround` vid varje verkligt fisk-/ringläge. Botten, vatten, ändmarginaler och bropelare följer därför publikens befintliga data; inga mark-, bro- eller navigationsmått ändras. Hjälparna `waterAt`/`bedAt` använder också samma publika API.

Originalets två instansbatcher behålls: fiskarnas tillplattade silhuetter ovanför ogenomskinligt vatten återfår höjd när de stiger, och tunna ringar expanderar över ytan. Båda saknar raycast/targets, textur, skugga och extra ljus. `forceSinglePass=true` på den genomskinliga tvåsidiga fisksilhuetten undviker Three.js dubbla bak-/framsidespass: fortfarande tvåsidig shader, men ett pass. Tillsammans blir fisk och ringar högst två ritanrop. Vid #238 hade fiskgeometrin 103 trianglar per instans; den neutrala formen i #267 har 433, medan varje ring fortsatt har 64. Ringskenet använder den publika scenens vanliga dagsljus, utan import av originalets DayCycle.

`main.js` har bara ett eget `ambientFish`-objekt och update-hook, döljer batcherna inomhus/i garage/trapphus och utanför 45 meter. `?noriverfish` är en lokal avstängning. Ingen hajkod, hajflagga, originalnyckel, RiverFishSync, rum/net-koppling, Worker/tjänst, fångst/onCaught/catchFish/catchCm, fiskespel/quest eller lagring följer med. Den publika applikationen läser inte originalets data; dess oberoende nät-/lagringsgränser behålls.

Verifiering: `npm test`, `npm run build`, `tools/riverfish-check.mjs` (6 282 fisklägen, 827 ringar, kanal/vatten/botten/pelare, exakt state/matrisdeterminism, rit-/innegräns och publik källisolering) och faktisk åvy med fiskar/ringar samt omladdning vid samma tid. Egna granskade bilder, calls/tri, källhashar och begränsningar finns i [verifiering #238](verification/238/README.md).

## Passiva ekorrar i lokala träd, #237

Exakt granskad originalkälla: `578ecc09b02c7355e299fc58d0e0127b622ee85a` (original #1672/#1686).
Användarens uttryckliga miljödjursundantag i #235–238 gäller här; den allmänna policytexten
levereras separat i #235 och ändras inte igen av denna port.

Selektivt överförda delar: den pälsiga modellen med när-/fjärrgeometri, svans-/huvudmorpher
från `src/squirrels.js`, `perchPoint`, `footPoint`, `climbPoint` och `clearPath` samt hoppets
båge från `src/squirrelbrain.js`, utvalda färger/mått och rörelsevärden ur `SQUIRRELS`.
En kompakt publik tillståndsmaskin behåller kronhopp, spiral på stammen, marklöpning,
osynligt letande och flykt till ett nåbart träd. Fyra anonyma djur ersätter originalets
namngivna population; en startpunkt är publicens faktiska hagträd. Antalet, placeringen
och beteendedetaljerna är visuella produktantaganden.

Publicens redan byggda `treeFeet` matchas mot dess befintliga `aoTrees`; arrayen exporteras
nu utan ändrat innehåll. De redan byggda södra skogsträdens `y`, `h` och `r` finns i
`southbackdrop.js` (`group.userData.trees/bigTrees`): stammarna ritas med dessa markhöjder
och kronorna med centrum `y+h*.7` och radie `r`. Samma data förs nu vidare i `southTreeFeet`
som `y/cy/r`. Inga nya träd, kronor, frön, geometrier, material, årstidsregler eller AO/skuggor
ändras. Den avgränsade [metadata-diffen](verification/237/tree-metadata.diff) visar hela
ändringen i surroundings.js. Ekorrarnas mark följer `renderedTerrainY`, med torra, vägfria
fötter och samplade markvägar; den södra lunden hålls i en separat trädgrupp.

Bortvalt: NutField/nötmodeller/glitter/holdables, E/matning/lockning, spelarrop, hearts,
ljud, poäng/statistik, synk/ledare, tjänster, lagring och originalbilder. Den fulla privata
AI:ns cache-/dag-/fjärrroaming ersätts av den mindre lokala miljöcykeln. Bortom 70 m stannar
AI:n helt; bortom 100 m ritas inget. Befintliga seasons.js döljer och fryser djuren under
snömånaderna. Ett djur är en mesh, utan ljus, textur eller skuggkastning.

Verifiering: två riktade Node-test, npm test, npm run build och en faktisk publik browserturn
vid ån och hagen med naturligt nådda rörelsetillstånd, vinter-/avståndsgrind, exakt ritdelta
och oförändrade originallagringsmarkörer/inga externa anrop.
[Egna granskade bilder, råresultat, källhashar och begränsningar](verification/237/README.md).

## Passiv luftballong på himlen, #239

Selektiv originalkälla `578ecc09b02c7355e299fc58d0e0127b622ee85a` (original #1646, med regnbågsfält från #1770).
`src/balloon.js` behåller bara balloonGeometry/stripeAt och en neutral renderklass; `src/balloongeo.js` exporterar enbart balloonScale/balloonPos. `BALLOON` innehåller bara synlig geometri, färger, schema och cirkelrörelse. Källattribution finns i modulerna. Ingen originalbild, resurs eller git-historik har importerats.

Lokal `Date.now()/1000` styr samma rena schema: 2 400 s period, 2 160 s fönster, 25 s in-/uttoning. Radie 100 m runt (-30,30), hastighet 3,5 m/s och regnbågsgeometrins mått/färger behålls som visuella antaganden. Publikens molnfria scen motiverar två uttryckliga configgissningar: korgens visuella bottenhöjd 250→90 m (fortfarande ovanför hustaken, tydligare från marken) och far 900→400 m. Med två radier ger det högst cirka 600 m horisontellt till ballongen, inom befintlig dimma 200–650 m och kamerans fjärrplan 700 m. Ingen dimma, kamera eller byggnadsgeometri ändras.

En enda sammanslagen vertexfärgad Lambert-mesh omfattar hölje, tom korg och rep: 996 trianglar, ett ritanrop, inga texturer, skuggor, extra ljus eller klickmål. Korgen är enbart ritad form. `main.js` äger eget `ambientBalloon` och döljer den i underjordsvyn. Utanför tidsfönstret gör update bara klock-/skaltest och tidig retur, utan kamera-, position-, skal- eller matrisarbete. Lokal matrixAutoUpdate är avstängd; när den syns komponeras matrisen uttryckligen efter klockpositionen. Geometrin byggs en gång vid uppstart.

Inget basketFloor/basketCollide/basketCarries, player/world-koppling, ombord-/carry-/last-state, öl/skål/poäng, restock/appearance, ljud, synk/tjänst eller lagring följer med. Ingen balloon-debugparameter används; browserkontrollen låser Date.now till ett verkligt tidsfönster, och en gammal `&balloon` ändrar inte schemat. Det finns ingen `world.balloon` och inga nya fysiska ytor eller navigationsegenskaper.

Verifiering: `npm test`, `npm run build`, `tools/balloon-check.mjs` för schema/övergångar/negativ tid, deterministisk cirkel och matris, faktisk rörelse, instrumenterad off-window-retur, neutral geometri och publik gräns. En faktisk gårds-/himmelsvy visar ballongen i normal belysning med uppmätt drawdelta; samma klockslag efter omladdning ger exakt samma position. Egna granskade bilder, råvärden och källhashar finns i [verifiering #239](verification/239/README.md).

## Nordic Wellness fasad, entré, hall och skylt, #240

Granskade originalkällor: front `042cf8f4c52447a70be4e4b5f8fb200aaf83c807` (#1822) och färdig
integrerad hall/glas/entré/parkering/skylt `46f7be89a6c8a4b601d9d2158a9097abc606bfaa` (#1823–25).
Den färdiga nordicgym-modulens byggkod, gymmets enda model-post i config och den isolerade
nordicgymsign-modulen överförs selektivt. Källkontrollen låser den färdiga byggkoden och
model-posten till originalet; samtliga andra SITE-poster är oförändrade. Referensfoton,
originalets resultatbilder, personliga resurser, spel/tjänster och historik importeras inte.

Den befintliga publika östgruppen har samma elva huvudbatcher som originalet: facade/roof/glass,
access, tre modern-grupper, schoolGlass/schoolBrick/schoolRoof och lawn. Gruppering, material,
andra byggnader, markgeometri och skuggflaggor är kvar. sitebackdrop skickar nu sin befintliga
`ground` vidare till gymmet; surroundings skickade redan `renderedTerrainY` till buildEastBackdrop.
Ingen ny markmodell behövs. Detta bevarar källans hörninterpolerade parkeringsdäck och linjerna
som delas vid dess triangelveck. [Hela integrationsdiffen](verification/240/integration.diff).

Kort tegelfront och 12×6 m cirkulationshörn delar samma kontrakt med den gröna hallen. Den grunda,
ogenomskinliga blå glasmodellen innehåller fyra synliga trappflyglar, räcken, två globlampor och en
dekorativ entrédörr med tröskel/skärmtak/cykelställ. Det är fast omgivning, ingen spelinteraktion.
Fönster, varma färger och fasadsken är bakade vertexfärger; inga lampor tillkommer. Den verkliga
fasadskylten återges med lokalt ritad canvastext NORDICWELLNESS/SPORTCENTER, ingen logotypfil eller
privat resurs. En FrontSide-quad tillför exakt ett närdistansritanrop/två trianglar, med befintlig
lowmemory canvas-frigöring och native LOD vid 180 m. Den medför inget påstående om samarbete.

Återanvänt designunderlag: originalets granskade #1822–25 samt dess riktade geometriprov, inte dess
bilder. Publika kontroller: source-/omgivningsparitet; elva komponentkontroller inklusive 26 fönster,
fyra trappflyglar, glob-/dörrrays och sju parkeringslinjer på krökt mark; npm test/build; riktiga egna
front-/sido-/bakvyer med signkostnad/LOD och publik nät-/lagringsisolering.

**Historisk budgetavvikelse (senare granskad i #242).** Publicens fulla lågminnesöstgrupp var 44 068 trianglar redan på bas
`9e767cda8ac2957344a9f147c5b8ec3d2d400fb3`, före denna port. Efter porten var den 45 885 (+1 817),
mot oförändrade 41 700. #136 fastställer att access och nästlade klockinstanser ingår; #205:s gamla
byggnadsantal är inte förklaringen. Förhandsavvikelsen är separat [#242](https://github.com/solwation/kvarteret-lunden/issues/242).
Originalets 87 800-desktoptak används inte som publik mobilacceptans. Även borttagning av hela gymmets
bidrag kan inte lösa förhandsöverskridandet; ingen annan omgivning klipps och taket höjs inte här.
Arkitekturen levererades som Refs-slice. #242 har nu spårat orsakerna och granskat engångstaket 46 222 med 337 marginal; budgetacceptansen är uppfylld utan ändrad arkitektur eller bilder. Stängning/publicering följs av dirigenten.
[Egna bilder, exakta källhashar, räkningar och begränsningar](verification/240/README.md).


## Snabbare utomhuslöpning med Shift, #241

Exakt granskad originalkälla `04dcf10f34f5a2b133c419ad0c0ef4bb06c5f712` (original #1832).
Endast `PLAYER.runOutdoor=4.8` och `Player.runSpeed`-regionvalet har anpassats till publikens egna `PLAYER`/`BODY` och `Navigation`. 4,8 m/s är den uttryckliga gissningen från originalets användarbegäran, 50 procent över tidigare utomhuslöpning. Gång 1,6 m/s, inomhuslöpning 3,2 m/s, krypfaktor, analog mängd, Shift-villkor och tids-/distanssubdivision är oförändrade.

Publikens `Navigation.outdoors` ensamt räcker inte: garage och trapphus kan ha true där. Ny `runSpeed` kräver därför outdoors och samtidigt varken below eller inCore. `unit` ligger redan i lokal outdoors-klassning. `world.core` är en sammansatt Core med tre attached CoreHouse (A/B/C); publikens Navigation.cores samlar även separat coreHouses och deduplicerar. Faktisk browserkontroll läser respektive CoreHouse.contains och Core.contains för A/B/C och representativt L-läge, utan att införa originalets Player-klassning eller skriva om världens representation.

Publikens fulla styrspaksutslag är gång, inte automatisk sprint. Det lokala villkoret bevaras: Shift krävs för sprint, också om analog styrning kombineras med tangentbord. Ingen sprintfunktion, knapp eller ny touchmekanik läggs till. Originalets Player-klass, full-stick-tröskel som kontrollvillkor, kaffeturbo, statistik, avatarer, speldata, bilder, tjänster och lagring har inte importerats. Inga layout-/renderändringar eller beroendeuppgraderingar ingår.

Verifiering: `npm test`, `npm run build`, `tools/sprint-check.mjs` med faktisk Navigation på kontrollerad plan yta/region och vägg-/dörrsegment, samt `tools/sprint-view-check.mjs` på verklig publik värld. Föreversionen serverar enbart Navigation från publik bas `db9695948d95ec8d21789056e474276b4d325a96`, resten är samma scen. Native W+Shift under tre simulerade sekunder ger 9,6→14,4 m på samma rutt; faktiska L/A/B/C, egen och besökt lägenhet samt garage behåller 3,2 m/s. [Egna granskade före/efterbilder, rådata, koordinater och begränsningar](verification/241/README.md).

## Ny engångsrevision av publik östcampusbudget, #242

Denna publika budget-/test-/dokumentändring har ingen motsvarande överföring till originalet;
originalets andra desktoptak används inte här. #136:s kontrakt gäller fortfarande hela östgruppens
lågminnestillgångar inklusive access/lawn, skylt och nästlade klockinstanser, inte fysisk FPS.

Historiken efter #205 är spårad till fulla commit-SHA:n och materialledgers. Efter #203 mättes
41 363 trianglar mot godkända 41 700, med 337 kvarvarande marginal. Efterföljande godkända
arkitektur-/precisionsändringar tillför netto 4 522; aktuell faktisk World är 45 885. Dirigenten
granskade förslaget före ändring och godkände engångsrevisionen **46 222**, som bevarar just dessa
337 trianglar. Det är inte en automatisk höjning till aktuell summa eller återställning av en större
äldre marginal. Framtida tillväxt kräver ny granskning. `curve:3` och `roofGrid:2`, alla andra
konfigurationsvärden och all produktgeometri/material/precision är oförändrade.

Den befintliga budget-fixturens byggnadsledger kompletteras för Nordic-template, den separerade
lawn-batchen och skyltens två trianglar; summan måste vara exakt samma orörda kanoniska counter.
Före/efter i faktisk Android/lowMemory World, båda formaten: identiska geometri-, byggnads- och
resursledgers samt identiska fyra när-/fjärr-PNG-hashar. npm test/build passerar. Cap-only är ett
ickevisuellt undantag: inga nya produktbilder behövs. #240:s tidigare underkända siffror bevaras som
historia, men den granskade budgetacceptansen är nu uppfylld och arkitekturbilderna är oförändrade.
[Fullt käll-/mätunderlag](references/campus-budget/2026-11-03.json), [verifiering](verification/242/README.md).

## Utegymmets passiva utseende, #243

Selektivt granskat från originalets `e21ca752b49a129f3909019707898f2d7479ddf4` (#1835):
`src/outdoorgymdecor.js`, enbart konstruktorns synliga geometri från `src/outdoorgym.js` och statiska
`OUTDOOR_GYM`-mått/färger/placering. Enda senare tillägget är `geometry.press.logY = 0.95`
från `357389701091efaec91a673bd0cc15f11904d7bb` (#1842); inga andra senare originaländringar används.
Alla mått, material, placeringar och höjder är modellantaganden, inte verifierad standardutrustning.

Publicens befintliga `buildOutdoorGym(renderedTerrainY)`-hook i surroundings och gymSegments-hook i
farwalk behålls. Stationerna byggs med publik terräng, fyrkantiga träprofiler/stålplåtar och bredare stegplattform.
Tillkommande passiv miljö är grus med låg stålkant/anslutningsremsa, två snedbänkar, parallellställning,
sittbänkar, papperskorg, två lyktarmaturer och svart portal/nät/stubbar/balansbalkar. Inga nya ljus skapas.
Fasta fotavtryck tillförs befintlig bucketkollision och kontrolleras mot byggarens egna fotavtryck;
övrig navigation, terräng, säsong och LOD ändras inte. Den låga stålkanten är inte en gångbarriär.

Den statiska modellen slås samman per material: fyra batcher/4 404 trianglar, jämfört med publikens
tidigare tre/840. Originalets åtta synliga batcher blir fyra här genom att sammanfoga stationsträ med
övrigt trä och den fasta stocken med vadderingen. Publicens tidigare plana trästil behålls; originalets
woodgrain-modul importeras inte. Enda nya texturen är en lokal deterministisk 64×64 RGBA-grustextur
(16 KiB före GPU-mipmap), ingen bildhämtning. Källans relevanta attribution/licens bevaras via befintliga
projektkrediter och denna exakta källhänvisning. Inga referensfoton eller fotografnamn kopieras.

Avvisat: GymEffort/Rest, övningar, tillstånd/update-loop, input/HUD, stockanimation, targets/pickables,
IK/gx/avatarsynk, poäng/pump/räknare, nyare samlings-/bestiarie-registrering, personliga resurser,
Workers/WebSockets/originalets lagring och tjänster. Ingen ny main-hook eller UI skapas.

`npm test`, `npm run build`, riktad geometri-/budget-/fotavtryckskontroll och en faktisk publik gymvy
med nät-/lagringsisolering: [egna bevis och mätmetod](verification/243/README.md).
Den historiska #234-beskrivningen ovan avser dess dåvarande modell; #243 ersätter utseendet.

## Generiska ankpar, större åstråk och intern parpuss, #244

Konsoliderad selektiv originalkälla `131b5d9d9c11a5853320d7b36b4bf61409367f39`
(original #1839/#1846): `duckmodel.js`, `duckhabitat.js`, enbart ren DuckBrain/DuckFlock
från `duckbrain.js`, DuckKiss och relevanta statiska DUCKS-parametrar. Den äldre
#235-överföringens fyra kroppar behålls, nu med två delade könsgeometrier och ett material.
Kropparnas topologi är fortfarande 640 trianglar per fågel, totalt 4 calls / 2 560 tri.
Könsskillnad, spräcklighet, ögonstreck och vingfält är vertexfärger, inga nya kroppstexturer.

Publicens egna `riverPath`, `riverAt`, `waterYAt`, vägrutor och den befintliga
`renderedTerrainY`-callbacken används. Fyra neutrala individer bildar två stabila blandade
par med honlig ledare, följe, tillfällig grupp och återgång till par. Det bekanta åavsnittet
behåller ett par; det andra får större årevir. Mål följer den kartlagda mittlinjen med
korta delmål genom böjar, inom habitatgräns/stränder och utanför väg-/brodäck.
Placering, antal, arter/form, parbeteende, revir, hastigheter och tider är modellantaganden;
visningen gör inget zoologiskt realismpåstående. När-/ritgränser 65/100 m och befintlig
main-hook behålls; båda parterna fryser när en partner är utanför aktiv närgräns.

DuckKiss behåller samma yttyp, fria vändavstånd och modellmätta näbbfronter med strikt
höjdskillnad före start. Visibilitet, avstånd, timeout och cooldown avbryter/avgränsar
händelsen, sedan återupptas samma mål/identiteter. En separat lokal seedad chansgenerator
ersätter originalets Math.random för själva parvalet, så synliga chansslag inte förbrukar
rörelsens slumpström. Inga förflyttningar eller måltvingningar läggs till för pussar.

`ambienthearts.js` är endast den rena procedurcanvas-/Points-renderaren extraherad från
samma källas `pingping.js`; **den modulen och dess ägarkaraktär importeras aldrig**.
Den utvalda ursprungliga funktionsregionens SHA256 är
`920313a6bad9c76559157ad04841f3d51fd2dba154d72d096ef3580b4058d670`.
Delat API: `new Hearts(scene,n=5,scale=2.5)`, `.burst(pos)`, `.update(dt)`, `.points`,
`.k`, `.dispose()`. En lazily skapad, återanvänd pool med fem punkter/ett kort call och
en 64×64 lokal procedurtextur, inga ljus eller skuggor/klickmål. Kattporten #245 får
återanvända samma rena modul. Storlek/tid är visuella antaganden.

Bortval: ALL bröd/mat/Items/Life/lure/eating, klickmål, ljud, poäng/statistik/medaljer,
personliga namn/bilder, samlingsregistrering, synk, tjänster och originalets lagring.
Inga gamla hela main/config-filer eller nyare personliga bestiarieberoenden kopieras.
Endast DUCKS-blocket ersätts i publikens egen konfiguration; #243:s gym och annan miljö
behålls. Källhänvisning och befintlig relevant attribution/licens kvarstår.

3/3 riskbaserade komponentgrupper, npm test/build och en enda faktisk publik appturn med
naturlig puss, modellkontakt, återgång, budget och nät-/lagringsisolering: [egna bevis](verification/244/README.md).
Den historiska #235-beskrivningen gäller den tidigare modellen; #244 ersätter dess ankmoduler.

## Exakt tillfällig terrängcache under uppstart, #246

Selektiv originalkälla `59c6957a25442ef93d06e564b2082aee4a6a5159` (#1838):
endast slutlig numerisk `src/startupcache.js` och relevanta wrapper-/finishprinciper,
anpassade till publik bas `725dc63a3b5e48b3fa0e2216665be090454e8ea8`.
Ingen hel original-main/config/surroundings kopieras. Inga personliga data, spelmoduler,
lagringsnycklar, tjänster, SW, bundlerändringar eller beständig cache tillkommer.

Tre byggfas-tabeller återanvänder riverAt-records, råterräng och emitterad mark.
Högst 32 768 slots per tabell; hash väljer endast slot och originalets Float64-x/z
verifieras med Object.is, inklusive signed zero. Inga sampelkoordinater avrundas.
Objektvärden har en explicit klonfunktion och skalära null/undefined/icke-tal
bevaras utan Float64-koercion. Tabellerna clearas/släpps med oförändrad fallback.

Publicanpassning: dynamisk parkingPatch.top kontrolleras före råcachen, och
walkingSupportHeight/walkingGroundY fortsätter vara separata levande stödfrågor.
Båda terrängcachetyperna rensas vid alla tre faktiska övergångar i surroundings:
parkingPatch-reset, byte från analytisk till emitterad triangelinterpolering och
byte till parkeringspatchad interpolation. Detaljgrid, parkeringens kontakt,
trapp-/bro-/deckregler och faktiska samplers returnerar samma värden.
`finishStartupCaches` släpper tabellreferenser och stänger senare default-cacher
före vanlig input/render; även init-fel släpper dem. Bara lokala summerade
hit/miss/peak/releasefält finns i befintliga lundenViewer-diagnostiken.

2/2 riktade komponentgrupper jämför exakta fallbacks/kollisioner/objekt/release
och verkliga samplerbyten samt terrainGeo-position/index-bytehash och walkingSupport
av/på. npm test/build är gröna. Frysta parade lokala byggda appbesök gav första
aktiva presenterade bild 19,3%/18,9% snabbare i datorns kall/andra dokument och
20,0%/19,0% snabbare i emulerad telefon. Båda kallstarter förbättrades i denna
begränsade mätning; 30% nåddes inte. Ingen fysisk enhets- eller produktionsgaranti.
[Metod, rådata, egna granskade före/efterbilder och begränsningar](verification/246/README.md).
## #245 — anonymous exploratory cats, reversible climb and internal nose contact

Pinned original source: **`131b5d9d9c11a5853320d7b36b4bf61409367f39`**, before personal bestiary registration. This supersedes #236's fixed-loop movement while retaining its four generic gray 2,040-triangle models, vertex-colored single-mesh rendering, 32 m desktop / 18 m phone / 7 m near gates, winter and indoor hiding. The pure `CatExploration` graph planner and `CatNuzzle` local override are selective extractions; `cataffordances.js` adapts only neutral coordinates/affordances, `cathabitat.js` adapts source footprint clearance and the **current public raised** Nordic parking sampler. `catcontact.js` fits nose and paw contact to the public reduced-detail model. No original named profiles are used: numeric IDs derive neutral variation. Explicit local heart behavior is approved by #245; `ambienthearts.js` is shared with #244, not a second implementation.

Eighteen reachable goals allow bounded novelty/radius growth, varied rests and return trips rather than a larger fixed polygon cycle. At most 56 decisions / 1,008 candidate evaluations build one cached day plan, with a 12-plan cap; the frame lookup is a binary segment search. Five small offline trunk detours adapt the source graph to public trees. There is no runtime route search, global pathfinder or player-navigation change. All supplied dimensions/timing/animal behavior are model guesses, not observations of real cats. One reversible affordance follows the existing Hus A entrance pillar and canopy; other roofs/balconies and architecture remain unchanged.

Actual public geometry validation sampled 6,361 ground points against emitted triangles, the public footprint/hole and 12 cm body-clearance contract, actual fixed barriers plus height-aware bridge barriers, water and all trunk radii. Maximum surface disagreement was 1 cm (existing surface layering); maximum sampled ground step 13.63 cm. A controlled-clock actual emitted-model day traveled 5,663.64 m, visited all 18 goals including Nordic rear and the canopy, and returned home; maximum one-second root displacement was 0.631 m. Across 28 deterministic plans, minimum sampled extents were 223–530 m and maximum home rest 19.52%. This is accelerated fixture evidence, not a claim of hours of real-time observation. The actual nose-contact centers are 12 mm apart for two 6 mm radii: surfaces meet, bodies stay separate. After the internal interaction both cats walk back to their paused anchors and resume their plans.

Rejected: original names/breeds/profiles, visitor needs, feeding/petting/carrying, promotion, catch/food objects, audio, score, cards/bestiary, personal content, original images, storage, sync, network services and Workers. Existing original-key sentinels remained unchanged and the app made no external requests. No continuous extra renderer or lights are added; the on/off cost of two already existing visible cat meshes plus the shared five-point heart pool measured +3 calls, +4,080 triangles, +5 points. At an equal visible cat count, only the heart effect adds one draw and five points; body triangle/draw cost is unchanged. Current public Nordic's raised parking underside is visible in the evidence and remains the separately tracked #249 geometry issue; original #1850's later lower surface is deliberately not mixed into this sampler.

`npm test`, `npm run build`, the bounded plan/model check and one actual app turn passed. [Own reviewed images, raw results, source phases/hashes and limits](verification/245/README.md). No original screenshot or photographic asset was transferred.

## Återställda vanliga hållplatstavlor, #247

Selektiv originalkälla `3d455f4cda94d4ec58b66704f87823000d7a859d` (original #1843):
endast SITE.street-fälten och motsvarande street.js-grenar. Det avslutade lokala
vägarbetets signalvagn och två varningsstativ tas bort. De två befintliga stolpplatserna
får delad procedurtextur med namnet **Lund S:t Lars Karpvägen**; röda Flyttad-tavlan
ersätts. Tavlorna är 0,42×0,62 m med centrum 2,3 m över marken. Fram-/bakplanet ligger
40 mm från stolpcentrum, alltså 10 mm utanför befintlig 30 mm radie. Detta är ett
visuellt modellantagande, inte verifierade verkliga mått. Övriga skyltars 12 mm behålls.

Vägar, övergångsställen, curbs, ljuspooler, refugens gula pollare, andra skyltar,
bussar, navigation och åns separata hållplatsplattform är bevarade. Optional signal
och tom svart batch fungerar. Fryst publik komponentbas `a939dd593546690343a7e84b7722d4bcec95238f`
ger 28→24 meshes, 85 772→85 536 trianglar (−4/−236); ingen ny lampa eller texturhämtning.
Inga originalbilder, personuppgifter, gameplay, tjänster eller lagringsnycklar överförs.
Attribution och befintliga licenser gäller även den selektiva importen.

`npm test`, `npm run build`, riktad komponentjämförelse och faktisk byggd publik vy med
namnbilder, gång och nät-/lagringsisolering: [egna resultat och begränsningar](verification/247/README.md).

## Träbrons solida jordkanter, #248

Selektiv källa `a312a31de3158e10031ab0adb3059dff2d27dd24` (original #1849).
Endast principen `blockedByBridgeFill` från originalets Player är anpassad till
publikens befintliga `Navigation`/`BODY.stepUp=0.45`, tids-/distansdelsteg och
`localStep`-kontroll. Befintlig `parkFillAt` används även för de två horisontella
glidalternativen. Den separata lokala walkingSupport-lappen omfattar inte träbrons
jordkant; den gamla verkliga Navigation kunde därför tappa sitt enda stöd och falla.
Varken geometri, terräng, vatten, fart, analogvillkor eller andra stöd ändras.
Inga Player-/avatar-/spel-/molnmoduler eller originalbilder importeras.

Tre riktade komponentgrupper visar negativ reproduktion, ändligt stöd/stopp och
backning, båda ramper/hela bron fram–åter med gång/sprint vid20/60fps samt väg-/GC-syskon.
Befintligt sprintkontrakt, npm test/build och en verklig publik platskontroll dokumenteras
med [egna bilder, källhashar och begränsningar](verification/248/README.md).

## Nordics bakre parkering möter den ritade markremsan, #249

Selektiv originalkälla `edeff125c3645ee3ac0a0feee911713f140d08a5` (original #1850):
`nordicground.js`, enbart berörda `nordicgym.js`-hunkar och markkontakten i den befintliga
publika `createAmbientCatGround`. Den senare behåller #245:s egen habitat-/väg-/vatten-/
barriärlogik och all övrig katt-AI. Inga personliga kattprofiler eller spelberoenden överförs.

Parkeringen norr om terrängrektangeln använder den redan ritade nordliga skirt-remsans
källtrianglar i stället för att extrapolera den andra markfunktionen. Asfalt och målning
klipps mot samma trianglar och den befintliga publika kattcallbacken samplar samma asfalt.
Befintlig grå grund når remsan, planteringslådor följer sina markhörn och trappans två
nedre stolpar möter lutningen. Byggnadens footprint/front/glasentré, vånings-/takdatum,
trappdimensioner och material behålls. Djup, form och lutning är kontakt-/stödmursantaganden,
inte uppmätta källardjup, verkliga parkeringsmått eller Peab-verifierad arkitektur.

Ingen global terräng, väg, gånggräns, navigation, A/B/C/L-byggare, ny lampa, textur eller
material tillkommer. Komponentbidraget ökar exakt sju trianglar; befintligt campusbudgets
hela lågminnesomfattning och tak behålls. Ursprungliga attributioner/licenser gäller.
Originalbilder och personlig historik har inte kopierats. Offentlig lagring/nätgräns är intakt.

Riktad faktiskt-meshkontakt, bevarad arkitektur, npm test/build och en enda faktisk publik
scen före/efter: [egna resultatbilder, rådata och begränsningar](verification/249/README.md).
Historiska #240/#245-beskrivningar om den tidigare upphöjda parkeringen gäller före #249;
den delade aktuella markkontaktbeskrivningen i detta avsnitt ersätter dem.


## Alla publika ärenden lågt och originalet först, #252

Lokal värdpolicy anpassad från original `0931b84de82b48e1e435843676e4c7908aa551c6`
([original #1860](https://github.com/solwation/lunden-3d-apartment/issues/1860)), enligt
användarens förtydligande 2026-11-04. Detta ersätter #109:s smalare portregel och dess
äldre undantag för självständigt publicarbete. **Alla** `solwation/kvarteret-lunden`-ärenden
har exakt `priority: low`, inklusive buggar, självständiga förbättringar, under-/överordnade
ärenden, tester, stöd, underhåll och samordning, om inte användaren senare uttryckligen
beslutar ett undantag. Saknad publik prioritet rättas till low och högre prioritet sänks
vid skapande och före köval/tomgångskontroll; ägarskap, aktiva etiketter och beroenden bevaras.
Föräldrataket gäller fortfarande. Originalets prioritet höjer aldrig ett publikt ärende.

Alla startbara originalärenden väljs före publika ärenden. Originalet har sin vanliga
high→medium→low/äldst-först-ordning; publika ärenden är normalt alla low och äldst först.
Ett senare uttryckligt undantag påverkar endast den interna publika ordningen.
Redan pågående arbete får slutföras; ordningen gäller nästa val.

Endast `AGENTS.md`, `CLAUDE.md`, `.orchestra/project.md` och denna lokala referens uppdateras.
Den gemensamma versionslåsta subtree-kärnan, appkod, resurser, lagring och nät är orörda.
Verifiering: diff, lokala länkar, motsägelsesökning och kontroll av öppna publika etiketter
inklusive #4. Docs-only utan meningsfull produktbild eller changelog; ingen browser/testkörning.
Faktiskt utlöst Pages verifieras av dirigenten före stängning.

## Fast fotbollsplan, bänkar och fontän, #250

Selektiv exakt originalkälla `c10d16ad33e2eea5246127f4c22b80ade3381a6c` (#1853).
Den slutliga16×24m-planens linjer, två fasta mål/nät, två åskådarbänkar och en torr
fontän återanvänds från footballmodel/footballgeo samt endast fasta FOOTBALL-parametrar.
Placering(-262,−21), tvåmeters runoff, smal östra remsa, mått, material/färger och
höjder är modellantaganden. Inga originalbilder eller privata resurser importeras;
befintlig attribution och licenser bevaras.

Publikens egna surroundings bygger modellen efter emitterad terräng. Linjer delas vid
terrängtrianglarnas kanter och bänk-/målfötter följer samma mark. Endast den avgränsade
plan-/runoff-/apronregionens walkingGroundY använder emitterad höjd efter det befintliga
lokala walkingSupport-valet. Övrig terräng/deck/stöd och byggnadsnavigation bevaras.
De11fasta fotavtrycken använder befintliga farWalls-buckets. Ingen väg eller något träd
flyttas. Modellen har två statiska ritbatcher, inga nya ljus eller texturhämtningar.

Bortvalt: bollar och bollgeometri, footballphysics/manager/wire/credit/Life/Rest,
alla klick-/sitt-/drickmål och vattenström, animation, input/HUD, poäng/medaljer,
persondata, lagring och Cloudflare/WebSockets. Transformerna world/local extraheras
som rena koordinatfunktioner i footballgeo; ingen fysikmodul blir beroende.

Verifiering: komponentkontakt/segment/bounded support, faktisk publik emitterad mark,
väg-/trädfrigång, Navigation/footprints, lokal on/off-ritkostnad, npm test/build och
nät-/lagringsisolering. [Egna bilder, källhashar och begränsningar](verification/250/README.md).

## Hus L:s långfasad och bakomliggande huskropp, #253

Selektiv originalkälla `7acb84d948cbb9f41b3fa8e9d60c929213074b02`
([original #1852](https://github.com/solwation/lunden-3d-apartment/issues/1852)). Endast
`exteriorBackingMaterial`, importen av befintlig `DECAL_OFFSET` och anropet för `solids`
i publicens egen `src/exterior.js` överförs. Den förenklade opaka husmassan ligger bara
6mm bakom tegel-/putsskikten; en lokal väggmaterialklon med positiv depthbias håller
bakmassan bakom fasaden vid begränsad djupprecision. Färg/karta/side/roughness och befintliga
fragmentljus-/cachehooks bevaras; delat väggmaterial för riktiga väggar lämnas orört.

Ingen geometri, husmått, nivå, hål, ruta, loftgång, trappa eller solpanel ändras. En lokal
materialklon tillkommer; inga nya draws, shaderfunktioner, ljus, texturhämtningar, lagring
eller tjänster. A/B/C använder separata aHouseParts/CoreHouse-ytor och har inte L:s6mm
backingkonstruktion; deras källor är orörda. Originalets personliga bilder/data, spelkod,
tjänster och changelog har inte kopierats. Befintlig attribution/licens bevaras.

Egen publik mesh ger450par och27 djupkodskollisioner i en analytisk24bitmodell med
publik near0.06/far700; efterbias minst2koders marginal. En faktisk publik app före/efter
behåller samtliga exteriormeshers geometri,146 exponerade rutor och samma renderbudget,
med nät-/lagringsgränser intakta. Originalets pixel/fysiskaGPUflimmer är inte reproducerat
av denna SwiftShaderkontroll. npm test138moduler och build är gröna.
[Egna bilder, rådata, källhashar och begränsningar](verification/253/README.md).


## Avgränsat chattintag i orkestern v0.8.1, #255

Selektiv instruktionsjämförelse: original `d01f9af2ecdd42e0f5f0b9cfd7f0dd2848e1978e`
([original #1874](https://github.com/solwation/lunden-3d-apartment/issues/1874)).
Endast motsvarande lokala chattintag, agentingångar och versionsreferenser anpassas.
Ingen originalhistorik eller appkod kopieras. Den gemensamma kärnan importeras direkt
från den officiella releasen v0.8.1, `264e867d17b4f938b09cdb01794025e7b0113c5d`,
med publicens egen bevarade squashsubtree-ancestry/trailers. Hela diffen från tidigare
v0.8.0 `6ee6dd23ed85e5a91641d1939d553e4f789027d4` är granskad: chattintagsregel i
ORCHESTRA/COORDINATION och samordnad AI/README/INSTALL/CHANGELOG, inga andra ändringar.

Ändringsönskemål skapar/återanvänder ärenden och startar/återupptar avgränsat arbete
även utan aktiv orkester och efter avslutad tomgångsvakt. Aktiv dirigent återanvänds;
explicit uppskjutning gäller. Enbart läsning startar inget arbete. En avgränsad
chattönskan öppnar inte hela backloggen eller nya kötimers. Uttryckligt `/orkester`
behåller kösessionen. Vid detta historiska införande bestod original före public,
public low, ägarskap, dåvarande tvåarbetartak, 300s-köpoll, 60min-bevakning och
publiceringskrav. Det gamla taket ersätts senare av
[#273:s laststyrda regel](../.orchestra/project.md#dynamic-active-capacity).

Ingen personlig data, gameplay, originalets lagring, Cloudflare eller tjänst har
införts. Dokumentarbete utan meningsfullt visuellt resultat: ingen browserbild eller
spelarnyhet behövs. Verifiering omfattar full dokumentdiff, relativa länkar/ankare,
regelmotsägelser samt obligatoriska `npm test` och `npm run build`. Faktisk Pages-körning
verifieras av dirigenten efter publicering före stängning.


## Neutral åfiskform och enhetsmått, #267

Selektiv originalkälla: `e76603a7f42c255b90020799ccfdd4258854d1ad` / verifierad
neutral normalisering i `e300a2bd5136a43434d7042771651a3f5b17284c` (original #1911).
`src/riverfishmodel.js` är ett eget minimalt recept med bara Three.js som beroende:
den befintliga mörtloftens kropp, stjärtfena, rygg-/buk-/parfenor, ögon, gälband och
mörk munspets. Receptet reduceras till neutral gråton och exakt centrerade 1×1×1-mått.
En enda generisk form används fortfarande för alla sex befintliga färg-/storleksvarianter;
detta påstår inte artspecifik anatomi eller verifierad artförekomst i ån.

`riverfish.js` byter endast geometrikälla. Den fristående klockan, simning/ringar,
18 instanser, färger, artmått som appliceras en gång, genomskinlighet,45m-gräns och
inne-/garage-/trapphusdöljning är kvar. Fisk och ringar förblir två instansbatcher.
Budget: 433 trianglar/fisk (tidigare 103), fortfarande högst två ritanrop; ingen
FPS-/minnesvinst hävdas. Positioner/normaler och trianglar matchar den granskade
neutraliserade originalformen; färgskillnaden är högst 5,97e-8 från Float32-avrundning.

Ingen originalmodul för fångad fisk eller bestiarium, original-config, fiske, haj,
GLB/laddare, animationssystem, bild, tjänst eller lagring kopieras. Originalets historik
sammanfogas inte. [Kontroller, budget och egna bilder](verification/267/README.md).


Leverans #267: Refs `74647c132e145dccc36bd4110487b93a7be48eec`, exakt
[Pagesrun43035998233](https://github.com/solwation/kvarteret-lunden/actions/runs/43035998233)
success, livefingeravtryck `22479ab72209111eede30c4b`. Faktisk publicerad å-/närvy,
uppstigningssample, budget samt oberoende nät-/lagringsgräns är gröna. Fem egna
SHA-pinnade bilder är granskade/publicerade före stängning; [leveransbevis](verification/267/README.md#faktisk-pagesleverans).


## Sammanhängande ekorrform, #271

Selektiv källa är original #1920, `c6ac53418862497c131efba43097d806b3af95e1`.
Endast rena geometri-/färgreceptet med kropp, avsmalnande huvud, insetögon,
sluten böjd svans och de tre redan befintliga morpherna samt `SQUIRREL_SURFACE`
överförs. De nya centrala måtten är visuella antaganden, inte uppmätta djur.
Riggmarkörer och oanvända rigglokaler tas bort, fabriken exporteras och tre
kommentarer anpassas; receptet är i övrigt byteidentiskt med den valda källan.
De gamla publika rörelseinställningarna, fyra anonyma djur/tre utseenden,
controller, brain och habitat är byteidentiska med public `11d67b945daccf36f90e27cd4420b19b2ec1903f`.

Ingen GLB, loader, skinnad rigg, djurmetadata, personnamn, nötter, interaktion,
ljud, originalets lagring, tjänst eller apphistorik följer med. Publicens egen
morph-/LOD-rendering behåller en draw per synligt djur, samma material och inga
texturer/lampor. Alla sex kvarhållna LOD-geometrier använder tillsammans
1 610 748 → 976 320 B unika råbuffertar (−39,4 %); detta är inte totalminne.
Befintliga licensvillkor gäller för den selektivt överförda koden.
[Granskade egna resultat och källbindning](verification/271/README.md).


## Neutral ponnyform i den publika batchen, #269

Granskad originalkälla: `5d19eaeeaebb31109f5b0167c2b4786b24c04176` (#1919).
Enbart `PONY_SURFACE`, avrundad/interpolerad `Soup.tube`, hals/mule/öron,
grunda ögon/näsborrar, separata man-/pannlugg-/svansstrån och sammanslagna
ytnormaler anpassas till publicens egen `ponyGeometry`. Måtten är modelleringsantaganden.
De två anonyma pälsfärgerna och pannmärket använder fortsatt publicens befintliga
vertexkoder och enda instansshader. Alla part-/pivotvärden, 1,32m-ramen,
animationer, bete, egen lagringsnyckel, gräs, regnskydd, vintertäcken och culling består.

Ingen hel original-config/Paddock, GLB/laddare, atlas, personlig bild/namn,
interaktion, ljud, gameplay, originalets lagring, tjänst eller historik har kopierats.
Det valda procedurala receptet är projektets egen kod; inga externa konstresurser
eller nya licensberoenden införs. Three.js befintliga MIT-attribution i
`THIRD_PARTY_LICENSES.txt` består.

Budgeten mättes i public före arbetet: 1080tri/168480B per delad geometri,
nu2652tri/413712B (2,456×); en flockdraw med två instanser ger5304tri.
Det ersätter #76:s historiskt felaktiga540tri-beskrivning. Inga texturer eller
ljus tillkommer. [Matchade egna bilder, resursinventering och byggda konsumenter](verification/269/README.md).


## Automatisk orkesterstart och granskad kärna v0.13.1, #272

Neutral instruktionskälla: original #1934, `94b8963a854a2e356d208a2100effb1f034b1d11`.
Endast motsvarande lokala agentingångar/chattintag anpassas. Själva kärnan importeras
direkt från officiella v0.13.1, `78fb119b8b37e645a303f40b86551815fd5e095b`, med
publicens egen bevarade squashsubtree-ancestry/trailers; ingen originalhistorik/app
kopieras. Hela v0.12.0..v0.13.1-diffen är granskad: bildbehörigheter (#65), dynamisk
kapacitet/integrationsflöde (#66) och värdstyrt intag av agentregistrerade ärenden (#67).

När en aktiv agent skapar/lägger till ett arbetsärende startar den värdens kösession
om ingen orkester kör, även efter avslutad tomgångsvakt; annars återanvänds dirigenten.
Enbart ”skapa issue” är inte uppskov. Explicit scope, avgränsat uppdrag/pass,
registrera-bara/börja-inte, diskussion och stopp respekteras. Ingen extern daemon
installeras. Detta ersätter scoped-only-intaget från den historiska #255/v0.8.1-notisen;
dåtidens regel är inte en aktuell instruktion att stanna efter ärenderegistrering.

Köordning original före public/public low, ägarskap/handoffs, en integrator och
värdens timers består. Lokalt dynamiskt agentantal följer kapacitetspolicyn/#273,
inte en fast siffra i denna releasebeskrivning. Generiska privata bildbehörigheter
ändrar inga publicerings-/innehållsgränser; inga persondata, gameplay, originalets
lagring eller tjänster införs. Dokumentarbete utan browser/produktbild/changelog.
[Exakt import, länkar, scenarier och verifiering](verification/272/README.md).

## Granskad kärna v0.14.0, #275

Neutral instruktionskälla: original #1939, `8583834301629c02f676e20f2bd2c4a944ca61a6`.
Kärnan importeras direkt från officiella v0.14.0, `edb110b8fe5e761fea1d3bdb10b5457e5acacb95`,
som publicens egen squashsubtree; ingen originalhistorik/app kopieras. Hela
v0.13.1..v0.14.0-diffen är granskad: en engångs, läs-endast projektgranskning när en
körning startar utan startbart arbete (#69, kärnans standard med högst 5 fynd som samma
körning levererar) och standardroten `workingtree/` för worktrees (#68), som här ersätts
av värdens namngivna ext4-rot. Köordning, prioritet low, ägarskap, timers och
publiceringsgränser är oförändrade. Dokumentarbete utan browser/produktbild/changelog;
kontroll: diff, relativa länkar (`check-links.py`) och motsägelser mot värdreglerna.

## Granskad kärna v0.14.1, #277

Neutral instruktionskälla: original #1941, `aa41637787bcb359c31fb563acc3789956ca583d`.
Kärnan importeras direkt från officiella v0.14.1, `412b663a134cd0198f6ca992f677b34de136cf1b`,
som publicens egen squashsubtree; ingen originalhistorik/app kopieras. Hela
v0.14.0..v0.14.1-diffen är granskad: en ren dokumentationsrelease som uppdaterar kärnans
README och Pages-sajt till kärnans nuvarande innehåll (#70, #71) och låter
releasechecklistan och `scripts/check-release.sh` omfatta båda (#72). ORCHESTRA.md,
COORDINATION.md, WORKER.md, ISSUE-WORKFLOW.md och Issueflow-snapshoten är oförändrade.
Köordning, prioritet low, ägarskap, timers och publiceringsgränser är oförändrade.
Dokumentarbete utan browser/produktbild/changelog; kontroll: diff, relativa länkar
(`check-links.py`) och motsägelser mot värdreglerna.


## Finare parkettådring och mattlack, #291

Granskad färdig originalkälla: `3515bf9981c0f3df79d84d66305a24a7f16ffe9c`
([original #2069](https://github.com/solwation/lunden-3d-apartment/issues/2069)).
Den rättade revisionen används; mellanrevision `785a5b90` ingår inte.

Urvalet är enbart `src/parquet.js` (byteidentisk förutom kommentaren med publikt
ärendenummer), `PARQUET_SURFACE`-blocket och inkopplingen av dess två kartor på
publicens befintliga `M.floor` / `SM.floor` i `src/world.js`. Den gamla privata
`plankTexture` ersätts av den neutrala modulen. Alla tidigare konfigurationsbytes,
baspaletter, dimensioner, förskjutningar, en-/trestavsindelningar och befintliga
roughness-tal är bevarade. Värdena för fibrer och lack är visuella antaganden.

Ingen originalkonfiguration i övrigt, historik, personlig inredning/bild, namn,
spel-/tjänstekod, lagring, avatar eller Cloudflare kopieras. De nya kartorna
skapas lokalt en gång och har inga nät-/lagringsanrop. Publicens egna World,
planer, material, rörelser, mätning och självständiga lagringsnamn behålls.

Egen publik komponentkontroll använder faktiska `World`-material och befintliga
`plate`/`buildLevel`, med lika kamera/ljus och egna matchade före/efter-bilder.
Ingen originalbild återanvänds. Noll fel och externa anrop; samma geometri,
begränsningslådor och ritanrop. `npm test` granskar 150 moduler och publicens
nät-/innehållsgränser, `npm run build` passerar. Texturbudget: +864000
RGBA8-basbytes / +1151172 nominella mipbytes över båda delade finisherna;
Standard-shadern får sin vanliga roughness-sampling, ingen extra pass/draw/light.
[Egna bilder, källhashar, exakta kontroller och begränsningar](verification/291/README.md).


## Grunda tegelfogar och lerstruktur, #293

Selektivt granskad originalkälla: `7b5f0f1740c02d7f7731e34a067563b4b88239e9`
([original #2071](https://github.com/solwation/lunden-3d-apartment/issues/2071)).
Bildrättningen i originalets `c0145dc763a84ba5d1f75f540f2329ad2f69efc2` ändrar ingen
produktkod och är inte bildkälla för denna överföring.

Urvalet består endast av neutrala `src/bricksurface.js` (byteidentisk bortsett från
ärendekommentaren), ett eget `BRICK_SURFACE`-block och två imports/materialfabriken
för publicens Hus L i `src/exterior.js`. Publicens tidigare konfiguration och hela
övriga exterior-koden, inklusive färgcanvas, UV-skala, öppningar och backing, är
exakt bevarade. Relief och ytsträvhet är visuella antaganden, inte uppmätta fasadvärden.

A/B/C inventerades separat: `surroundings.js:aHouseParts` använder egna plain/grid-
fasader, `openingTexture`/`facadeOpenings`, loggia- och entréöppningar. De får ingen
Hus L-karta och hela filen är oförändrad. Ingen övrig originalkonfiguration, historia,
personlig bild/inredning, namn, gameplay, tjänst, lagring eller Cloudflare importeras.
Modulen skapar en lokal cachad skalärkarta utan nät- eller lagringsanrop.

Egen publik browserfixtur bygger faktisk `buildExterior` med publicens egen plan,
fönsterdata och material. Fyra matchade bildpar är nytagna här och bevarar 1200×800-
bildernas proportioner. Noll fel/externa anrop; originalnamnens lagringssentineller
är orörda. Alla emitterade meshpositioner/UV/index och öppningsmetadata har lika hash;
153 glaspaneler är fria, inom öppningarna och finns på båda fasadernas fyra våningar.
Ritanrop/trianglar är lika. En delad 512×512 RGBA8-karta tillkommer, 1048576 basbytes /
1398100 nominella mipbytes; samma karta används som bump och roughness. Vanlig Standard-
shader får extra samplingar/UV-data, ingen extra pass, geometri, draw eller lampa.
`npm test` (151 moduler) och `npm run build` passerar.
[Egna bilder, exakta hashvärden, budget och begränsningar](verification/293/README.md).


## Betongplattor med grunda fogar, #296

Selektiv publicerad originalkälla: `b3905e33b2f986f8db11217bc357badadd364b4f`
([original #2074](https://github.com/solwation/lunden-3d-apartment/issues/2074)).
Urvalet är endast neutrala `src/pavingsurface.js` och dess tre Node-test (byteidentiska),
ett eget `PAVING_SURFACE`-block samt import/materialanrop för publicens befintliga
`World.M.patio` och exteriörens skyddade portik. Inga andra originalkonstanter,
World-rader eller patio-byggare kopieras. Befintlig attribution och licens gäller.

Publicens egna färgcanvas i `patio.js`, 40 cm-plattor, 8 mm nominella fog, halvförband,
planer, meter-UV, geometri, paletter och materialindelning är bevarade. Höjden följer
bara foglayout, aldrig färgbruset. En delad 384×384 linjär RGBA8-karta ger höjd(R) och
absolut roughness(G). Ytdjup 1,5 mm, bevel 2 mm med minst 1,25 texlar vid 160 px/m och
roughness 0,93/0,99 är visuella antaganden, inte uppmätta materialprofiler.

Befintlig `registerSnow` äger fortsatt exponerad färg/map. Endast den nya exponerade
materialvarianten tar bort auxiliary maps i snö och återställer samma cacheobjekt i
sommar. Skyddade portiken saknar snöhook. `seasons.js` och dess övriga konsumenter
ändras inte. A/B/C:s egna mark-/accessbyggare och alla befintliga navigationsytor består.
Ingen personlig resurs, originalhistoria, möbel, familjereferens, spelkod, originalets
lagring/tjänst, WebSocket eller Cloudflare införs. Hjälparen gör inga nät-/lagringsanrop.

Egen publik verifiering: tre riktade Node-test, npm test/build och en enda matchad
browser av verkliga `World.M.patio`/`plate` och `buildExterior`, med publicens egna
plan/material. Uteplats nära/gånghöjd, takterrass, snö och sommaråterställning ingår;
faktiskt emitterat portikgolv visas isolerat från början för fri sikt. Egna nya
native-aspektbilder, inga originalbilder. Färgbytes/geometri/bounds/draws bevaras;
nät-/lagringsisolering kontrolleras. Kartkostnad 589824 basbytes/786424 nominella mipbytes,
plus CPU-array och föraroverhead; fragmentarbetet ökar genom native bump/roughness,
ingen extra geometri, draw, pass eller lampa. Ingen FPS-/helvärldsprestanda påstås.
[Egna bilder, källhashar, exakta budgetar och begränsningar](verification/296/README.md).


## Ansluten stenläggning vid gatuhörnet, #299

Selektiv publicerad originalkälla `71c55134018fb02942322c7f5d4f731cf88a3185` ([original#2077](https://github.com/solwation/lunden-3d-apartment/issues/2077)). Endast neutral cobbledCornerGeometry/import/metrisk texturperiod och byggarhook samt publicens eget cobbles-block överförs. Övrig street/config-kod bevarad exakt, inklusive publicens egna lampor. Befintlig attribution/licens gäller. Nya utbredningsankare och texturperiod är visuella antaganden. Inga originalbilder, personlig inredning/avatar/gameplay, lagring/tjänst, Cloudflare eller originalhistoria importeras.

Egen faktisk publik surroundingsParts+buildStreet-browser med fyra matchade vyer och egna native-aspektbilder, tre Node-test samt npm test/build passerar. Alla övriga attribut och31gångqueries lika; noll browserfel/externa/Storageanrop, ursprungliga lagringsnamns sentineller orörda. +15trianglar/+1492geometribyte, samma mesh/material/128²canvas/draw/textur/pass/ljus och ingen ny per-framekostnad. Ingen fullWorld/FPS/fysisktelefonkontroll påstås. [Källhashar, bilder, exakta kontroller och begränsningar](verification/299/README.md).


## Diskret barkrelief, #302

Granskad publicerad originalkälla `957303341e153cc4bae3993a1e773f07a79dcd17`
([original #2081](https://github.com/solwation/lunden-3d-apartment/issues/2081)).
Enbart neutrala `src/barksurface.js` och tre riktade Node-test överförs byteidentiskt,
med eget `BARK_SURFACE`-block (endast ärendenumret i kommentaren byts) samt exakt
import/materialwrapper i publicens befintliga `barkMaterial`. Befintlig attribution och
licens gäller. Publicens övriga config och hela färgcanvas/RNG, FOLIAGE, UV,
stam-/lövgeometri, instanser, säsonger och LOD bevaras; återställningsjämförelser och
källhashar finns i [urvalsbeviset](verification/302/selection.json).

Barkens befintliga fåror får grund bump och mattare bottnar; björkens mörka lenticeller
påverkar enbart roughness, aldrig håldjup. Relief och ytfinish är visuella antaganden.
Effekten är mycket diskret och knappt synlig i helvyn. Två cachelagrade 64×128 RGBA8-kartor,
höjd i R/absolut roughness i G, delas av vanliga och när-LOD-material: 65536 basbytes,
87384 nominella mipbytes totalt, dessutom CPU-array/föraroverhead. Fjärr-LOD och depth
behåller inga kartor. Inga nya geometrier, instanser, draws, pass, ljus eller
per-frameuppladdningar; native fragmentarbete ökar för bump/roughness.

Egen publik verifiering: tio riktade Node-kontroller inklusive befintlig LOD/säsong,
npm test/build och en enda matchad browser av publicens verkliga instansade
`barkMaterial`/`lodBarkMaterial`/`trunkGeometry`, `InstanceLod`, `registerTrees` och
`applySeason`. Nära bark/björk, normal sommar/vinter samt LOD-zon har egna granskade
native-aspektbilder. Noll externa anrop, Storageanrop eller browserfel; sju lagringsnamns
sentineller i vardera local/sessionStorage är orörda. Inga originalbilder, personlig
inredning, karaktärer, spelkod, originaltjänster, Cloudflare eller originalhistoria
importeras. [Egna bilder, kontroller, kostnad och begränsningar](verification/302/README.md).


## Lövens nyanser och sidonerver, #305

Granskad publicerad originalkälla `fa04a0ef0b1163d23832efe8a6a7b97bad07f3ac`
(accepterad `a2b5b1939ced3e0bca8ecf042c32d7783f34067d`,
[original #2085](https://github.com/solwation/lunden-3d-apartment/issues/2085)).
Enbart neutrala `src/leafrgb.js` (byteidentisk) och fyra rader i publicens
`leafAtlasParts` (import, färgkontext, toning, sidonerver) överförs; publicens
`leafAtlasParts` var före ändringen funktionellt identisk med originalets bas. Test- och
browserverktyg anpassas till publik bas/port/katalog. Befintlig attribution och licens
gäller. Ingen config, originalbild, inredning, avatar, gameplay, lagring, tjänst,
Cloudflare eller originalhistoria importeras.

Egen verifiering: tre Node-test, npm test/build och en egen före/efter-browser i
512/256 med exakt bevarade alfabytes, RNG, mipalfa, geometri, material, säsonger och LOD;
noll fel och externa anrop. Ingen ny GPU-/per-framekostnad; atlasgenereringen tar några
tiotal ms extra en gång. [Egna bilder, kontroller och kostnad](verification/305/README.md).


## Fläckigare gräs och mindre upprepning, #306

Granskade publicerade originalkällor `3ad5cc703dc87e825bd39072b16bad33acc1671e`
([original #2086](https://github.com/solwation/lunden-3d-apartment/issues/2086), fläckar och tuvor) och
`1c3c899bb49ceff207756912baa4d2ec55f035dc` ([original #2091](https://github.com/solwation/lunden-3d-apartment/issues/2091), vridet
andra uppslag). `src/grassdetail.js` och `tools/grassdetailtest.mjs` är byteidentiska med `1c3c899bb49ceff207756912baa4d2ec55f035dc`;
publicens `src/grass.js` får originalets tuvor/fläckar efter det oförändrade strålagret och
`grassBlendGLSL` i stället för `<map_fragment>`. Publicens `grassTexture`/`grassMaterial` var före
ändringen identiska med originalets bas utom originalets flodbäddsvariant (#1945), som saknas här och inte
importeras. `GRASS.detailPatches`/`tufts`/`detailBlend` läggs till; publicens egna gräsfärger, säsonger,
höstblandning och lagringsnamn är oförändrade. Ingen originalbild, inredning, avatar, gameplay, tjänst,
Cloudflare eller originalhistoria importeras.

Egen verifiering: sex Node-test, npm test/build och en egen före/efter-browser av den riktiga publika appen
(gångvy, 10–20 m innergård/park, fjärrvy, vinter) med oförändrade draws/texturer/program och medelfärg,
pixelidentisk snö samt noll fel och externa anrop. [Egna bilder, kontroller och kostnad](verification/306/README.md).
## Fönsterglasets rutvisa himmelsreflex, #307

Granskad publicerad originalkälla `47d8827e694d7b62983db3b6943c44f054dd0bb0`
(publicerat resultat `3e33c99`, [original #2087](https://github.com/solwation/lunden-3d-apartment/issues/2087)).
Överfört: byteidentiska `src/glasspanes.js` (`paneTints`/`paneColor`), ett eget
`GLASS_PANES`-block i `src/config.js` efter `NEIGHBOR_OPENINGS`, `vertexColors:true` på
`neighborGlass()` och konsumentraderna i publicens motsvarande moduler: `exterior.js`
(Hus L-grannarnas glas, entréglas, tända nattfönster), `surroundings.js` (ABC-glaset),
`sitebackdrop.js` (fondglas samt skolans/campus- och Kärpvägens reflekterande glas) och
`southbackdrop.js` (södra fondens glas, samma grundfärg `0x35444d`). Alla originalets
konsumenter finns i publicen; inget är ej tillämpligt. Originalets ändring i
`tools/depthprecisiontest.cjs` saknar publik motsvarighet. Node-testet anpassas; browserverktyget är eget.
Ingen originalbild, ändringslogg, inredning, avatar, gameplay, lagring, tjänst, Cloudflare
eller originalhistoria importeras.

Egen verifiering: `node --test tools/glasspanestest.mjs` 3/3, npm test/build och en egen
före/efter-browser i den riktiga publika appen (Hus L, ABC, skolan; dag och nattvägen) med
oförändrade draws/texturer/program, oförändrat genomsiktligt glas och noll fel/externa
anrop. [Egna bilder, kontroller och kostnad](verification/307/README.md).
## Takens falsar, papplister och vädrade matthet samt Hus L:s takkantslist, #308

Granskad originalkälla `0c5f4a510866073739ca2e6ea1ce0fcd0127a563` ([original #2088](https://github.com/solwation/lunden-3d-apartment/issues/2088),
publicerat resultat `fa2a12c`) och `9da798a2ef81f6a1c6e8e80a9c084c8af9448e9c` ([original #2093](https://github.com/solwation/lunden-3d-apartment/issues/2093),
publicerat resultat `80b8ba4`). Överfört: byteidentisk `src/roofsurface.js` (`roofMap`/`roofUV`/`roofColor`), ett eget
`ROOF_SURFACE`-block i `src/config.js` efter `GLASS_PANES`, `cappingWidth`/`cappingDrop` i `VERTICAL.roof` och
konsumentraderna i publicens motsvarande moduler: `exterior.js` (Hus L:s papptak, `rectRing`-kantlisten i stället för
helplattan), `surroundings.js` (Å-husen A/B/C, skolan, HepCat/längan, villan), `sitebackdrop.js` (fondtak, skolans/campus-
tak via `SCHOOL_ROOF_LEVEL`, Kärpvägen) och `southbackdrop.js` (södra fonden), samt `schoolfacade.js` (den gamla 64 px-
falsbilden ersätts av den delade kartan med samma medelnivå). Publicens Hus L hade samma helplatta som originalet, så #2093
gäller. Alla originalets konsumenter finns i publicen; inget är ej tillämpligt. Publicens färger behålls (materialfärgen
skalas med kartans linjära medel), gångytor, snöbyte och draws är oförändrade. Node-testet är anpassat till funktionsnivå-
jämförelser mot publik bas `345bce1` (även #2093:s test ingår där); browserverktyget är eget. Ingen originalbild,
ändringslogg, inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/roofsurfacetest.mjs` 5/5, npm test/build och en egen före/efter-browser i den
riktiga publika appen (Hus L och Å-husen ovanifrån sommar/vinter, gatuvy) med oförändrade draws/texturer/program och
noll fel/externa anrop. [Egna bilder, kontroller och kostnad](verification/308/README.md).


## Matt metall på räcken utomhus, #309

Granskad publicerad originalkälla `da83c3a9610a284441ed8eac812d94df368f8525`
([original #2089](https://github.com/solwation/lunden-3d-apartment/issues/2089)).
Neutrala `src/railmetal.js` (byteidentisk; fragmentpatch med publicens befintliga
`src/vertexcompile.js`, också identisk med originalets bas) och ett eget `RAIL_METAL`-block
i `src/config.js` överförs, plus konsumentrader på samma platser som i originalet:
`exterior.js` (loftgångens räcken, nu namngivna `loftRails`, och `terraceRailMaterial`),
`surroundings.js` (`boxRails`, `boxSlats`, `loggiaRails`) och `busstop.js`
(`bus-stop-furniture`, egen grovhet kvar; trä/papperskorg undantas av mättnadsmasken).
Publicens räckesfunktioner var oförändrade mot originalets bas; färger, metallgrad, geometri,
sammanslagning, skuggor, LOD och telefonbatchar behålls. Originalets `lampwash.js` finns inte här
och patchen beror inte på den. Test- och browserverktyg anpassas till publik bas/port/katalog.
Ingen originalbild, inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: tre Node-test, npm test/build och en egen före/efter-browser i den riktiga
appen (loftgång, terrass, gård, busskur; dag och dämpad skymning) med samma kamera,
oförändrade räckesmeshar/gränser, texturer och draws (±1 levande scen); noll fel och externa
anrop. Ingen textur, draw, uniform eller per-framearbete; två extra shaderprogram (varianter).
[Egna bilder, kontroller och kostnad](verification/309/README.md).


## Bladklungor på klippta häckar, #310

Granskad originalkälla `b1c509f51bdd2aabd3a9339d4f238ac022094a74`
([original #2094](https://github.com/solwation/lunden-3d-apartment/issues/2094), publicerat resultat
`bac7e53979530e50f95513fb726ef80ead13a4d3`). Överfört: byteidentisk `src/hedgeclump.js` (fragmentbaserat
Worley-fält över häckens lövuv, JS-spegel och medelton för normalisering), `hedgeMaterial(material, clump)` och
den mjuka toppövergången (`HEDGE.topRise`) i `src/hedgeform.js`, klungstorleken på konsumentraderna i
`src/patiohedge.js` (21 cm, publicens produktionskonsument via `world.js`) och `src/boxwood.js` (13 cm; byggaren
finns men används inte i publicens scen) samt ett eget `HEDGE_CLUMP`-block efter `HEDGE` i `src/config.js`.
Publicens tre häckmoduler var identiska med originalets bas (bortsett från en kommentar), så patchen gäller rakt av.
Originalets programnyckel kedjas där av `lampwash.js`, som inte finns här: publicens nyckel är fristående
`hedge-form-2094` och inget beror på lampwash. Skolans/sjukhusets parkeringshäckar finns inte som `hedgeform`-
konsumenter här; ej tillämpligt. Publicens färger, geometri, snöbyte, batchar och renderbudget behålls.
Node-testet är originalets funktionsnivåtest (inga helfilsbaslinjer); browserverktyget är eget. Ingen
originalbild, ändringslogg, inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/hedgeclumptest.mjs` 5/5, en engångsjämförelse av `hedgeBody` mot publik bas
`59c0ace` (position/normal/uv/hedgeLow/index identiska, vertexfärg högst 0,07 ifrån), npm test/build och en egen
före/efter-browser i den riktiga appen (uteplatshäckar nära/gångvy sommar/vinter, entrébuxbom som komponent) med
oförändrade draws/trianglar/texturer/program/ljus och häckgeometri; noll fel, externa anrop och lagringsändringar.
[Egna bilder, kontroller och kostnad](verification/310/README.md).
## Grusytor med små stenar, #312

Granskad originalkälla `b0581f3528fb38df5e2a7ac029736678234b4661`
([original #2096](https://github.com/solwation/lunden-3d-apartment/issues/2096)).
Neutrala `src/gravelsurface.js` (byteidentisk; beror på publicens `grassdetail.js` och
`vertexcompile.js`, båda identiska med originalets vid källrevisionen) och ett eget
`GRAVEL_SURFACE`-block i `src/config.js` (samma värden) överförs, plus konsumentrader:
`courtyard.js` (gårdsgruset får `gravelMaterial(0xcfc6b2)`, metertexturkoordinater fanns redan i
`plate()`) och `riverpark.js` (parkens grusgångar får `gravelMaterial` och `gravelUV()` på den
sammanslagna batchen; asfalten oförändrad). Publikens gruskulörer var desamma som originalets och
behålls som medelfärg. Originalets flytt av boulebanan till grusbatchen (med hörntoner per vertex)
överförs inte: boulebanan är spelyta i originalet och ligger kvar i publikens sandbatch, så
`gravelTint`/`BOULE_TINT` behövs inte. Geometri, höjder, kollision, gångbarhet och snö
(`registerSnow`) är oförändrade. Test- och browserverktyg skrivs om för publik bas/port/katalog
med funktionsnivåkontroller. Ingen originalbild, inredning, avatar, gameplay, lagring, tjänst,
Cloudflare eller originalhistoria importeras.

Egen verifiering: fyra Node-test, npm test/build och en egen före/efter-browser i den riktiga
appen (gården nära och i gångvy, en grusgång i parken, gården i snö) med samma kamera,
oförändrade grusmeshar/gränser och draws (±1 levande scen); noll fel och externa anrop.
Kostnad: två delade 512²-DataTextures (1 MiB vardera + mipmaps), engångsgenerering vid start,
inga nya draws, ljus eller per-framearbete. [Egna bilder, kontroller och kostnad](verification/312/README.md).

## Väderbitna bänkribbor, #313

Granskad originalkälla `c96d77ed32fe3408bd244c018528d777b9eb43ce`
([original #2098](https://github.com/solwation/lunden-3d-apartment/issues/2098)).
Överfört: byteidentisk `src/benchwood.js` (varje bänkribba märks i sin egen ram med två 16-bitars vertexattribut; en
fragmentpatch av det befintliga materialet ger ådring längs ribban, svag sval gråton och ljusare slitna långkanter),
ett eget `BENCH_WOOD`-block efter `RAIL_METAL` i `src/config.js` (samma värden, *guess*) och konsumentrader på samma
platser som i originalet: `courtyard.js` (parkbänkarnas `slat()` och pergolabänkarnas plankor märks, `benchWood` på
virkesmaterialet, `padBenchSlats` på virkesbatchen; bordet och övrigt virke omärkt och oförändrat) och `busstop.js`
(sits och rygg märks; `benchWood` kedjas efter publicens `railMetal` från #309, vars mättnadsmask fortsatt ser träets
originalfärg). Publicens `bench()`/`grain()` och busskurens `box`/möbelbatch var identiska med originalets bas, och
`vertexcompile.js`/`railmetal.js` identiska med originalets vid källrevisionen. Gruslinjerna från #312 rördes inte.
Skolgårdens bänkar finns inte som märkta konsumenter (som i originalet); ej tillämpligt. Publicens färger, batchar,
skuggor och sittplatser behålls. Node-testet är originalets funktionsnivåtest med publikens `node_modules/three` i
stället för `THREE_DIR`; browserverktyget är eget. Ingen originalbild, ändringslogg, inredning, avatar, gameplay,
lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/benchwoodtest.mjs` 4/4, npm test/build och en egen före/efter-browser i den
riktiga appen (parkbänk nära och på håll, pergolabänk, busskurens bänk; sommardag) med samma kamera, oförändrade
batchgränser/vertexantal/skuggor, identiska draws, trianglar och texturer; noll fel och externa anrop.
Kostnad: 12 byte per vertex i de två batcherna (gården +455 kB, busskuren +8 kB), ett extra shaderprogram per
material, ingen textur, draw, uniform eller per-framearbete. [Egna bilder, kontroller och kostnad](verification/313/README.md).
## Luftperspektiv i avståndsdiset, #314

Granskad originalkälla `c54c3b6e081d176bfa11616a443e74287e53ee9c`
([original #2100](https://github.com/solwation/lunden-3d-apartment/issues/2100)).
Neutrala `src/aerialhaze.js` (byteidentisk; lappar threes dimchunkar en gång vid import, three 0.170.0 som i originalet)
och ett eget `HAZE`-block i `src/config.js` (originalets värden utom `scatter.amount` 0) överförs, plus två konsumentrader i
`src/main.js`: importen direkt efter three och ett engångsanrop `applyHaze(hazeState(...))` efter scenens dimma med den
fasta solens riktning, dimfärgen som horisont, ingen glöd, `day` 1, `oc` 0. Originalets `daycycle.js`-anrop per bildruta,
himmelsshaderns `uScatter`-halo, väderkurvan (mulet/regn), åskblixtläget och `divelook.js`-`clearHaze` (dykvy) är inte
tillämpliga: publiken har platt bakgrundsfärg, fast dagsljus och varken väder, dygnscykel eller dykvy. Den varma sidan mot
solen utelämnas (halon 0), eftersom den fasta solen står högt och en varm term skulle skilja diset från den platta himlen.
Testet skrivs om för publikens dimma 200–650 m och fasta ljus; browserverktyget är eget. Ingen originalbild, ändringslogg,
inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/aerialhazetest.mjs` 4/4, npm test/build, en egen före/efter-browser i den riktiga
appen (över parken från höjd, Sankt Lars väg i ögonhöjd) med samma dimma, draws, texturer och program och noll fel/externa
anrop, samt en engångskompilering av alla 588 scenmaterial (89 program, 0 länkfel). Kostnad: inga nya draws, texturer,
program eller per-framearbete. [Egna bilder, kontroller och kostnad](verification/314/README.md).


## Vind i träd, buskar och vass, #315

Granskad originalkälla `314c2d93e6474c37a4d7fa2a99369c1b3385a33d` med verifieringen `b1a229b6e51a75e75e6bd9d22446a58ff4a77f71`
([original #2101](https://github.com/solwation/lunden-3d-apartment/issues/2101)). Överfört: `src/sitewind.js` (originalets
modul; bara kommentaren om en avatarkonsument är omskriven till en neutral mening och en publik notering tillagd),
`src/vertexcompile.js` (byteidentisk: `rememberBoundedVertexCompile`/`vertexCompileSlack` registrerar en begränsad
vertexförskjutning), ett eget `SITE_WIND`-block i `src/config.js` före `PHONE_FRUSTUM` (originalets värden), och
konsumentraderna i `foliage.js` (båda LOD-nivåerna och deras skuggdjup, `windLeafMaterial`), `surroundings.js`
(trädkronornas culling-sfärer vidgas), `courtyard.js` (gårdens perenner och deras skuggmaterial), `riverpark.js`
(vass och strandtuvor med ett `siteWindBend`-attribut), `tightfrustum.js` och `siteinstancebatch.js` (boxarna vidgas med
förskjutningen; publikens `PHONE_FRUSTUM.pad` i stället för originalets `PERF.frustumPad`, utan ocklusionsdelen som
publiken saknar) samt `main.js`. Publicens funktioner var identiska med originalets bas.

Publiken har inget väder: `main.js` skapar `SiteWind(null)`, så styrkan är originalets klarväderbris `SITE_WIND.calm`
(0,12) hela tiden; termerna för mulet, regn och storm finns kvar i konfigurationen men används inte. `&wind=styrka[,sekunder]`
finns kvar (låser styrkan och vid behov klockan för upprepbara bilder). Ej tillämpligt: väderkopplingen, originalets
`foliagetest.html` (finns inte här) och lampskenet (#2090, finns inte här). Node-testet är originalets
funktionsnivåtest (två kommentarer neutraliserade); browserverktyget är eget. Ingen originalbild, ändringslogg,
inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/sitewindtest.mjs` 7/7 (plus `lodtest`, `tightfrustumtest`, `siteinstancebatchtest`), npm
test/build och en egen browser i den riktiga appen (parkträd, vass, gårdens perenner; still/bris/blåsigt vid två vindtider) med
synlig rörelse, oförändrade draws/trianglar/texturer/program och noll fel/externa anrop. Kostnad: inga nya draws eller
texturer, tre uniforms per bildruta. [Egna bilder, kontroller och kostnad](verification/315/README.md).

## Fin putsstruktur och svaga smutsstrimmor på putsfasaderna, #311

Granskad originalkälla `8fed7eca0c5f451040d8057d3aa921967daa948a`
([original #2095](https://github.com/solwation/lunden-3d-apartment/issues/2095)). Överfört: byteidentisk
`src/rendersurface.js` (packad bump/råhetskarta, albedokorn, `renderMaterial`, `renderUV`, `plainUV`, `dirtPatch`), ett eget
`RENDER_SURFACE`-block i `src/config.js` efter `RAIL_METAL` och konsumentraderna i `exterior.js` (Hus L:s `renders`:
strimmor under putsade smygars fönsterbleck, stänkband över loftgångens/terrassens golv, världs-UV och putsmaterial) och
`surroundings.js` (Å-husen A/B/C:s vita loggia-/nischväggar och bjälklag, ramarna på neutral texel). Publicens funktioner
var identiska med originalets bas, så patchen gäller rakt av; alla originalets konsumenter finns i publiken, inget är ej
tillämpligt. Publicens färger behålls (färgen delas med albedokartans medel). Node-testet är originalets
funktionsnivåtest mot publik bas `d3981b4`; browserverktyget är eget. Ingen originalbild, ändringslogg, inredning,
avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/rendersurfacetest.mjs` 6/6, npm test/build och en egen före/efter-browser i den
riktiga appen (Hus L gata/loftgång/terrass, Hus A loggia, Hus C på avstånd, dag) med oförändrade draws, +2 små
texturer, medelton per vy inom 0,3 % och noll fel/externa anrop. [Egna bilder, kontroller och kostnad](verification/311/README.md).


## Slitna gator: hjulspår, sprickor, lagningar och slitet övergångsställe, #316

Granskad originalkälla `d9be131c19e56399fe5b7e0b4cba9afd3dfb868b` (implementation) med efterföljande dokumentationscommits
`5bf53f3d`, `7ce3213d`, `774f42ef`, `5fc56ee0` ([original #2103](https://github.com/solwation/lunden-3d-apartment/issues/2103)).
Överfört: byteidentisk `src/streetwear.js` (`roadFrameAt`, `addRoadFrame`, `trackWeight`, `streetWear` för `asphalt`/`paint`),
ett eget `STREET_WEAR`-block i `src/config.js` direkt efter `ASPHALT_SURFACE` och konsumentraderna i `asphaltsurface.js`
(slitaget kedjat efter #294:s ballastton), `surroundings.js` (attributet `roadFrame` på vägremsorna: egen vägs körfält per
`path`-väg, inga körfält på fillets/parkeringsytan) och `street.js` (lagningarna med asfaltens delade ballastkartor och tre
extra lagningar, det slitna övergångsstället med `roadFrame`). Publicens funktionskroppar var identiska med originalets bas
utöver att publiken saknar #2099:s blöta mark (`wetground.js`, endast original): kedjan är här ballast → slitage, utan
blött lager, och regnvyn är ej tillämplig (publiken har inget väder). `bridgeheadGroundRect` (publikens namn på
originalets `groundRect`) lämnas orörd. Modulens kommentarer om #2099 gäller bara originalet. Node-testet är originalets
funktionsnivåtest med programnycklarna `asphalt-surface-2072|wear2103-asphalt` resp. `…|wear2103-paint` utan blött steg;
browserverktyget är eget. Ingen originalbild, ändringslogg, inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller
originalhistoria importeras.

Egen verifiering: `node --test tools/streetweartest.mjs` 5/5, npm test/build och en egen före/efter-browser i den riktiga
appen (Sankt Lars väg, korsningen med övergångsstället, ned mot övergångsstället, nära vägyta; dag) med samma meshantal,
vägens och övergångsställets geometri/gränser/skuggor, draws och texturer, +6 trianglar (tre lagningar), +1 program och noll
fel/externa anrop. [Egna bilder, kontroller och kostnad](verification/316/README.md).

## Grannfönstrens kvällsvanor, #318 — granskad, inte tillämplig

Granskad mot `a0ec49694935515ed8355ccdb00c083c0e2a106c` ([original #2120](https://github.com/solwation/lunden-3d-apartment/issues/2120)):
`src/windowschedule.js` och `WINDOW_SCHEDULE` ger varje grannfönster en egen deterministisk kvällsvana (tidiga, kvälls-,
sena och nattugglor), mjuk tändning/släckning, varierad ljusfärg och blått tv-flimmer i `buildWindowLights`. Publicens
`buildWindowLights` motsvarar originalets bas (utan #1525:s markpölar), men publicen har ingen dygnscykel och inget
nattläge: `src/main.js` anropar `world.windowLights.update(12, 0, true)` en gång vid start och aldrig igen. Vid kl. 12 och
`night` 0 är alla fönsterquads svarta både med publicens nuvarande vanor (tidigaste tändning 15,5, senaste morgon 8,5,
trapphallar 0,85 × 0) och med originalets schema (tidigaste tändning 15,5 − 0,1 h ramp, nattugglor släckta senast 4,5,
morgnar senast 8,5 + 0,1). Nodkontroll av originalmodulen på 20 000 fönsternycklar vid kl. 11,9/12/12,1: högsta nivå 0;
publicens regel: 0 tända. Tv-flimret kräver dessutom upprepade `update`-anrop som publicen inte gör. Överföringen skulle
alltså inte ändra en enda pixel eller färg i appen, bara lägga till död kod och konfiguration; `windowschedule.js`,
`WINDOW_SCHEDULE`, testerna och browserverktyget har inte förts över. Om publicen senare får en kvälls-/nattvy ska #2120
föras över tillsammans med den. Publicens egna fönsterljus, renderbudget och lagring är oförändrade.


## Brunnslock och dagvattengaller, #319

Granskad publicerad originalkälla `cfc519b428d02d1c84369d85e62374d54a3ffeac`
(accepterad `36005ad16fb48b6fb4bfc626abb08eb27c9d9bca`,
[original #2121](https://github.com/solwation/lunden-3d-apartment/issues/2121)).
`src/drains.js` överförs utan originalets #2099-koppling (publicen saknar `wetground.js`, regn och blöt mark): materialet
är alltid det enkla vertexfärgade, utan egen kompileringskrok. Övrig placering och geometri är byteidentisk.
`STREET_DRAINS` ligger i ett eget block efter `STREET_WEAR`; i publicens `street.js` tillkommer import och tre rader
efter lagningarna (markfunktionen heter `drainGround` eftersom publicens `buildStreet` redan har en `roadGround`).
Publicens `roads.js`, `seasons.js` och `SITE.street`/`STREET_WEAR`/`COURTYARD` gav samma tillåtna platser som i
originalet: 7 lock, 25 galler i rännstenen, 3 gårdsgaller. Testet anpassas (ingen våt-assert) och browserverktyget är eget.
Ingen originalbild, inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/drainstest.mjs` 6/6 mot publicens geometri, npm test/build och en egen före/efter-browser
(gata, lock, galler, Karpvägen, gård) med +1 draw, +2564 trianglar, 0 texturer, 0 program, noll fel och externa anrop,
lagring bevarad. [Egna bilder, kontroller och kostnad](verification/319/README.md).
## Mossa och alger lågt på skuggiga norrväggar, #320

Granskade originalkällor `bc054abc034562001ed0de5d932b70cc141d8529` (implementation), `c609309103089f6a955ae1d34c0724c686d63f8c`
(dämpad ton, mörkare fogar) ([original #2122](https://github.com/solwation/lunden-3d-apartment/issues/2122)) och
`8ca2cde5d27f889246e1935f285c75660151d240` ([original #2134](https://github.com/solwation/lunden-3d-apartment/issues/2134):
JS-tvillingens bilinjära brus). Överfört: byteidentisk `src/shademoss.js`, ett eget `SHADE_MOSS`-block i `src/config.js`
direkt efter `RENDER_SURFACE` och konsumentraderna i `exterior.js` (Hus L:s tegel, `bump`-fogar; putsen ≥ 6 m får ingen)
och `surroundings.js` (Å-husen A/B/C:s tegelfasader och vita puts, socklarna, stödmurarnas tegel och parktrappan).
Publicens anrop motsvarade originalets bas utan #2123:s `snowCap`, så kedjan är tegel #293 / puts #311 → mossa; publiken har
ingen `lampwash`. Telefonprofilen får varken attribut eller variant, som i originalet. Alla originalets konsumenter finns i
publiken. Node-testet är originalets funktionsnivåtest; browserverktyget är eget. Ingen originalbild, ändringslogg,
inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/shademosstest.mjs` 7/7, npm test/build och en egen före/efter/telefon-browser i den
riktiga appen (Hus L nära och från gatan, Hus A/B/C:s norrsidor, dag) med samma meshantal, draws, trianglar och texturer,
+4 program, medelton per vy inom 1,4 %, ingen mossa på telefon och noll fel/externa anrop.
[Egna bilder, kontroller och kostnad](verification/320/README.md).
## Nedfallna höstlöv på marken, #317

Granskade originalkällor `9113aa3a517a0e78c03d4f282fb8c8ee84ac469b` och `44bc8ad827cec2fd8357c7d22e9b80258ddd5f94`
([original #2105](https://github.com/solwation/lunden-3d-apartment/issues/2105)) samt mobilvarianten
`dd9088d0fa549807b0c706afd64acb08ce216d96` ([original #2118](https://github.com/solwation/lunden-3d-apartment/issues/2118)).
Överfört: byteidentisk `src/leaflitter.js` i #2118:s version (`litterAmount`, `litterColors`, `bakeLitterDensity`,
`LeafLitter`, `litterGLSL`, `leafLitter(m, kind, mask, lite = lowMemory)`), ett eget `LEAF_LITTER`-block i `src/config.js`
direkt efter `STREET_WEAR` (originalets värden utom `minLevel`) och konsumentraderna. Publiken saknar #2099:s blöta mark
(`wetground.js`, endast original), så lövlagret kedjas direkt och sist på publikens egna markmaterial med unika
programnycklar (`…|litter2105-<kind>`, på mobil `-lite`): gräsmattorna (`grass.js`, utan originalets flodbäddsmask som
publiken saknar), asfalten (`asphaltsurface.js`, efter #294:s ballast och #316:s slitage), gruset (`gravelsurface.js`, #312),
den exponerade uteplatsplattan (`pavingsurface.js` med `snow`, #296; portikens skyddade platta lämnas), gårdens plattor och
tegel (`courtyard.js`), parkens icke-grusgångar (`riverpark.js`), bakgrundernas gångytor (`sitebackdrop.js`), trottoarer/gångar
(`surroundings.js` `walkingPaving`) och gatans kantsten, lagningar, övergångsställe och kullersten (`street.js`). Gatans
instansierade trottoarlöv glesnar med samma månadsandel (interfolierade ytor). `main.js` registrerar `LeafLitter` med
`aoTrees` och vägarnas `samples` före `?month=`-säsongen; publikens årstider styr månaden (utan `?month=` är det sommar och
inget ritas). Publiken har inga kvalitetsnivåer, så skrivbord ritar alltid lövformerna och mobil bara medeltonen (#2118).
Ej tillämpligt: originalets `wetground.js`-kedja och regnvyn, kvalitetsknappen `leafLitter`, flodbäddens `grassBed`-mask,
`surroundings.js` `sitePaving` (publikens motsvarighet är `walkingPaving`, patchad), ändringslogg. Node-testet är eget på
funktionsnivå (originalets test med publikens konsumenter i stället för `wetGround`, plus #2118:s mobilkontroller); tidigare
tester (`streetweartest`, `gravelsurfacetest`) godtar nu det nya nyckelsuffixet resp. omslaget. Ingen originalbild, inredning,
avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/leaflittertest.mjs` 5/5, npm test/build och en egen före/efter-browser i den riktiga
appen (gård, park, gata; juli, september, oktober, november, januari). [Egna bilder, kontroller och kostnad](verification/317/README.md).
## Tunt snölager på smala uppåtvända ytor, #321

Granskade originalkällor `0b2eb36bf2ebed1f7f1af25509dd06e6e1bdedc0` (implementation) och
`cd6fd95564bbae119cca12f42cfc931ac50bbf57` (testernas `unwrapSnowCap`) ([original #2123](https://github.com/solwation/lunden-3d-apartment/issues/2123);
publicerat resultat `3ada9d9c`). Överfört: byteidentisk `src/snowcap.js` (`snowCap`, `snowCapAmount`, `snowCapOn`,
`snowCapUniform`, `snowCapGLSL`, `snowCapColor`; en delad `uSnowCap` via `registerSeasonal`, 1 under `SEASON.snowMonths`),
ett eget `SNOW_CAP`-block i `src/config.js` direkt efter `SHADE_MOSS` (originalets värden) och konsumentraderna:
`exterior.js` (Hus L:s tegel, puts, pilastrar, fascia/rectRing-kappning/murkrön/fönsterbleck, loftgångs- och terrassräcken),
`surroundings.js` (Å-husen A/B/C:s tegelfasader, vita puts, loggiaräcken, husbokstäverna, ljus plåt; lådmurarnas tegel,
räcken och spjälor), `courtyard.js` (bänkarnas trä, metall, pergolan) och `busstop.js` (bänken). Kedjan följer publikens
befintliga steg: räckesmetall #309, bänkträ #313, puts #311 och mossa #320 (snön sist, så ett mossigt krön blir vitt);
publiken har ingen `lampwash`. Telefonregeln som originalet: på `lowMemory` får bara material med eget kompileringssteg
(räcken, bänkar) locket, inget nytt program för ett vanligt material. Alla originalets konsumenter finns i publiken.
`tools/snowcaptest.mjs` är originalets funktionsnivåtest; `railmetaltest`/`rendersurfacetest` läser igenom `snowCap(...)`
med originalets hjälpare (`shademosstest` hade den redan från #320). Browserverktyget är eget. Ingen originalbild,
ändringslogg, inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/snowcaptest.mjs` 5/5 (plus railmetal 3/3, rendersurface 6/6, shademoss 7/7,
benchwood 4/4), npm test/build och en egen före/efter-browser i den riktiga appen i januari och juli (Hus L:s gata och tak,
Hus A, gårdens bänkar) plus en telefonprobe. [Egna bilder, kontroller och kostnad](verification/321/README.md).

## Levande utekatter, #322

Granskade originalkällor `6bbfb282` (pälsshader, svansrörelse, öron, tvätt, stretch; samma innehåll som arbetsrevisionen
`f42b53ee`) och verifieringscommit `238e0946` ([original #2125](https://github.com/solwation/lunden-3d-apartment/issues/2125)).
Överfört: byteidentiska `src/catlife.js` (`TailMotion`, `sitChoice`, `groomKind`, `flankLick`, `stretchPose`, `earTwitch`,
`moodOf`, `seedOf`) och `src/catfur.js` (strandklumpar och Kajiya-Kay-glans, begränsad vertexändring registrerad i
`vertexcompile.js`), originalets `CAT_LIFE`-block oförändrat i ett eget block direkt efter `OUTDOOR_CATS` i `src/config.js`, och
konsumentrader i publikens egna moduler: `catpuppet.js` (`initLife`, `groom`, `sitLook`, `live`, `TAIL_WRAP`, stretchen i
`pose`), `outdoorcats.js` (pälsshadern på det delade kattmaterialet, sittval på publikens egen absoluta klocka, sovande katt
med svansen runt sig, stretch de sista 2,4 s av en lång markvila) och `outdoorcatbrain.js` (`restDone`, motsvarar originalets
`restTimes`). Publikens kattrigg slås ihop på CPU:n till en draw per katt med ett delat material, så svansböjen görs på CPU:n
med `bendPoint` (shaderns tvilling, längs rörets `uv.x`) i stället för per-material-uniformen `uCatTail` (som står på 0).
Ej tillämpligt: originalets inomhuskatt (`cat.js`/`CatSpawner`), öron mot dörrar, besökare, fiskpinne och leksak (publikens katter
är passiv miljö; öronen bara rycker), smygande/hukande mot byte (publikens katter har inget bytesläge), sphynx-styrka,
`bestiaryimages.js`, ändringslogg. Publikens färger, LOD, ritavstånd och lagring är oförändrade. Ingen originalbild,
inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/catlifetest.mjs` 7/7 (originalets rena tester, publikens rigg, vilklocka och passivitet),
npm test/build och en egen före/efter-bildsekvens i den riktiga appen. [Egna bilder, kontroller och kostnad](verification/322/README.md).
## Gräsändernas kroppsspråk och V-kölvatten, #323

Granskad originalkälla `1f71fe84802961ddf8a0fee28860ba084ad5651d` med README-uppdelningen `361ad4fe8fc2b27ee8d318c9f401063b9a9cf8a2`
([original #2126](https://github.com/solwation/lunden-3d-apartment/issues/2126)).
Överfört: `src/duckmotion.js` (`DuckActivity`, `duckPose`, `wakeVertices`, `wakeVertexCount`, `envelope`, `blankPose`) med
oförändrade funktionskroppar och endast huvudkommentaren anpassad; ett eget `DUCK_MOTION`-block i `src/config.js` direkt efter
`DUCKS` (originalets värden plus `takeoff.height: 3`, originalets `DUCKS.maxFeedHeight`, som publiken saknar); `hold` i
`DuckBrain.update` (pausar vandring på stället); i publikens `src/ducks.js` en egen seedad beteendeström per fågel, kroppsnivåns
pose (framåtryck, rullning, lyft, tippning runt en vattenlinjepunkt) på publikens procedurala modell, uppflygning när spelaren
springer mot en and (> 2,2 m/s inom 2,6 m, 25 s nedkylning) och en delad transparent kölvattenbatch (112 hörn, 96 trianglar)
som klipps mot den ritade strandkanten via `waterYAt`. Avvikelse: `forceSinglePass: true` på kölvattnets DoubleSide-material, så att
det kostar ett draw i stället för två. DuckKiss (#244) har företräde och ger exakt neutral pose.
Ej tillämpligt: originalets riggade GLB, mixer och benposer (nacke/huvud/stjärt/vingar, `flap`-klippet) – publikens änder är en
procedural mesh utan ben, så huvudnicken och putsningens nackvridning syns inte (putsning blir en vila på stället) och
uppflygningen saknar vingslag; bröd/matning, `lured`/`eating` (inerta här), ätrörelse, belöningar, ljud och ändringslogg.
Publikens vatten (#280/#303) är orört: kölvattnet är en egen mesh. Ingen originalbild, inredning, avatar, gameplay, lagring,
tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node tools/duckmotiontest.mjs` 7/7, `node tools/duckambienttest.mjs` 3/3, npm test/build och en egen
före/efter-browser i den riktiga appen med matchad simsekvens och påtvingade beteenden.
[Egna bilder, kontroller och kostnad](verification/323/README.md).

## Ponnyernas sekundärrörelse, #324

Granskad originalkälla `09d773af91396f626dfed510fbca122b9fcc2abb` (verifieringsposten `b040a13c`;
[original #2127](https://github.com/solwation/lunden-3d-apartment/issues/2127)). Överfört: `src/ponymotion.js` (originalets
modul; funktionskropparna byteidentiska, bara filhuvudets kommentar neutraliserad: inga riggade ben, ingen klappning, ingen
väderkoppling), ett eget `PONY_MOTION`-block i `src/config.js` direkt före `PADDOCK` (originalets värden) och konsumentrader i
publikens `src/paddock.js`: rörelsetillstånd per ponny, `driftPony` (originalets långsamma betessteg, staket-/stamkontrollerat),
benfart efter stegfart, `stepPonyMotion` med `ponyWind(siteWind, …)` (publikens fasta bris från #315) och flugmånader via
`registerSeasonal`/`seasonState` samt `?paddockrain`. Publikens ponnyer är ett instansierat nät med vertexshader i stället för
originalets riggade GLB, så rörelsen läggs i befintliga kanaler: kroppens rullning i instansmatrisen (vintertäcket #103 delar
den och följer med), svansens bas-led (vind, gungning, flugslag) adderas till `aAnim.w`, flugornas öronläggning till
`aAnim2.x`, och manen/pannluggen (accenthåret i del 1 och 2) förskjuts av de tidigare oanvända `aAnim2.zw` i samma program.
Ej tillämpligt: originalets benbens-/knä-/hovoffset för det vilande bakbenet, oberoende öronvridning, tuggande huvudnick och
käkmalning (publikens befintliga betande halsgung behålls), hudryckningen (`uPonyTwitch`), `patchPonyMotion` på det riggade
materialet, nätverksföljaren (#1644), klappning/ljud/hjärtan, namn och ändringslogg. Publikens färger, mått, ritavstånd,
gräsmask och lagringsnamn är oförändrade. Ingen originalbild, inredning, avatar, gameplay, tjänst, Cloudflare eller
originalhistoria importeras.

Egen verifiering: `node --test tools/ponymotiontest.mjs` 9/9 (originalets sex funktionstester plus tre för publikens riktiga
`Paddock`: rullning i delad instansmatris, begränsade och vinddrivna kanaler, betessteg innanför staketet med huvudet nere,
shaderns hårrad), npm test/build och en egen före/efter-bildsekvens i den riktiga appen. [Egna bilder, kontroller och kostnad](verification/324/README.md).

## Trädens artformer, #327

Granskad originalkälla `184b4fa73163e01ff3000867311904a13f3490dc` (README-uppdelningen `23913353` gäller bara originalets
README; [original #2131](https://github.com/solwation/lunden-3d-apartment/issues/2131)). Överfört: `src/treeform.js`
byteidentiskt (arter per position, kronlober, lutning/vridning/storleksspridning, grenordningar `trunkLayout`/`farTrunkLayout`,
`trunkTriangles` och världsskelettet `treeSkeleton`), originalets `TREE_FORM`-block i `src/config.js` direkt efter `FOLIAGE`
(originalets värden, alla *guess*) och de förenklade `FOLIAGE.trunk`-fälten, samt konsumentraderna i publikens `src/foliage.js`
(`trunkGeometry(far, kind)` byggd från layouten, en geometri per barktyp) och `src/surroundings.js` `trees()` (`placeForm` för
stora, vanliga, unga och björkträd samt parkens desktop-utfyllnad; de gamla vinklade grenunderinstanserna utgår eftersom den
delade stamgeometrin nu bär grenarna; den gamla slumpströmmens dragningar behålls så att alla senare slumpplaceringar står kvar).
`treeForms` exporteras från `surroundings.js` (fot, art, barktyp, stammatris) för en senare klättring (#328) men har ännu ingen
konsument. Publikens trädpositioner, årstidsfärger (#305), vind (#315), LOD-zoner (#284), bladbatcher och mobilprofil
(`lowMemory`: färre lober och grenar) är oförändrade. Ej tillämpligt: originalets ändringslogg, `tools/foliagetest.html`
(saknas i publiken), originalets bilder och browserverktyg (egna i stället). Ingen originalbild, inredning, avatar, gameplay,
lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/treeformtest.mjs` 6/6 (originalets funktionstester), `tools/barksurfacetest.mjs` och
`tools/lodtest.mjs` gröna, npm test/build och en egen före/efter-browser i den riktiga appen (sommar/vinter, nära/fjärran).
[Egna bilder, kontroller och kostnad](verification/327/README.md).
## Åfiskarnas stim, lä och ytvak, #326

Granskad originalkälla `ef43316d16f16196f9ee826325713866b7641b47` ([original #2130](https://github.com/solwation/lunden-3d-apartment/issues/2130)).
Överfört: `src/riverfishschool.js` (`schoolsOf`, `coverFrame`, `holdAt`, `takeAt`, `schoolContext`, `placeAt`, `presentAt`,
`takeRings`, `moveRing`) med oförändrade funktionskroppar och endast filhuvudets kommentar neutraliserad; originalets
`RIVER_FISH_SCHOOL`-värden i ett eget block direkt efter `RIVER_FISH` i `src/config.js`; konsumentrader i publikens egen
`src/riverfish.js` (ritad plats via `presentAt` med `settle`-uppföljning, ytvakens ringar i samma ringbatch som nu rymmer
`count × 5`, en uppgångs ringar flyttade dit fisken ritades, `schoolStep`, `state().school`), ett `cover` på publikens
`RiverLilies` (näckrosbladen, bara när bladen finns) och en rad i `main.js` som kopplar `ambientFish.flora = riverLilies`.
`shown[i].x/y/z` behåller den seedade platsen. Ej tillämpligt: originalets stenar som lä (publikens å har bara näckrosblad;
`minStone` och `depth.stone` är oanvända), delade rum/synk, metspö, fångstkontroll, harpun, matnings-/skrämsellagret
(`riverfishfeed.js`), dykarvyn, ljud och ändringslogg. Publikens vatten (#280/#303), färger, mått, ritavstånd och lagringsnamn
är oförändrade. Ingen originalbild, inredning, avatar, gameplay, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/riverfishschooltest.mjs` 7/7 (originalets fem funktionstester plus publikens
näckroslä och `RiverFish`-konsumenten), npm test/build och en egen före/efter-browser i den riktiga appen
(`tools/riverfishschool326browser.cjs`). [Egna bilder, kontroller och kostnad](verification/326/README.md).

## Ekorrarnas svans, ätande, grävande och spanande, #325

Granskad originalkälla `e5784ceb6b0141283ea179fe691aed2c7d4f7c12` ([original #2128](https://github.com/solwation/lunden-3d-apartment/issues/2128)).
Överfört: `src/squirrellife.js` (`squirrelSeason`, `seasonLife`, `tailWave`, `scanHead`, `eatPaws`, `TAIL_JOINTS`) med byteidentiska
funktionskroppar och endast filhuvudet anpassat; originalets `SQUIRREL_LIFE`-block (utan `eatNut`) i ett eget block direkt efter
`SQUIRREL_SURFACE` i `src/config.js`, utökat med publika `ground` (fyndchans och pauslängder från originalets `SQUIRRELS.eat` och
`cache.bury`/`cache.dig`) och `morph` (morfreferensvinkel, armsving, tassar mot bröstet, smulans storlek/färg); den fluffigare svansen
(bredare `SQUIRREL_SURFACE.tail.profile`, `fringe`/`locks` och originalets fransrad i `tailSurface`). I publikens `squirrelbrain.js`
blev markpauserna `scan`, `eat`, `bury` och `dig` (originalets pose: sitter upp / nosen ned och krafsar) rena animationspauser som
månaden (`env.month()` från `registerSeasonal`) styr via `seasonLife`; ingenting lagras, tappas eller hittas, och en nära besökare
skrämmer upp ekorren från alla pauser som förut. Publikens ekorre har inga ben, så `squirrelmodel.js` gör originalets ledoffset till
relativa morfmål på samma sammanslagna mesh: sex svansleder (pitch), en jämn och en rampad sidosväng (minsta-kvadrat-anpassning av
`tailWave`s yaw), huvudets pitch, framtassarna mot munnen och en liten smula mellan tassarna (en nollstor klump i vila). `squirrels.js`
(`poseLife`) mappar `tailWave`/`scanHead`/`eatPaws` dit och lyfter kroppen med `rise` som originalet.
Ej tillämpligt: nötfältet, gömmor, `back`, `hasNut`/nötter att plocka, `squirrelsync` (WIRE-posten, inget nät här), riggens benåterställning
och `nutInPaws`, nötens vridning (`spin`), svansens spetsled (ingen punkt efter den på publikens mittlinje), bestiariets `modelVersion`,
klättring (#2132), ljud, namn, ändringslogg. Publikens färger, kroppsmått, LOD, ritavstånd och lagring är oförändrade. Ingen
originalbild, inredning, avatar, gameplay, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/squirrellifetest.mjs` 8/8 (originalets rena tester plus publikens hjärna per årstid, morfmålen,
svansmappningen och den riktiga `Squirrels`-värden), `tools/squirrelambienttest.mjs` 2/2, npm test/build och en egen före/efter i den
riktiga appen. [Egna bilder, kontroller och kostnad](verification/325/README.md).
## Bladkortens uttoning från kanten, #331

Granskad originalkälla `48c80e0e6b590f0824f370974f11fe8cccccc1a7` ([original #2133](https://github.com/solwation/lunden-3d-apartment/issues/2133)).
Överfört: `LEAF_GRAZE_GLSL` och JS-spegeln `leafGrazeFade` i `src/foliage.js` med oförändrade kroppar, insatta före
`alphatest_fragment` i `makeLeafMaterial` (programnyckel `foliage-leaves-v1` → `v2`), samt `FOLIAGE.graze`
(`cos: [0.1, 0.34]`, `near: [18, 30]`, originalets värden, *guess*) i `src/config.js`. Publikens `makeLeafMaterial` var
identisk med originalets bas (`48c80e0e^`) utom kommentarer, så samma rader gäller. Uttoningen sitter därmed i alla
bladfärgmaterial (delat, LOD nära/fjärran, vind) men inte i skuggdjupmaterialen; fragmentsteget är bara fragment (nativ
vertexkompilering). `near[1]` 30 m = publikens `FOLIAGE.lod.startPhone`, så LOD-överlämningen är orörd även på mobil.
Publikens vind (#315), LOD (#284), årstidsfärger (#305), trädformer (#327) och mobilprofil är oförändrade. Ej tillämpligt:
originalets ändringslogg, bilder (även diagnosbilden med anisotropi/mipmaps) och browserverktyg (egna i stället). Ingen
originalbild, inredning, avatar, gameplay, lagring, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/leafgrazetest.mjs` 4/4 (originalets funktionstester), `treeformtest`, `lodtest`,
`sitewindtest` och `barksurfacetest` gröna, npm test/build och en egen före/efter-browser i den riktiga appen
(`tools/leafgraze331browser.cjs`). [Egna bilder, kontroller och kostnad](verification/331/README.md).

## Ekorrarna klättrar i trädens stammar och grenar, #328

Granskad originalkälla `8a89f610be761e5baf9ae7eb7a98c4ce1c881b5b` ([original #2132](https://github.com/solwation/lunden-3d-apartment/issues/2132)).
Överfört: `src/squirrelclimb.js` byteidentiskt (`section`, `sectionReach`, `climbFrame`, `trunkAt`, `limbAt`, `limbFor`, `perchF`,
`climbRoute`, `crownRoute`, `pathOf`, `pathAt`, `climbPose`, `bestHop`, `reachOf`, `swayWeight`); originalets `SQUIRREL_CLIMB`-värden
(*guess*) i ett eget block direkt efter `SQUIRREL_LIFE` i `src/config.js`; publikens `treeform.js` (#327) är identisk med originalets
vid källrevisionen. Konsumentrader i publikens egna moduler: `squirrelhabitat.js` bygger varje ekorrträds klätterram från
`treeForms` (`climbFrameOf`, telefonens stamlayout via `lowMemory`; ramen släpps om fotringen runt den ritade stammen inte är torr
mark utanför vägen, så trädurvalet är oförändrat) och länkar språng med en ny ren `linkTrees` i `squirrelbrain.js` (originalets
`canHop`: inom `leapRange` och, mellan två ramträd, grenpunkter inom 2,6 m). I publikens kompakta hjärna: `perchPoint`/`footPoint`,
`enterPerch` på en gren, `hopVia`, `moveInCrown`, `startLimb`, `startHop`, `startUp`/`startDown` längs `climbRoute` (ned omvänd,
huvudet först), `followPath` och tillstånden `limb` och grenhopp med originalets kroppar (`this.p.speed` → `this.spec.speed`); den gamla
klättringen utan ram fick originalets mage-mot-barken-yaw. Där originalets `act()` väljer mellan flera mål väljer publikens sittande
ekorre som förut språng (`leapChance`) eller annars, med `stay`-chansen, en tur i samma krona före klättringen ned. `squirrels.js`:
ingen hoppstuds upprätt på stammen, höftoffseten följer pitch så kroppen ligger an mot barken, kronans vindsvaj (`siteWindOffset`)
ute på en gren; `main.js` skickar `forms: treeForms`.
Ej tillämpligt: `squirrelsync.js`/WIRE-posten (inget nät här), originalets ledade rigg och `climb`-klipp (publikens morfmodell har
inga ben; upprätt pose via gruppens pitch), katternas bytesregel (publikens katter jagar inte), nötter, gömmor, matning, ljud,
ändringslogg och originalets bilder/browserverktyg (egna i stället). De södra lundträden (`southTreeFeet`) finns inte i `treeForms`
och behåller den gamla klättringen. Publikens färger, kroppsmått, LOD, ritavstånd och lagringsnamn är oförändrade. Ingen originalbild,
inredning, avatar, gameplay, tjänst, Cloudflare eller originalhistoria importeras.

Egen verifiering: `node --test tools/squirrelclimbtest.mjs` 6/6 (originalets fem funktionstester anpassade till publikens hjärna plus
publikens konsumenter), `squirrellifetest` 8/8, `squirrelambienttest` 2/2, `treeformtest` 6/6, npm test/build och en egen
före/efter-browser i den riktiga appen (`tools/squirrelclimb328browser.mjs`). [Egna bilder, kontroller och kostnad](verification/328/README.md).

## Andparens väg runt strandkanten, #366

Källrevision [4c7180d2c6efb0cbb0f6fda1f06d40cd2f2bf719](https://github.com/solwation/lunden-3d-apartment/commit/4c7180d2c6efb0cbb0f6fda1f06d40cd2f2bf719), [original #2941](https://github.com/solwation/lunden-3d-apartment/issues/2941).
Gräsänderna provar diagonala steg och sidsteg när strandkanten blockerar vägen. Den publika promenadens egna par,
terränggränser, steglängder, modeller och nattviloplatser används. [Bilder och kontroller](verification/366/README.md).

## Djupare fiskar syns svagare i Höje å, #367

Källrevision [`e4a5fa57d930324c6bfbd4bf364b90bd053dcc99`](https://github.com/solwation/lunden-3d-apartment/commit/e4a5fa57d930324c6bfbd4bf364b90bd053dcc99), [original #2967](https://github.com/solwation/lunden-3d-apartment/issues/2967).
Överfört: djupstyrd färgton och opacitet per fisk i den befintliga instansbatchen. Den publika promenadens egna fiskmodeller, färger, klocka, simning och ytringar används.
[Strandbilder och verifiering](verification/367/README.md).

## Tystare blåst, #396

Källrevision [`002724608`](https://github.com/solwation/lunden-3d-apartment/commit/002724608), [original #3560](https://github.com/solwation/lunden-3d-apartment/issues/3560).
Överfört: de lägre nivåerna och de bredare filtren i `WIND_SOUND` samt provet att inget filter kan vina. Den publika ljudgrafen,
byarna och väggdämpningen är oförändrade.

## Änder, ekorrar, fiskar och ponnyer från Realism Foundry 3D, #397

Källor i originalet: änder [`b3b9a9a17`](https://github.com/solwation/lunden-3d-apartment/commit/b3b9a9a17) och
[`def1afc67`](https://github.com/solwation/lunden-3d-apartment/commit/def1afc67) ([#3554](https://github.com/solwation/lunden-3d-apartment/issues/3554)),
ekorrar [`a0c3fe5d5`](https://github.com/solwation/lunden-3d-apartment/commit/a0c3fe5d5) ([#3553](https://github.com/solwation/lunden-3d-apartment/issues/3553)),
fiskar [`b34d9753d`](https://github.com/solwation/lunden-3d-apartment/commit/b34d9753d) ([#3556](https://github.com/solwation/lunden-3d-apartment/issues/3556)),
ponnyer [`b7016a9ae`](https://github.com/solwation/lunden-3d-apartment/commit/b7016a9ae) ([#3558](https://github.com/solwation/lunden-3d-apartment/issues/3558)).
Modellerna är Foundry v0.40.1, `8a2ab8d7049b875eac4cbdc79bf25e74c9345533`: modulerna `duck`, `squirrel`, `fish` och `pony` med deras beroenden
i `src/realism-foundry-3d/`.

Överfört: `src/duckfigure.js`, `src/squirrelmodel.js`, `src/riverfishmodel.js` och `src/ponymodel.js`, som väljer utseende och mått och översätter de
publika djurens beteende till Foundrys leder och rörelser. Platser, tider, vind, viktskifte, vinterandedräkt, regn- och vinterskydd är de publika som förut.
Ponnyernas nos för andedräkten är nu huvudledens egen.

Borttaget här: de gamla modellerna och deras ytor (`duckmodel.js`, `riverfishsurface.js`, `ponyblanket.js`, `DUCK_SURFACE`, `SQUIRREL_SURFACE`,
`RIVER_FISH_SURFACE`, `FISH_ANATOMY`, `PONY_SURFACE`, `PADDOCK.blanket`) och de prov och webbläsarskript som bara mätte dem.

Inte överfört: matning, klapp, hjärtan, poäng, fiske och samling, ponnyernas namn och ljud samt delat läge mellan besökare.
Måsar, kråkfåglar och småfåglar (original #3555) finns inte i den publika versionen och är inte aktuella.
[Bilder och mätvärden](verification/397/README.md).

## Utekatterna från Realism Foundry 3D, #399

Källor i originalet: [`a70779dfa`](https://github.com/solwation/lunden-3d-apartment/commit/a70779dfa),
[`4001d4ffd`](https://github.com/solwation/lunden-3d-apartment/commit/4001d4ffd) och
[`def1afc67`](https://github.com/solwation/lunden-3d-apartment/commit/def1afc67) ([#3552](https://github.com/solwation/lunden-3d-apartment/issues/3552)).
Modellen är Foundry v0.40.1, `8a2ab8d7049b875eac4cbdc79bf25e74c9345533`, modulen `cat`.

Överfört: `src/catfigure.js` (kroppen görs några millisekunder i taget när någon kommer nära, två detaljnivåer, rörelserna), dockans vanor i `src/catpuppet.js`
och nos- och väggkontakten i `src/catcontact.js`. Kattens modul läser en TypeScript-fil som en webbläsare inte kan ladda direkt, så
`tools/build-foundry.mjs` buntar den till `src/foundry-cat.js`. Resor, slingor, tider, nosmöten och avstånd är de publika som förut.

Publikt val: de tolv katterna har var sin av Foundrys vanliga pälsar (`fur` i `OUTDOOR_CATS`), och nedför en vägg klättrar katten baklänges med magen mot teglet.

Borttaget här: den gamla kroppen, `src/catfur.js`, `src/catsurface.js`, `CAT_SURFACE`, `CAT_LIFE.fur` och de skript som bara mätte dem.

Inte överfört: klapp, matning, att bära katten, raser, namn, ljud, kattkort, smygande på byten och övergången till en vanlig inomhuskatt.
[Bilder och mätvärden](verification/399/README.md).
