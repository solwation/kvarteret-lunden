# Grafikminne vid återbesök (#385)

## Metod

Samma lokala bygge med och utan frigöring (`?noidlegpu`) i en mobilprofil med iPhone-identitet
och pekskärm. Datorprofilen körde utan flaggor. Chromium med SwiftShader, 852 × 393,
pixeltäthet 1, 15 juni kl. 10 UTC. Rutten gick från gatan via gården och köket till garaget,
där kameran stod stilla i 24 sekunder innan den återvände i omvänd ordning.
Testverktyget läste en pixel per bildruta så att programvarurenderarens kö inte växte
och utlöste skyddet för pausade flikar. Appens tidsgränser var oförändrade.

En gång per sekund kontrolleras vilka resurser som fortfarande används. Efter 12 sekunder
töms statiska hörnbuffertar på minst 2 048 byte som har kvar en kopia i arbetsminnet.
Efter 20 sekunder släpps texturer vars bild finns kvar. Vid nästa användning laddas de
upp i samma bildruta. Värdena nedan avser summerad storlek på observerade WebGL-buffertar
och antal texturer enligt Three. Testet mäter inte totalt grafikminne eller kraschrisk
på en fysisk telefon.

## Upprepa

Kör `npm ci`, `node --test tools/idlegputest.mjs`, `npm run build` och
`python3 -m http.server 8385 -b 127.0.0.1 --directory dist`. Kör sedan
`node tools/idlegpu385browser.cjs http://127.0.0.1:8385 artifacts/385` i ett annat
terminalfönster med Playwrights Chromium installerat. Profilerna körs i följd.

## Återbesök

Mobilen frigjorde 5 141 388 byte (9,8 %) i 115 buffertar. I köket hade 81 av dem laddats
upp igen, på gården 113 och ute på gatan alla 115. Minneshanteraren släppte 22 texturer.
Vid ruttslutet hade 20 av dessa åter ett giltigt WebGL-objekt enligt `gl.isTexture`.
Antalet som Three redovisar totalt kan också minska när andra texturer släpps.

På mobilen gav köket och gården byte för byte identiska JPEG-bilder före och efter besöket
i garaget. Garagets rörelsestyrda belysning hinner tändas under väntan.

| Plats | Första besöket | Återbesöket |
| --- | --- | --- |
| Köket | ![Kök före](mobile-home.jpg) | ![Kök efter](mobile-back.jpg) |
| Gården | ![Gård före](mobile-yard.jpg) | ![Gård efter](mobile-yardBack.jpg) |

Även mellan mobilprofilerna var följande JPEG-filer byte för byte identiska.

| Kontrollpunkt | Frigöring av | Frigöring på |
| --- | --- | --- |
| Efter väntan i garaget | [Garage](baseline-idle.jpg) | [Garage](mobile-idle.jpg) |
| Kök | [Kök](baseline-back.jpg) | [Kök](mobile-back.jpg) |
| Gård | [Gård](baseline-yardBack.jpg) | [Gård](mobile-yardBack.jpg) |
| Gata | [Gata](baseline-areaBack.jpg) | [Gata](mobile-areaBack.jpg) |

## Resurser

Antalet byte vid ankomst till garaget varierade mellan sidladdningarna. Jämför därför
förändringen under väntan inom respektive körning. Varje mätvärde anger byte och antal texturer.

| Profil och mätfil | Ankomst till garaget | Efter väntan | Åter på gatan |
| --- | ---: | ---: | ---: |
| [Mobil utan frigöring](baseline.json) | 53 008 040 / 89 | 53 008 040 / 89 | 53 008 040 / 89 |
| [Mobil](mobile.json) | 52 236 872 / 89 | 47 095 484 / 66 | 52 236 872 / 86 |
| [Dator](desktop.json) | 83 030 562 / 102 | 83 030 562 / 102 | 83 030 562 / 102 |

På dator var den nya funktionen avstängd hela tiden. Se återbesöken i
[köket](desktop-back.jpg) och på [gården](desktop-yardBack.jpg).
Alla tre profilerna gick igenom utan rapporterade sidfel, WebGL-fel,
förlorad grafikkontext eller externa anrop.
