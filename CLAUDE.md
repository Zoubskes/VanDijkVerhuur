# Van Dijk Verhuur

Conventies: @CONVENTIONS.md

## Rolverdeling

- Claude schrijft de applicatiecode in kleine stappen. De eigenaar stuurt en keurt elke stap goed.
- Leg na elke stap in twee of drie zinnen uit wat er staat en waarom. De eigenaar moet elke regel kunnen toelichten.
- Claude schrijft ook de documentatie en de tests.
- Voer zelf geen git-commando's uit, ook geen leesacties zoals `git status`. Stel alleen een commit message voor.
- Antwoord in het Nederlands.

## Werken in deze repo

- Volg de volgorde in `docs/product/roadmap.md`. Werk de status daar bij zodra iets aantoonbaar af is.
- Bouw de interface uit generieke componenten. Lees eerst `docs/development/components.md`.
- Leg een blijvende technische keuze vast als ADR in `docs/architecture/decisions/`.
- Verander een bedrijfsregel eerst in `docs/product/business-rules.md` en daarna in de code.
- Controleer documentatiewijzigingen met `npm --prefix docs run build`. Die faalt op dode links.
- Neem geen teksten, code of interne gegevens uit repo's van werkgevers of klanten over.
