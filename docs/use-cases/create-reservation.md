# Afspraak maken

Een klant belt. Henk legt vast welke machine de klant wil en wanneer, en noemt meteen de prijs. Dit is de belangrijkste use case: hier voorkomen we dat twee klanten dezelfde machine krijgen.

## Velden

| Veld | Verplicht | Toelichting |
| --- | --- | --- |
| Machine | Ja | Naam met nummer. Vooraf ingevuld vanuit het machineoverzicht |
| Ophaaldag | Ja | Werkdag, vandaag of later |
| Terugbrengdag | Ja | Werkdag, op of na de ophaaldag |
| Bedrijfsnaam | Ja | |
| Telefoonnummer | Ja | Vrije notatie, zoals `06-12345678` of `+31 6 12345678` |

## Verloop

1. Henk kiest de machine. De kalender toont vier weken met de dagen die bezet zijn, en door wie.
2. Hij klikt de ophaaldag en de terugbrengdag aan, of typt ze in.
3. Het scherm toont direct of de machine vrij is, de prijs met het aantal betaalde dagen, en de keuringsdag.
4. Henk noemt de prijs. De klant gaat akkoord.
5. Henk vult bedrijfsnaam en telefoonnummer in en slaat op.
6. De server controleert opnieuw of de machine vrij is en legt de afspraak vast met dagprijs en totaal.
7. Henk ziet een bevestiging met machine, dagen en bedrag. De nieuwe afspraak licht op in het planbord.

### De machine is bezet

Bij stap 3 of 6 toont het scherm wie de machine heeft en op welke dagen, bijvoorbeeld:

> Deze machine is bezet door Bouwbedrijf Jansen van maandag 4 tot en met donderdag 7 januari. Vrijdag 8 januari is de keuring.

Henk past de dagen of de machine aan. De rest van de invoer blijft staan.

## Regels

- Beschikbaarheid, prijs en keuringsdag volgen de [bedrijfsregels](../product/business-rules.md).
- De server berekent de prijs, ook voor het voorbeeld. Voorbeeld en opslag gebruiken dezelfde berekening.
- De kalender laat per gekozen dag zien of die betaald, de terugbrengdag of de keuring is. Weekenden en dagen die voorbij zijn, kun je niet kiezen.
- Het voorbeeld reserveert niets. Alleen opslaan geeft zekerheid.
- Zitten er meer afspraken in de weg, dan toont het scherm de eerste op ophaaldag.
- Een afspraak wijzigen zit niet in versie 1. Henk zegt hem af en maakt een nieuwe.

## Wat kan misgaan

| Situatie | Gedrag |
| --- | --- |
| Verplicht veld leeg of alleen spaties | Fout bij het veld |
| Dag in het weekend | Fout bij het veld: "In het weekend zijn we dicht. Kies een werkdag." |
| Terugbrengdag vóór de ophaaldag | Fout bij de terugbrengdag |
| Ophaaldag in het verleden | Fout bij de ophaaldag |
| Een collega legt de machine net eerder vast | Opslaan wordt geweigerd, met de klant en dagen van die afspraak |
| Dubbel klikken op opslaan | Eén afspraak. De tweede poging botst met de eerste |
| Prijsvoorbeeld lukt niet | Melding bij de prijs. Er staat nooit een oud bedrag bij nieuwe dagen |

## Acceptatiecriteria

- [x] Een geldige afspraak wordt opgeslagen met klant, dagen, keuringsdag, dagprijs en totaal.
- [x] De kalender toont elke bezette dag van de gekozen machine, inclusief de keuring.
- [x] Dagen kiezen werkt met de kalender en met de datumvelden, en ze blijven gelijk.
- [x] De prijs staat in beeld vóór het opslaan en is gelijk aan het opgeslagen totaal.
- [x] 90 euro per dag kost van maandag tot donderdag 270 euro.
- [x] Zaterdag en zondag tellen niet mee in de prijs.
- [x] Ophalen op de keuringsdag van een andere afspraak wordt geweigerd.
- [x] Ophalen op de werkdag na de keuringsdag wordt toegestaan.
- [x] Een afspraak waarvan de keuring op de ophaaldag van een volgende valt, wordt geweigerd.
- [x] Bij een bezette machine toont de melding bedrijfsnaam en dagen.
- [x] Een machine die te laat is, kan niet worden vastgelegd tot en met de eerstvolgende werkdag na vandaag.
- [x] Twee gelijktijdige aanvragen voor dezelfde dagen leveren één afspraak op.
- [x] De database weigert een overlap, ook als de controle in de applicatie wordt overgeslagen.
- [x] Elk leeg verplicht veld en elke weekenddag geeft een fout bij het veld en geen afspraak.
- [x] Een hogere dagprijs verandert een bestaande afspraak niet.
