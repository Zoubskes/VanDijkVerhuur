# Afspraak afzeggen

Een klant ziet ervan af. De machine moet meteen weer vrij zijn, maar de afspraak blijft bewaard.

## Verloop

1. Henk zoekt de afspraak op en kiest "Afzeggen".
2. Een venster toont klant, machine en dagen en vraagt om bevestiging.
3. Henk bevestigt.
4. De afspraak krijgt de stand "Afgezegd" en de machine is vrij voor die dagen.

## Regels

- Afzeggen kan tot en met de ophaaldag en niet na terugkomst. Zie [bedrijfsregels](../product/business-rules.md#afzeggen).
- We bewaren het moment van afzeggen. Klant, dagen en bedrag blijven ongewijzigd.
- Afzeggen is definitief. Bedenkt de klant zich, dan maakt Henk een nieuwe afspraak. De machine kan intussen vergeven zijn.
- De server controleert of afzeggen mag, ook als de knop niet zichtbaar was.

## Wat kan misgaan

| Situatie | Gedrag |
| --- | --- |
| De ophaaldag is voorbij | Afzeggen kan niet meer. Henk legt een terugkomst vast |
| De afspraak is intussen al afgezegd | Melding dat de afspraak al was afgezegd. Het eerste moment blijft staan |
| De machine is al terug | Afzeggen wordt geweigerd |
| Per ongeluk geklikt | Annuleren in het venster verandert niets |

## Acceptatiecriteria

- [x] Na afzeggen kan een andere klant dezelfde machine op dezelfde dagen krijgen.
- [x] De afgezegde afspraak blijft zichtbaar met klant, dagen en bedrag.
- [x] Afzeggen op de ophaaldag kan, de dag erna niet meer.
- [x] Afzeggen na terugkomst wordt geweigerd.
- [x] Twee keer afzeggen verandert het eerste moment van afzeggen niet.
- [x] Er gebeurt niets voordat Henk bevestigt.
