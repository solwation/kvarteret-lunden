# Utekatterna från Realism Foundry 3D, #399

Foundry v0.40.1 (`8a2ab8d7049b875eac4cbdc79bf25e74c9345533`). Före = `67f405e`. `tools/animals397browser.cjs` kör den riktiga appen med samma klocka
och kamera i båda versionerna. Kostnaden är bilden med katterna minus bilden utan dem. Dator och telefonläge ger samma värden.

| Vy | Ritanrop före → efter | Trianglar före → efter |
|---|---|---|
| En katt inom 7 m (sitter, går, sover, klättrar) | 1 → 2 | 2 728 → 17 124 |
| Två katter som hälsar | 2 → 4 | 5 456 → 34 248 |
| En katt på 12 m avstånd | 1 → 1 | 2 728 → 3 900 |

Hela bilden är 290 000–690 000 trianglar i vyerna. Oftast syns ingen eller en katt åt gången.

- `*-rest.jpg`: sitter, går, sover. `*-contact.jpg`: klättrar, hälsar, på avstånd. Före till vänster, efter till höger.
- Nosarna hålls 12 mm isär mellan sina mittpunkter och tassarna 5 mm från teglet (`tools/outdoorcats-check.mjs`).
- "Telefon" är appens telefonläge i samma Chromium med programvaruritning. Ingen fysisk telefon är provad och ingen bildhastighet är mätt.
