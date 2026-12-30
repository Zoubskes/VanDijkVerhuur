# Testen

We testen gedrag op de laag die het bepaalt. Een test hoort te falen wanneer het gedrag breekt, en niet wanneer alleen de implementatie verandert.

::: info Status
Het fundament is getest. De verplichte gevallen hieronder volgen per feature in fase 6 van de [roadmap](../product/roadmap.md).
:::

## Soorten tests

| Soort | Bewijst | Gereedschap |
| --- | --- | --- |
| Unit | Werkdagen en prijs, zonder database | PHPUnit |
| Integratie | Query's, repositories en de overlapregel op PostgreSQL | PHPUnit |
| Feature | Een route van verzoek tot response en opslag | PHPUnit met Inertia-assertions |
| Types | Props en componenten passen bij elkaar | TypeScript en Larastan |

PHPUnit zit al in de starterkit. Geautomatiseerde component- en browsertests vallen buiten versie 1. Het scherm controleren we met de hand, ook met het toetsenbord.

## Verplichte gevallen

Maandag is 4 januari 2027. De regels zelf staan bij de [bedrijfsregels](../product/business-rules.md).

| Situatie | Verwacht |
| --- | --- |
| Terug op dinsdag 5 januari, nieuwe klant op woensdag 6 januari | Geweigerd, met klant en dagen |
| Terug op dinsdag 5 januari, nieuwe klant op donderdag 7 januari | Toegestaan |
| Terug op vrijdag 8 januari, nieuwe klant op maandag 11 januari | Geweigerd vanwege de keuring |
| Terug op vrijdag 8 januari, nieuwe klant op dinsdag 12 januari | Toegestaan |
| Keuring van de nieuwe afspraak valt op de ophaaldag van een bestaande | Geweigerd |
| Overlap rechtstreeks in de database opslaan | Geweigerd door de database |
| Ophalen of terugbrengen in het weekend | Fout bij het veld |
| Zonder bedrijfsnaam of telefoonnummer | Fout bij het veld |
| 90 euro per dag, maandag tot donderdag | 270 euro |
| 90 euro per dag, vrijdag tot dinsdag | 180 euro |
| 90 euro per dag, dezelfde dag terug | 90 euro |
| Dagprijs stijgt na de afspraak | Afgesproken bedrag blijft gelijk |
| Afgezegde afspraak | Machine vrij, afspraak nog zichtbaar |
| Later terug dan afgesproken | Keuringsdag schuift mee, ook als de volgende afspraak al begint |
| Afzeggen op de ophaaldag, en een dag later | Eerst toegestaan, daarna geweigerd |
| Te laat en nog niet terug | Machine blijft verhuurd en staat op de terreinlijst |

## Schrijven

- Beschrijf gedrag in het Engels: `test_it_rejects_a_pickup_on_the_inspection_day`.
- Volg Arrange, Act, Assert en test één gedrag per test.
- Zet de datum vast met `$this->travelTo(...)`. Een test mag niet afhangen van de dag waarop hij draait.
- Gebruik factories en verzonnen gegevens. Zet alleen waarden neer die voor de test betekenis hebben.
- Tests draaien op een eigen PostgreSQL-database, nooit op de database met voorbeelddata.

## Controles

```powershell
docker compose up -d --wait
npm run build
php artisan test
php vendor\bin\pint --test
php vendor\bin\phpstan analyse --memory-limit=1G
npm run check
npm run types:check
```

`npm run build` gaat vooraf, omdat die de getypeerde routes maakt en de paginatest de build nodig heeft. `npm run check` controleert opmaak en codefouten in de frontend. `npm run check:fix` en `php vendor\bin\pint` herstellen wat automatisch kan.

Draai tijdens het bouwen de tests van het onderdeel. Draai alles vóór een demo.
