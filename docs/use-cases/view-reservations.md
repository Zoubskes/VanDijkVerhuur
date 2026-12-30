# Afspraken bekijken

Henk zoekt een afspraak op, bijvoorbeeld als een klant terugbelt. Afgezegde afspraken blijven zichtbaar, zodat hij later kan zien dat er een afspraak was.

## Wat staat er per afspraak?

| Gegeven | Toelichting |
| --- | --- |
| Machine | Naam en nummer |
| Klant | Bedrijfsnaam en telefoonnummer |
| Dagen | Ophaaldag en terugbrengdag |
| Teruggekomen op | Alleen als de machine terug is |
| Totaal | Het afgesproken bedrag |
| Stand | Zie hieronder |

## Stand van een afspraak

De stand volgt uit de gegevens en wordt niet opgeslagen. De eerste regel die klopt, geldt.

| Stand | Wanneer |
| --- | --- |
| Afgezegd | De afspraak is afgezegd |
| Terug | De echte terugkomst is vastgelegd |
| Te laat | De terugbrengdag is voorbij en de machine is nog niet terug |
| Loopt | De ophaaldag is vandaag of eerder |
| Gepland | De ophaaldag ligt in de toekomst |

## Verloop

1. Henk opent de afspraken en zoekt op bedrijfsnaam, telefoonnummer of machine.
2. Hij filtert eventueel op stand.
3. Vanaf een afspraak kan hij [afzeggen](./cancel-reservation.md) of de [terugkomst vastleggen](./register-return.md). Hij ziet alleen acties die op dat moment mogen.

## Regels

- De nieuwste ophaaldag staat bovenaan.
- De lijst toont een vast aantal afspraken per pagina, want hij groeit elke dag.
- Zoekterm, filter en pagina staan in de URL.

## Wat kan misgaan

| Situatie | Gedrag |
| --- | --- |
| Nog geen afspraken | Uitleg met een knop om een afspraak te maken |
| Niets gevonden | Uitleg met een knop om zoekterm en filter te wissen |

## Acceptatiecriteria

- [x] Elke afspraak toont machine, klant, dagen, totaal en precies één stand.
- [x] Een afgezegde afspraak staat in de lijst, met alle oorspronkelijke gegevens.
- [x] Zoeken vindt een afspraak op een deel van de bedrijfsnaam of het telefoonnummer.
- [x] Een afspraak toont alleen de acties die zijn toegestaan.
- [x] Zoekterm, filter en pagina blijven staan na verversen.
