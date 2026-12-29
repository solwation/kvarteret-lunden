# Grafik på iPhone och iPad (#380)

Bygg dbd3daf och den ändrade promenaden var för sig med `npm run build`.
Servera deras dist-kataloger lokalt, exempelvis på port 8380 och 8381.
Kör med Playwright och Chromium installerade.

```sh
node tools/graphics380browser.cjs http://127.0.0.1:8380 http://127.0.0.1:8381 /tmp/proof380
```

Provet kördes i delar med sista argumentet phone-before, phone-after, desktop-before
respektive desktop-after. Chromium med SwiftShader, 852 × 393 CSS-pixlar, fast tid
15 juni kl. 10 UTC. Kameran står en meter från badrumsspegeln. Bilderna visar
WebGL-ytan direkt efter rendering. visible.jpg visar hela sidan efter omladdning.

| Profil | Skärmyta | Kantutjämning | MSAA-sampel i spegeln | Spegelns sida | Använt utsnitt |
|---|---|---|---:|---:|---|
| iPhone före | 1065 × 491 | på | 4 | 512 | 195 × 345 |
| iPhone efter | 1065 × 491 | av | 0 | 512 | 195 × 345 |
| iPhone efter automatisk omladdning | 852 × 393 | av | 0 | 128 | 73 × 128 |
| Dator före och efter | 1278 × 589 | på | 4 | 1024 | 234 × 414 |

I de avkodade datorbilderna skiljer sig 601 av 752 742 pixlar, högst 5 av 255
per färgkanal. Samma kameravinkel och bildinställningar i båda fallen.

Provet använder WEBGL_lose_context. Första återställningen ska ladda om sidan
och behålla position och riktning. Andra gången inom en minut ska användaren få
välja omladdning. Fast klocka gör att även långsam mjukvarurendering testar spärren.
Tidernas gränser och iPadOS med datoridentifiering testas i tools/graphics380.test.mjs.

Det här mäter grafikinställningar i en emulerad profil. Hur mycket minne Safari
faktiskt använder och om en fysisk enhet tappar grafiken i normal drift är okänt.

## Första vändningen

Lägg till `turn` efter phone-before eller phone-after för att vrida kameran
180 grader och tillbaka i stället för att bryta grafiken. Båda byggena hade
119 grafikprogram i alla tre vyerna och 180, 286 respektive 180 ritanrop.
Inga WebGL-avbrott eller sidfel registrerades. Skuggkartor var avstängda
i båda byggena. Provet mäter inte bildfrekvens.
