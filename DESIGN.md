# Design

Zo ziet de verhuurplanning eruit. Dit bestand is leidend voor elke pagina en elk component. Het [prototype](https://claude.ai/artifact/WwJMZM6fKcQefysr291D98) laat alles in werking zien, met verzonnen gegevens. De bron staat in `docs/design/prototype.html`.

## Idee

**Je kijkt uit over het terrein.** Elke machine heeft een eigen parkeervak. Staat hij er, dan kan hij mee. Is het vak leeg, dan staat er wie hem heeft. Zo begrijp je de planning voordat je iets hebt gelezen.

Daarna gaat het om snelheid: Henk heeft een klant aan de telefoon. De prijs, of het woord "Bezet", is daarom het grootste op het scherm.

## Kleur

| Token | Waarde | Gebruik |
| --- | --- | --- |
| `petrol` | `#0b4a55` | Hoofdkleur: paginakop, actieve keuze, verhuurd |
| `deep` | `#0a2e35` | Achtergrond van de terreinlijst |
| `asphalt` | `#12393f` | De grond onder de machines |
| `sky` | `#4fb0ab` | Horizon, gepland, "Komt terug" |
| `mist` | `#e4f0ee` | Rustig vlak achter planbord en kalender |
| `yellow` | `#ffc914` | Machines, belangrijkste actie, prijs, vandaag, betaalde dag |
| `inspection` | `#ff9b4a` | Keuringsdag op planbord en kalender |
| `finished` | `#c5d3d2` | Afgeronde afspraak op het planbord |
| `today` | `#fff3c4` | Kolom van vandaag op het planbord |
| `ink` | `#0c2226` | Tekst |
| `muted` | `#4a6166` | Ondersteunende tekst |
| `edge` | `#76898c` | Randen van velden |
| `hair` | `#d3dedd` | Lijnen tussen rijen en dagen |

### Tonen

Een toon heeft een betekenis en wordt nooit als versiering gebruikt. Er staat altijd tekst bij.

| Toon | Tekst | Vlak | Betekent in de verhuur |
| --- | --- | --- | --- |
| `success` | `#0f5f3a` | `#d3f1de` | Vrij, terug, opgeslagen |
| `info` | `#0b4a55` | `#cfe9ea` | Verhuurd, loopt |
| `warning` | `#7d3a00` | `#ffe0c2` | In keuring, let op |
| `danger` | `#a8171b` | `#ffdcd8` | Te laat, bezet, fout |
| `neutral` | `#40565a` | `#e5ebea` | Gepland, afgezegd |

Gemeten contrast: tekst op wit 16,5, op geel 10,7 en op `sky` 6,4. Wit op `petrol` 9,9 en op de lucht achter de inleiding minstens 5,0. Ondersteunende tekst op `mist` 5,6. De tonen halen minstens 5,9 en veldranden 3,7. De ondergrens is 4,5 voor tekst en 3 voor randen.

`yellow`, `mist` en `danger` hebben een `-hover`-variant. `danger-field` (`#fff5f4`) is de achtergrond van een veld met een fout.

Er is geen donkere weergave in versie 1.

## Typografie

| Rol | Lettertype | Gewicht | Grootte |
| --- | --- | --- | --- |
| Prijs op het boekscherm | Big Shoulders Display | 900 | 84 tot 168 px |
| Titel van het terrein | Big Shoulders Display | 900 | 52 tot 138 px |
| `h1` | Big Shoulders Display | 900 | 46 tot 104 px |
| `h2` | Big Shoulders Display | 900 | 32 tot 48 px |
| `h3`, namen en bedragen in een lijst | Big Shoulders Display | 800 tot 900 | 20 tot 25 px |
| Lopende tekst, velden, knoppen | Instrument Sans | 400 tot 700 | 16 tot 17 px |
| Ondersteunende tekst | Instrument Sans | 400 | Minstens 13 px |

In de applicatie hosten we de lettertypes zelf. Koppen en knoppen zijn gewone zinnen, niet in hoofdletters.

## Tekeningen

Elke soort machine heeft één tekening in SVG: hoogwerker, schaarlift, minigraver, trilplaat, knikmops, trilstamper, betonmolen en aggregaat.

- Ze passen in een vlak van 200 bij 170 en staan met hun wielen op dezelfde lijn. Zo staan ze altijd op de grond.
- Geel is de romp, donkergeel de schaduw, lichtgeel de bovenrand. Donker is voor banden, motor en bak.
- Een tekening is versiering en verborgen voor schermlezers. De naam staat er altijd bij.
- Een grotere machine van dezelfde soort is op het terrein groter getekend.

## Vorm en ruimte

- De inhoud is maximaal 1320 px breed, met minstens 16 px zijmarge. Kleurvlakken lopen door tot de rand.
- Knoppen en velden hebben een hoek van 13 px, vlakken 22 tot 28 px, een status 8 px.
- Alleen de zwevende kopbalk heeft een schaduw.
- Knoppen en velden zijn minstens 46 px hoog.
- Focus is een gele lijn met een donkere rand, zodat hij op elke achtergrond zichtbaar is.

## Schermen

| Scherm | Opbouw |
| --- | --- |
| Machines | Het terrein met het aantal vrije machines als titel. Daaronder het planbord van drie weken |
| Nieuwe afspraak | Links de machine groot in beeld met de prijs eronder. Rechts formulier en kalender. Bij een botsing staat er "Bezet" met klant en dagen |
| Afspraken | Lijst met tekening, klant, dagen en bedrag. Afgezegde afspraken zijn grijs maar leesbaar |
| Terreinlijst | De datum als titel. Te laat bovenaan, daaronder geel voor "Gaat weg" en `sky` voor "Komt terug" |

"Nieuwe afspraak" staat altijd rechts in de kopbalk. Op een telefoon schuiven terrein en planbord opzij en wordt elke afspraak een blokje. Bij het printen van de terreinlijst vallen kopbalk en kleurvlakken weg.

## Betekenis van een dag

| Dag | Planbord | Kalender |
| --- | --- | --- |
| Betaald | | Geel |
| Terugbrengdag | | Omlijnd |
| Keuring | Oranje met een K | Oranje |
| Dicht | Gearceerd | Gearceerd |
| Bezet door een ander | Balk met klant: `petrol` loopt, `sky` gepland, grijs terug, rood te laat | Lichtrood met klant |
| Botsing met je keuze | | Donkerrood |

## Beweging

- Machines rijden bij het openen hun vak in en balken groeien vanaf links. Dat duurt ongeveer een halve seconde.
- Armen van machines bewegen langzaam. Een nieuwe afspraak licht drie keer op in het planbord.
- Beweging houdt niemand op: alles is meteen leesbaar en aanklikbaar.
- Bij `prefers-reduced-motion` staat alles stil.

## Toon

Je en jij, korte zinnen en de woorden die Henk zelf gebruikt. Een melding zegt wat er is en wat hij kan doen: "Bel Rioolservice Zuid. Zij zouden deze machine woensdag ophalen, maar dan is de keuring nog niet klaar."
