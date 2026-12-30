# Visie en scope

Van Dijk Verhuur verhuurt ongeveer veertig bouwmachines, zoals hoogwerkers, minigravers en trilplaten. De planning staat in Excel. Daardoor stonden er vorige week twee klanten voor dezelfde hoogwerker.

De applicatie heeft één belangrijkste belofte: **een machine kan nooit aan twee klanten tegelijk worden toegezegd.** Alles wat we bouwen ondersteunt die belofte of maakt het telefoongesprek met de klant sneller.

## Gebruikers

| Gebruiker | Situatie | Wat de applicatie moet bieden |
| --- | --- | --- |
| Henk, planning | Heeft een klant aan de telefoon | Direct zien of de machine vrij is, wat het kost en wie hem anders heeft |
| Medewerker op het terrein | Begint 's ochtends aan het werk | Eén lijst met wat er weggaat en terugkomt |

De huurder gebruikt de applicatie niet zelf.

## Versie 1

| Onderdeel | Inhoud |
| --- | --- |
| Machineoverzicht | Naam, nummer, dagprijs en status vandaag: vrij, verhuurd of in keuring |
| Terrein en planbord | De machines getekend in hun vak, en drie weken planning met balken per klant |
| Afspraak maken | Machine, ophaaldag, terugbrengdag, bedrijfsnaam en telefoonnummer, met een kalender die bezette dagen toont |
| Prijs vooraf | Het bedrag staat in beeld vóór het opslaan |
| Bezet | Tonen welke klant de machine heeft en op welke dagen |
| Afspraken bekijken | Alle afspraken terugvinden, ook afgezegde |
| Afzeggen | Machine komt vrij, afspraak blijft zichtbaar |
| Terugkomst | Afvinken met de dag waarop de machine echt terug was |
| Terreinlijst | Wat gaat er vandaag weg en wat komt er terug |

De regels staan in de [bedrijfsregels](./business-rules.md), het verloop per scherm in de [use cases](../use-cases/index.md).

## Volgorde bij tijdgebrek

De opdracht vraagt een werkende eerste versie, geen compleet product. Loopt het uit, dan vervalt het onderste onderdeel als eerste.

1. Afspraak maken, zonder dubbele verhuur
2. Prijs vooraf
3. Machineoverzicht met status
4. Afspraken bekijken, afzeggen en terugkomst
5. Terreinlijst
6. Kalender en planbord
7. Getekend terrein en beweging

De klant vroeg niet om de laatste twee. Ze maken de planning sneller te lezen, maar gaan nooit vóór een werkende regel.

## Buiten versie 1

| Onderdeel | Waarom later |
| --- | --- |
| Login | Niet gevraagd voor de eerste versie. **Verplicht vóór echt gebruik**, want er staan klantgegevens in |
| Klantenbestand | Bedrijfsnaam en telefoonnummer bij de afspraak zijn genoeg om te starten |
| Alternatieve machine voorstellen | Henk doet dit nu zelf op basis van het overzicht |
| Machines beheren op het scherm | De machines komen in versie 1 uit voorbeelddata |
| Afspraak of terugkomst wijzigen | Niet gevraagd. Een geplande afspraak kan Henk afzeggen en opnieuw vastleggen |
| Feestdagen | De klant noemt alleen het weekend |
| Facturen | Niet gevraagd |

De interface is alleen in het Nederlands.

## Kwaliteitseisen

| Eis | Norm |
| --- | --- |
| Betrouwbaar | Ook twee gelijktijdige aanvragen leveren nooit een dubbele verhuur op |
| Duidelijk | Een foutmelding vertelt wat er mis is en wat Henk kan doen |
| Toegankelijk | Volledig met toetsenbord te bedienen. Kleur is nooit de enige aanduiding |
| Schermen | Planning bruikbaar op een laptop, terreinlijst ook op een telefoon |
| Privacy | Alleen bedrijfsnaam en telefoonnummer. Die komen niet in de log |

## Open vragen aan de klant

Tot er antwoord is, bouwen we met de aanname. Een aanname is geen besluit van de klant.

| Vraag | Aanname |
| --- | --- |
| Telt de dag van terugkomst mee in de prijs? "Tot en met" betekent van maandag tot donderdag 360 euro, het voorbeeld noemt 270 euro | Telt niet mee, zoals in het voorbeeld |
| Wat kost een machine die dezelfde dag terugkomt? | Eén dagprijs |
| Verandert de prijs als een machine eerder of later terugkomt? | Nee, de afgesproken prijs blijft staan |
| Wat als een machine te laat is en de volgende klant al gepland staat? | Terugkomst altijd kunnen vastleggen, met een waarschuwing over de volgende afspraak |
| Tot wanneer kan een klant afzeggen? | Tot en met de ophaaldag |
| Zijn feestdagen werkdagen? | Ja, alleen het weekend is dicht |
