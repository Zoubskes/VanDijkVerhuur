# Werkwijze

We bouwen één use case per keer, van database tot scherm. Zo is er na elke stap iets werkends om te laten zien.

## Rolverdeling

| Taak | Wie |
| --- | --- |
| Richting geven, besluiten nemen en stappen goedkeuren | Eigenaar |
| Applicatiecode, tests en documentatie schrijven | Claude, in kleine stappen |
| Keuzes en alternatieven toelichten | Claude |
| Committen, pushen en mergen | Eigenaar |

Claude voert geen git-commando's uit. De eigenaar moet elke regel kunnen toelichten, dus na elke stap volgt uitleg.

## Een feature bouwen

1. **Use case.** Leg vast wat de gebruiker wil, wat kan misgaan en wanneer het af is.
2. **Ontwerp.** Bepaal scherm, gegevens en classes. Schrijf een ADR bij een blijvende keuze.
3. **Database.** Migration, model en factory.
4. **Query of repository.** Lezen of schrijven, met test tegen PostgreSQL.
5. **Service.** Use case, regels en transactie.
6. **Controller.** Route, Form Request en Inertia-response.
7. **UI.** Pagina, opgebouwd uit [generieke componenten](./components.md).
8. **Afronden.** Controleer de acceptatiecriteria en werk documentatie en roadmap bij.

## Zo ziet een stap eruit

1. **Doel:** wat werkt er na deze stap?
2. **Code:** welke bestanden, met de reden.
3. **Controle:** het commando of de klik waarmee je ziet dat het werkt.
4. **Commit message:** een voorstel, als de stap af is.

## Branches

Takken zijn kort en komen van `main`.

| Soort | Voor | Voorbeeld |
| --- | --- | --- |
| `feature/` | Nieuwe of gewijzigde functionaliteit | `feature/create-reservation` |
| `bug/` | Een fout herstellen | `bug/late-return-conflict` |
| `docs/` | Alleen documentatie | `docs/documentation-foundation` |
| `chore/` | Tooling en onderhoud | `chore/update-dependencies` |

Gebruik Engels, kleine letters en koppeltekens.

## Commits

Een commit message is een korte Engelse zin zonder voorvoegsel als `feat:` of `docs:`. Bijvoorbeeld `Prevent double bookings for a machine`. Eén commit bevat één logische wijziging. Een PR-titel is anders dan de commit message: de commit zegt wat er verandert, de PR-titel wat de branch oplevert.

## Review

- Klopt het gedrag met de [bedrijfsregels](../product/business-rules.md), ook als er iets misgaat?
- Staat elke verantwoordelijkheid in de [juiste laag](./backend-guidelines.md#lagen)?
- Is de interface opgebouwd uit generieke componenten?
- Gaan alleen bedoelde velden naar de browser?
- Bewijst een test het nieuwe gedrag?
- Werkt het met het toetsenbord en op een klein scherm?
- Zijn summary's en documentatie bijgewerkt?
