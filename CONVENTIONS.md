# Conventies

Startpunt voor iedereen die code schrijft of reviewt. Deze pagina bevat de korte regels. De gelinkte pagina's leggen uit waarom ze bestaan.

| Je werkt aan | Lees |
| --- | --- |
| Bezetting, keuring, prijs of status | [Bedrijfsregels](docs/product/business-rules.md) |
| Gedrag van een scherm | [Use cases](docs/use-cases/index.md) |
| Classes, routes en tabellen | [Classes en flows](docs/architecture/application-design.md) en [datamodel](docs/architecture/data-model.md) |
| Namen in code en scherm | [Begrippen](docs/product/glossary.md) |
| Controllers, services, query's, repositories | [Backendrichtlijnen](docs/development/backend-guidelines.md) |
| Pagina's en state | [Frontendrichtlijnen](docs/development/frontend-guidelines.md) |
| Kleur, typografie, vorm en toon | [Design](DESIGN.md) |
| Knoppen, velden, tabellen, meldingen | [Generieke componenten](docs/development/components.md) |
| Summary's en commentaar | [Summary's en commentaar](docs/development/code-comments.md) |
| Tests | [Testen](docs/development/testing.md) |
| Branches, commits, reviews | [Werkwijze](docs/development/workflow.md) |
| Documentatie en ADR's | [Documentatie beheren](docs/development/documentation.md) |

## De regels in het kort

1. **Afhankelijkheden lopen omlaag.** Controller → Service → Query of Repository → Eloquent. Nooit een laag overslaan.
2. **Een controller kent alleen HTTP.** Geen query's, transacties of bedrijfsregels.
3. **Een service bezit de use case**, inclusief regels en transacties.
4. **Databasequery's staan alleen in `Queries` en `Repositories`.**
5. **Alleen bewust gekozen velden gaan naar de browser.** Geef nooit een Eloquent-model door als Inertia-prop.
6. **De interface bestaat uit generieke componenten.** Pagina's en features bevatten geen losse knoppen, velden, tabellen of kleuren.
7. **Een bedrijfsregel staat op één plek**, op de server. React rekent geen prijs of status uit.
8. **Geld is een geheel getal in centen. Een dag is een datum zonder tijd.**
9. **Code en commentaar in het Engels, schermtekst en documentatie in het Nederlands.**
10. **Schrijf namen uit.** `$reservation`, niet `$res`.
11. **Een summary legt uit waarom**, niet wat de code al zegt.
12. **Geen wijziging zonder test** op de laag die het gedrag bepaalt.
