# Machines bekijken

Henk ziet alle machines met hun status van vandaag, zodat hij een klant direct kan vertellen wat er vrij is.

## Wat staat er per machine?

| Gegeven | Toelichting |
| --- | --- |
| Naam | Bijvoorbeeld "Minigraver 1,8 ton" |
| Nummer | Uniek per machine |
| Dagprijs | In euro's |
| Status | Vrij, verhuurd of in keuring, volgens de [statusregels](../product/business-rules.md#status-van-vandaag) |
| Bij wie en tot wanneer | Alleen als de machine verhuurd of in keuring is |

## Verloop

1. Henk opent de applicatie. Dit is de startpagina.
2. Hij zoekt op naam of nummer, of filtert op status.
3. Hij start vanaf een machine een [nieuwe afspraak](./create-reservation.md). De machine staat dan al ingevuld.

## Regels

- De lijst is gesorteerd op naam en daarna op nummer.
- Zoekterm en filter staan in de URL, zodat ze na verversen blijven staan.
- Een afspraak maken kan ook bij een machine die nu niet vrij is, want de klant kan hem voor later willen.
- Een machine die te laat is, toont "Verhuurd" met de tekst "te laat".

## Wat kan misgaan

| Situatie | Gedrag |
| --- | --- |
| Niets gevonden | Uitleg met een knop om zoekterm en filter te wissen |
| De pagina staat open sinds gisteren | De status kan verouderd zijn. Bij het opslaan controleert de server altijd opnieuw |

## Acceptatiecriteria

- [ ] Elke machine toont naam, nummer, dagprijs en precies één status.
- [ ] Een machine met een lopende afspraak is verhuurd, met klant en terugbrengdag.
- [ ] Een machine die vandaag terugkwam, is in keuring.
- [ ] Een machine is op zijn keuringsdag in keuring en de dag erna vrij.
- [ ] Een machine die te laat is, blijft verhuurd en is herkenbaar als te laat.
- [ ] Een afgezegde of toekomstige afspraak verandert de status van vandaag niet.
- [ ] Zoeken vindt een machine op een deel van de naam of het nummer.
- [ ] Filter en zoekterm blijven staan na verversen.
- [ ] Het aantal databasequery's groeit niet mee met het aantal machines.
