# Bänkträ före Foundry (#383)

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
Den här referensen använder fortfarande värdens kod. Ingen modul är importerad.

## Lokal adapter och nästa prov

- Behåll `BENCH_WOOD` och brädornas mått i värden. Ådringens koordinat
  ändras med 120 enheter per meter tvärs ribban, vilket inte innebär 120 synliga
  linjer. Längs ribban varierar den långsamt. Vädertonen är 0,28 med variation
  ±0,08, kantslitaget 0,55 inom 6 mm och ytans minsta råhet 0,86.
  Värdena är konstnärliga antaganden.
- Märk i brädans egen ram före vridning. Bevara mask 0 för omärkt geometri,
  12 byte per hörn och befintliga materialnycklar. I busskuren går `railMetal`
  före träet och `snowCap` efteråt. Anropa `rememberFragmentCompile` först när
  kedjan har granskats och hörnpositionerna förblir oförändrade.
- När den stabila modulen finns, följ [agentguiden](../../../AGENTS.md#realism-foundry-3d).
  Kontrollera ursprung och modulval, kör sync och verifiera låset. Jämför bilder
  och värden mot denna referens i en separat katalog. Kontrollera även gård,
  pergola och busskur i promenaden på dator och telefon, inklusive snö, färgrymd,
  sömmar, materialkostnad och frigöring av resurser.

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
