# Bänkträ med Foundry (#383)

Referens för den publika promenaden vid `7d943c858651161cd4a6343a12694a791239863f`.
[Båda projekten använder samma material](../../upstream.md#väderbitna-bänkribbor-313).
[Foundry #9](https://github.com/solwation/realism-foundry-3d/issues/9) är den gemensamma beställningen.

## Förebilder i släpljus

| Gårdens första parkbänk | Bänken i busskuren |
|---|---|
| ![Ribbor med ådring längs sits och rygg](court.png) | ![Busshållplatsens breda sits och ryggbräda](bus.png) |

Chromium med SwiftShader, 1 200 × 600, fast sommartid 15 juni kl. 10 UTC.
Bilderna visar promenadens riktiga geometri och material i en isolerad provscen
med riktat ljus cirka 10° över horisontalplanet. Gårdsbilden använder gårdsgruppen
och hållplatsbilden dess möbelgrupp utan glas. De visar längsgående stråk i
ribborna och tydlig skillnad mellan trä och stål. Se [mätvärden](stats.json).
Hela områdets belysning och mobilens prestanda har inte mätts i detta förprov.

## Neutralt recept för agenter, katalog och studio

![Två olika brädor med samma skala på ådringen](boards.png)

Bygg en bräda på 1,00 × 0,10 × 0,04 m och en på 1,50 × 0,20 × 0,04 m.
Lägg längden på x, bredden på z och tjockleken på y. Använd brädans mitt som
origo, samma frö (1), samma matta träfärg (#b47d46) och samma belysning.
Ställ kameran rakt över brädorna med två meters bildbredd. Byt sedan axlar
och vrid en bräda för att kontrollera att mönstret följer träet.

I bilden motsvarar en meter 600 pixlar. Provet läser 240 × 36 pixlar från
mitten av varje bräda, alltså samma 400 × 60 mm utan kantzon.
Medelvärdet av den absoluta skillnaden mellan RGB-kanalerna var 0 av 255.
Den röda kanalen varierade mellan 121 och 138, så mätningen jämförde
ett faktiskt mönster. Ådringen behöll sin fysiska skala när brädan blev bredare.

## Ursprung och gräns för delning

`src/benchwood.js` infördes i `a9476b7` från [originalets #2098](https://github.com/solwation/lunden-3d-apartment/issues/2098),
revision `c96d77ed32fe3408bd244c018528d777b9eb43ce`. Samma Git-objekt,
`4b891c8ecce29db4d20c342f33665fb54cd21e5b`, verifierades i båda projekten.
[Three.js licens](../../../THIRD_PARTY_LICENSES.txt) gäller beroendet. Jag fann inget
uttryckligt MIT-medgivande för värdprojektets materialkod. Därför fick Foundry
en beskrivning av önskat beteende för en självständig implementation med syntetiska
brädor. Inga källfiler, bilder eller inställningar överfördes.

I [Foundry v0.2.0](https://github.com/solwation/realism-foundry-3d/releases/tag/v0.2.0)
ger `finishes.ts` lackerat trä med ådring längs U. Bänken behöver dessutom en
lokal ram i meter, separata långkanter och bibehållen skala när geometrier slås ihop.
I förprovet användes den tidigare lokala materialkoden.

## Utgångsläge för den lokala adaptern

- Behåll `BENCH_WOOD` och brädornas mått i värden. Ådringens koordinat
  ändras med 120 enheter per meter tvärs ribban, vilket inte innebär 120 synliga
  linjer. Längs ribban varierar den långsamt. Vädertonen är 0,28 med variation
  ±0,08, kantslitaget 0,55 inom 6 mm och ytans minsta råhet 0,86.
  Värdena är konstnärliga antaganden.
- Märk i brädans egen ram före vridning. Bevara mask 0 för omärkt geometri,
  12 byte per hörn och befintliga materialnycklar. I busskuren går `railMetal`
  före träet och `snowCap` efteråt. Anropa `rememberFragmentCompile` först när
  kedjan har granskats och hörnpositionerna förblir oförändrade.

## Upprepa lokalt

Kör med låsta beroenden och Chromium. Servern ska bara lyssna på loopback.
Använd en ledig port och en egen utdatakatalog.

```sh
node --test tools/benchwoodtest.mjs
python3 -m http.server 8383 --bind 127.0.0.1 &
server=$!
trap 'kill "$server"' EXIT
node tools/benchwood383browser.cjs http://127.0.0.1:8383 /tmp/bench-383
```

Fyra av fyra bänkprov passerade, inklusive axelriktning efter rotation,
oförändrade positioner, metallkedja och deterministiska attribut.
Webbläsarprovet registrerade inga externa anrop eller sidfel.
Även `npm test`, `npm run test:node` och `npm run build` gick igenom.

## Foundry v0.3.0 den 30 december 2026

[Ursprungsbeskrivningen](https://github.com/solwation/realism-foundry-3d/blob/v0.3.0/PROVENANCE.md)
anger självständig kod för syntetiska brädor i Foundry #9. I en ren kopia på
[den officiella utgåvan](https://github.com/solwation/realism-foundry-3d/releases/tag/v0.3.0)
(`2ff78676fdfa09a243cc5191b5d408a29d7db64e`) kördes följande med Node 24.
HOST var en absolut sökväg till promenadens separata arbetskopia.

```sh
node tools/sync.js update "$HOST" v0.3.0 timber
node tools/sync.js verify "$HOST"
node tools/sync.js check "$HOST" v0.3.0
```

Båda kontrollerna bekräftade version och SHA. [Låset](../../../src/realism-foundry-3d/foundry.lock.json)
omfattar endast `timber.js` och [licensen](../../../src/realism-foundry-3d/LICENSE).
Samma MIT-text följer med bygget i [THIRD_PARTY_LICENSES.txt](../../../THIRD_PARTY_LICENSES.txt).
Ingen koppling till något annat spel eller dess tjänster tillkom.

### Materialet i promenaden

`src/benchwood.js` använder nu Foundrys `weathered`. `BENCH_WOOD` ger
`grain` = 1/120 m mellan årsringarna, `fade` = 0,28, `wearWidth` = 0,006 m,
`wear` = 0,55 och `roughness` = 0,86 som grundvärde. Slitna ytor får lägre råhet.
För en ny lös bräda i studion kan man använda `board({length: 1, width: .1,
thickness: .04, seed: 1, shader: true, grain: 1/120, fade: .28, wear: .55,
wearWidth: .006, roughness: .86})`. För en egen geometri anger
`markBoard(g, {grain: 'z', seed: 1})` längdaxel före placering.

Promenadens egna ribbor har redan en lokal ram. Adaptern packar upp den i
vertexshadern, tar bort fröets förskjutning och ger Foundry hela bredden och
tjockleken. `vTimberBoard.x` används enbart som närvaromask i den här utgåvan.
Det bevarar 12 byte per hörn även för omärkt geometri i samma grupp.
`railMetal` ser ursprungsfärgen först. Träet får den linjära färgen inklusive
trätextur och hörnfärg, sätts till icke-metall och får sedan snö i snömånaderna.
Fem delade konstanta värden styr ytan. Ingen ny textur, geometri eller uppdatering
per bildruta krävs. Materialets kromatiska variation, ytstruktur och råhet beräknas
per bildpunkt. Riktade prov kontrollerar att hörnpositionerna förblir oförändrade
och att `rememberFragmentCompile` kan behålla mobilens gallring.

### Efterbilder med samma släpljus

| [Parkbänk](after/court.png) | [Busskur](after/bus.png) |
|---|---|
| ![Längsgående årsringar och blekta kanter](after/court.png) | ![Kvistar i ryggbrädan och mörka stålben](after/bus.png) |

![Olika bredder med samma kvist och ådring](after/boards.png)

[Eftermätningen](after/stats.json) över samma 400 × 60 mm visar 0,000116 av
255 i medelavvikelse per kanal mellan brädorna. Röd kanal varierade från 102 till
139. Kvisten ligger lika långt från mitten på båda brädorna. Jämfört med
förprovet är årsringarna tydligare och ändträet mörkare. Antal ritanrop och
trianglar i samma provscen är oförändrat för samtliga tre bilder.

### Promenaden på dator och telefon

Två lokalt byggda versioner, före `f27fe8928bc0654d384f26c545d82f1b398898f7`
(`85dae2a81f8c98df44de4e51`) och efter (`3d6bd3adc03a337e8bc658cc`).
Kör samma [kameraprov](../../../tools/bench383route.cjs) mot båda byggena
i var sin utdatakatalog. Starta servern i en egen terminal.

```sh
node --test tools/benchwoodtest.mjs tools/snowcaptest.mjs
npm test && npm run test:node && npm run build
python3 -m http.server 8384 --bind 127.0.0.1 -d dist
```

```sh
node tools/bench383route.cjs http://127.0.0.1:8384 /tmp/bankar-383
```

Chromium med SwiftShader, 15 juni kl. 10 UTC. Dator i 960 × 600 och emulerad
pekskärm i 852 × 393 med `lowmem`. Tabellen visar ritanrop, trianglar och
antal shaderprogram vid varje kamerastopp. Värdena var samma före och efter.

| Plats | Dator | Mobilprofil |
|---|---|---|
| Gård | [94 / 598 525 / 76](after/court-desktop.jpg) | [96 / 669 010 / 67](after/court-phone.jpg) |
| Pergola | [99 / 609 299 / 83](after/pergola-desktop.jpg) | [103 / 650 489 / 78](after/pergola-phone.jpg) |
| Busskur | [539 / 744 859 / 87](after/bus-desktop.jpg) | [568 / 769 694 / 82](after/bus-phone.jpg) |

Ribborna får ljusare kanter och en finare ådring. Kvistarna på busskurens
ryggstöd syns även i mobilvyn. Bordet intill pergolans bänk och stålbenen
behåller sina material. Efterprovets startskal avbröts med signal 143 under
mobilprovet. Chromium fortsatte, den lokala servern återstartades och
samtliga sex bildfiler och mätrader skrevs utan loggade sidfel.
Alla nio riktade prov, `npm test`, `npm run test:node` (109 filer) och
`npm run build` gick igenom. Snökedjan provades i Node. Bilderna visar sommar.
Den minifierade JavaScript-filen ökade med 4 664 byte före komprimering.
Ingen tidsmätning på fysisk telefon gjordes.

Vid nästa uppdatering ska shaderns infogningspunkter och tolkningen av masken
kontrolleras mot den nya modulen. Vid behov kan hela denna ändring återställas
tillsammans med den tidigare lokala shadern. Bevara senare val av andra
moduler i låsfilen enligt [agentguiden](../../../AGENTS.md#realism-foundry-3d).
