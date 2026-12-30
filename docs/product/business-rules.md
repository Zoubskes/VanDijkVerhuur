# Bedrijfsregels

Dit is de enige plek waar de regels van de verhuur zijn uitgelegd. Code, tests en andere pagina's volgen deze pagina. Regels met **aanname** wachten op antwoord van de klant, zie [open vragen](./vision-and-scope.md#open-vragen-aan-de-klant).

In de voorbeelden is maandag 4 januari 2027 de eerste werkdag van de week.

## Openingsdagen

- Een werkdag is maandag tot en met vrijdag. Feestdagen tellen als werkdag (**aanname**).
- In het weekend wordt niets opgehaald of teruggebracht.
- De terugbrengdag ligt op of na de ophaaldag. Een nieuwe afspraak begint vandaag of later.

## Bezetting

Een machine is bezet van de ophaaldag **tot en met de keuringsdag**. De keuringsdag is de eerste werkdag na terugkomst.

| Terug op | Keuring op | Weer mee vanaf |
| --- | --- | --- |
| Dinsdag 5 januari | Woensdag 6 januari | Donderdag 7 januari |
| Vrijdag 8 januari | Maandag 11 januari | Dinsdag 12 januari |

Twee afspraken botsen als hun bezette periodes minstens één dag delen. De keuringsdag van de **nieuwe** afspraak telt dus ook mee: een afspraak die dinsdag eindigt, botst met een bestaande afspraak die woensdag begint.

Bij een botsing toont het scherm de bedrijfsnaam en de dagen van de afspraak die in de weg zit. De nieuwe afspraak wordt niet opgeslagen.

## Prijs

Het bedrag is de dagprijs keer het aantal te betalen dagen.

- Te betalen zijn de werkdagen vanaf de ophaaldag tot de terugbrengdag. De terugbrengdag zelf telt niet mee (**aanname**).
- Het minimum is één dag (**aanname**).
- Weekenddagen zijn gratis.

| Machine van 90 euro | Betaalde dagen | Prijs |
| --- | --- | --- |
| Maandag tot donderdag | Maandag, dinsdag, woensdag | 270 euro |
| Vrijdag tot dinsdag | Vrijdag, maandag | 180 euro |
| Woensdag, zelfde dag terug | Woensdag | 90 euro |

De dagprijs en het totaal worden vastgelegd bij de afspraak. Een latere prijsverhoging verandert bestaande afspraken niet. Een eerdere of latere terugkomst ook niet (**aanname**).

## Afzeggen

- De machine is meteen weer vrij voor de afgesproken dagen.
- De afspraak blijft zichtbaar als afgezegd. We verwijderen nooit een afspraak.
- Afzeggen kan tot en met de ophaaldag (**aanname**), en niet meer na terugkomst.

## Terugkomst

- We leggen de dag vast waarop de machine **echt** terug was, naast de afgesproken dag.
- Die dag is een werkdag, ligt niet vóór de ophaaldag en niet in de toekomst.
- De keuringsdag wordt opnieuw berekend vanaf de echte dag.
- Raakt die keuring de volgende afspraak, dan leggen we de terugkomst toch vast en tonen we een waarschuwing (**aanname**).

Is een machine te laat en nog niet terug, dan blijft hij bezet tot en met de eerstvolgende werkdag na vandaag. Eerder kan de keuring niet klaar zijn.

## Status van vandaag

De status volgt uit de afspraken en wordt niet opgeslagen. Een opgeslagen status klopt niet meer zodra de dag verandert.

```mermaid
flowchart TD
    start[Machine] --> out{Opgehaald en<br/>nog niet terug?}
    out -->|ja| rented[Verhuurd]
    out -->|nee| inspection{Terug, en keuringsdag<br/>is vandaag of later?}
    inspection -->|ja| checking[In keuring]
    inspection -->|nee| available[Vrij]
```

- "Opgehaald" betekent: de ophaaldag is vandaag of eerder en de afspraak is niet afgezegd. De klant vraagt niet om ophalen apart af te vinken.
- Een machine die te laat is, blijft verhuurd.
- Op de dag van terugkomst staat een machine al op "in keuring", want hij kan nog niet mee.
- Vrij gaat alleen over vandaag. Morgen kan er een afspraak staan.

## Terreinlijst

| Deel | Inhoud |
| --- | --- |
| Gaat vandaag weg | Afspraken met ophaaldag vandaag |
| Komt vandaag terug | Afspraken met terugbrengdag vandaag |
| Te laat | Afspraken met een eerdere terugbrengdag, nog niet terug |

Afgezegde afspraken staan er niet op. Te late machines blijven staan, anders verdwijnen ze uit beeld. Moet een machine vandaag weg terwijl hij nog niet terug is of in keuring staat, dan toont de lijst een waarschuwing.
