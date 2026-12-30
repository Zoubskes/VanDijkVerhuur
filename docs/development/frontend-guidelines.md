# Frontendrichtlijnen

Regels voor React en TypeScript. Alles wat je ziet of bedient komt uit de [generieke componenten](./components.md). Kleur, typografie en schermen staan bij [Design](../design/index.md).

## Waar hoort code?

| Map | Bevat | Mag gebruiken |
| --- | --- | --- |
| `resources/js/pages/` | Props en samenstelling van een pagina | Alles hieronder |
| `resources/js/layouts/` | Navigatie en vaste omlijsting | `features`, `components/ui` |
| `resources/js/features/<onderwerp>/` | Componenten die de verhuur kennen | `components/ui`, `lib` |
| `resources/js/components/ui/` | Generieke componenten | Elkaar, `lib` |
| `resources/js/lib/` | Kleine functies, zoals datum en geld tonen | Alleen elkaar |

Een laag gebruikt nooit iets van een laag erboven.

## TypeScript

- `strict` staat aan. Gebruik geen `any`.
- Elke pagina heeft een eigen props-type dat overeenkomt met de data van de server.
- Maak een veld alleen optioneel als de server het echt kan weglaten. Gebruik anders `null`.

## State

| Gegeven | Eigenaar |
| --- | --- |
| Machines, afspraken, status en prijs | Server, via Inertia |
| Zoekterm en filter | URL |
| Formulierinvoer | Inertia `useForm` |
| Open venster | De component zelf |

Bereken afgeleide waarden tijdens het renderen. Bewaar ze niet apart. Een prijs of status rekenen we nooit in React uit, want dan bestaat de regel twee keer.

## Datums en geld

- Toon datums en bedragen via één functie in `lib/`, met `Intl` en `nl-NL`.
- Gebruik `new Date('2027-01-04')` niet rechtstreeks. Dat is middernacht UTC en kan een andere dag tonen.
- Een bedrag komt binnen in centen. Alleen de opmaak deelt door honderd.

## Tekst

Schermtekst is Nederlands en staat gewoon in de component. Er zijn geen vertaalbestanden. Generieke componenten krijgen hun tekst via props.

Schrijf kort en gewoon. Zeg bij een fout wat er is en wat de gebruiker kan doen: "Deze machine is bezet van 4 tot en met 8 januari door Bouwbedrijf Jansen. Kies andere dagen of een andere machine."

## Toegankelijkheid

- Gebruik een link om ergens heen te gaan en een knop om iets te doen.
- Elk veld heeft een zichtbaar label en een foutmelding die eraan gekoppeld is.
- Focus is altijd zichtbaar. Na een mislukte invoer gaat de focus naar de eerste fout.
- Kleur is nooit de enige aanduiding. Bij een status staat altijd tekst.
