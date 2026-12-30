# Terreinlijst bekijken

De medewerkers op het terrein zien 's ochtends in één lijst wat er vandaag weggaat en wat er terugkomt.

## Opbouw

| Deel | Per regel |
| --- | --- |
| Gaat vandaag weg | Machine, nummer, klant, telefoonnummer |
| Komt vandaag terug | Machine, nummer, klant, telefoonnummer |
| Te laat | Hetzelfde, met de afgesproken terugbrengdag |

Welke afspraken waar staan, volgt uit de [bedrijfsregels](../product/business-rules.md#terreinlijst).

## Verloop

1. De medewerker opent de lijst, op een telefoon of op de computer.
2. Bovenaan staat de dag van vandaag, voluit geschreven.
3. De medewerker zet klaar wat weggaat en weet wat er terugkomt.
4. Henk legt een terugkomst vast bij [afspraken](./view-reservations.md).

## Regels

- De lijst is om te lezen. In versie 1 vinkt het terrein zelf niets af.
- Een machine die vandaag wordt opgehaald én teruggebracht, staat in beide delen.
- Moet een machine weg die nog niet terug is of nog in keuring staat, dan staat dat bij de regel. Anders zet iemand een machine klaar die er niet is.
- De lijst is te printen, zonder navigatie.

## Wat kan misgaan

| Situatie | Gedrag |
| --- | --- |
| Niets te doen in een deel | "Vandaag gaat er niets weg" of "Vandaag komt er niets terug" |
| Het is weekend | Melding dat het terrein dicht is. Te late machines blijven zichtbaar |
| De machine is vandaag al terug | De regel blijft staan met "Terug" |

## Acceptatiecriteria

- [ ] Een afspraak met ophaaldag vandaag staat bij "Gaat vandaag weg".
- [ ] Een afspraak met terugbrengdag vandaag staat bij "Komt vandaag terug".
- [ ] Een machine die te laat is, staat elke dag op de lijst tot de terugkomst is vastgelegd.
- [ ] Een afgezegde afspraak staat niet op de lijst.
- [ ] Een machine die weg moet maar nog niet beschikbaar is, heeft een waarschuwing.
- [ ] De lijst is zonder horizontaal scrollen te lezen op een scherm van 360 px breed.
