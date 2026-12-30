# Terugkomst vastleggen

Een machine is terug. Henk vinkt dat af met de dag waarop hij echt terug was, want dat is niet altijd de afgesproken dag.

## Verloop

1. Henk zoekt de afspraak op en kiest "Terug".
2. Een venster toont klant, machine en de afgesproken dag. De dag van vandaag staat ingevuld.
3. Henk past de dag aan als de machine eerder terugkwam, en slaat op.
4. De keuringsdag wordt opnieuw berekend. De machine staat op "in keuring" of is weer vrij.

## Voorbeelden

Afgesproken terugbrengdag is woensdag 6 januari 2027.

| Echt terug op | Keuring op | Gevolg |
| --- | --- | --- |
| Dinsdag 5 januari | Woensdag 6 januari | Een dag eerder weer beschikbaar |
| Woensdag 6 januari | Donderdag 7 januari | Zoals gepland |
| Vrijdag 8 januari | Maandag 11 januari | Kan de volgende afspraak raken |

## Regels

- De geldige dagen staan bij de [bedrijfsregels](../product/business-rules.md#terugkomst). Is het vandaag weekend, dan staat de laatste werkdag ingevuld.
- De afgesproken dag en het afgesproken bedrag blijven staan.
- Raakt de nieuwe keuringsdag een volgende afspraak, dan wordt de terugkomst toch opgeslagen. Henk ziet welke klant hij moet bellen: bedrijfsnaam, telefoonnummer en ophaaldag.
- Een vastgelegde terugkomst corrigeren zit niet in versie 1. Het venster toont de gegevens daarom duidelijk vóór het opslaan.

## Wat kan misgaan

| Situatie | Gedrag |
| --- | --- |
| Dag in de toekomst, in het weekend of vóór de ophaaldag | Fout bij het veld |
| De afspraak is afgezegd of nog niet begonnen | Vastleggen wordt geweigerd |
| De terugkomst is al vastgelegd | Melding, de eerste dag blijft staan |
| De volgende klant komt in de knel | Terugkomst opgeslagen, met waarschuwing |

## Acceptatiecriteria

- [x] De echte dag staat naast de afgesproken dag. Beide blijven zichtbaar.
- [x] De keuringsdag is de eerste werkdag na de echte dag.
- [x] Na een vroege terugkomst is de machine eerder te verhuren.
- [x] Een late terugkomst wordt opgeslagen, ook als de volgende afspraak al is begonnen.
- [x] Raakt de keuring de volgende afspraak, dan toont de waarschuwing klant, telefoonnummer en ophaaldag.
- [x] Het afgesproken bedrag verandert niet.
- [x] Elke ongeldige dag geeft een fout en verandert niets.
