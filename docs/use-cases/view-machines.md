# Machines bekijken

Henk ziet alle machines met hun status van vandaag en wie ze de komende weken heeft. Zo kan hij een klant direct vertellen wat er vrij is.

## Terrein

Elke machine heeft een eigen vak met naam en nummer.

| Status | In het vak |
| --- | --- |
| Vrij | De machine |
| In keuring | De machine met het label "Keuring" |
| Verhuurd | Leeg, met de klant |
| Te laat | Leeg, met "Te laat bij" en de klant |

De titel noemt het aantal vrije machines. Daaronder staat wat er vandaag weggaat, terugkomt en te laat is.

## Planbord

Het planbord toont drie weken, vanaf de maandag van deze week.

| Gegeven | Toelichting |
| --- | --- |
| Naam, nummer, dagprijs en status | Per machine, volgens de [statusregels](../product/business-rules.md#status-van-vandaag) |
| Balk per afspraak | Van ophaaldag tot en met keuringsdag, met de klant |
| Balk bij te laat | Loopt door tot en met vandaag |

Afgezegde afspraken staan er niet op.

## Verloop

1. Henk opent de applicatie. Dit is de startpagina.
2. Hij zoekt op naam of nummer, filtert op status of bladert een week verder.
3. Hij klikt op een vak of op een lege dag en begint een [nieuwe afspraak](./create-reservation.md). Machine en eventueel ophaaldag staan dan ingevuld.
4. Hij klikt op een balk en ziet de afspraak, met de acties die op dat moment mogen.

## Regels

- Machines staan op naam en daarna op nummer.
- Zoekterm, filter en eerste week staan in de URL, zodat ze na verversen blijven staan.
- Boeken kan ook bij een machine die nu niet vrij is, want de klant kan hem voor later willen.
- Klikken op een dag is een snelkoppeling. Met het toetsenbord begint een afspraak via het vak of de knop "Nieuwe afspraak".

## Wat kan misgaan

| Situatie | Gedrag |
| --- | --- |
| Niets gevonden | Uitleg met een knop om zoekterm en filter te wissen |
| Klik op het weekend of een dag die voorbij is | Er gebeurt niets |
| De pagina staat open sinds gisteren | De status kan verouderd zijn. Bij het opslaan controleert de server altijd opnieuw |

## Acceptatiecriteria

- [ ] Elke machine toont naam, nummer, dagprijs en precies één status.
- [ ] Een machine met een lopende afspraak is verhuurd, met klant en terugbrengdag.
- [ ] Een machine die vandaag terugkwam, is in keuring.
- [ ] Een machine is op zijn keuringsdag in keuring en de dag erna vrij.
- [ ] Een machine die te laat is, blijft verhuurd en is herkenbaar als te laat.
- [ ] Een afgezegde of toekomstige afspraak verandert de status van vandaag niet.
- [ ] Het planbord toont elke niet-afgezegde afspraak die in de drie weken valt, ook als die eerder begon.
- [ ] Een klik op een lege werkdag opent het formulier met die machine en ophaaldag.
- [ ] Zoeken vindt een machine op een deel van de naam of het nummer.
- [ ] Zoekterm, filter en week blijven staan na verversen.
- [ ] Het aantal databasequery's groeit niet mee met het aantal machines of afspraken.
