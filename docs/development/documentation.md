# Documentatie beheren

De documentatie staat naast de code, zodat één wijziging beide kan aanpassen. [VitePress](https://vitepress.dev/) maakt er een doorzoekbare site van.

## Waar hoort wat?

| Informatie | Plaats |
| --- | --- |
| Doel, scope, bedrijfsregels en planning | `docs/product/` |
| Gedrag voor de gebruiker | `docs/use-cases/` (fase 2) |
| Structuur en grenzen | `docs/architecture/` (fase 3) |
| Reden van een blijvende keuze | `docs/architecture/decisions/` (fase 3) |
| Kleur, typografie en vorm | `DESIGN.md` in de hoofdmap (fase 4) |
| Regels voor het schrijven van code | `docs/development/` |

## Regels

- Schrijf in het Nederlands. Bestandsnamen en codetermen zijn Engels.
- Leg een regel op één plek uit en verwijs er vanaf andere plekken naar.
- Maak zichtbaar wat al bestaat, wat een plan is en wat een aanname is.
- Link met een relatief pad naar het `.md`-bestand, zodat links ook in de editor werken.
- Voeg een nieuwe pagina toe aan de zijbalk in `docs/.vitepress/config.mts`.
- Werk documentatie bij in dezelfde wijziging als het gedrag.
- Zet geen wachtwoorden of klantgegevens in de documentatie.

## Architectuurbesluiten

Een Architecture Decision Record (ADR) bewaart waarom we een keuze maakten en wat we hebben afgewogen, in het [MADR-formaat](https://adr.github.io/madr/). Een geaccepteerd besluit herschrijven we niet. Verandert de keuze, dan komt er een nieuwe ADR die de oude vervangt.

## Diagrammen

Schrijf diagrammen als [Mermaid](https://mermaid.js.org/)-codeblok. Ze zijn dan te reviewen als tekst.

## Lokaal bekijken

```powershell
npm --prefix docs ci
npm --prefix docs run dev
```

Open <http://127.0.0.1:4176/>. Controleer na een wijziging de build:

```powershell
npm --prefix docs run build
```

De build faalt op dode interne links. Een automatische controle in CI is er nog niet.

## Afhankelijkheden

In `docs/package.json` staan twee `overrides`, voor Vite en KaTeX. VitePress 1.6 en Mermaid 11 vragen zelf om versies met bekende beveiligingslekken. Verwijder de overrides zodra zij gerepareerde versies gebruiken.

Vite 6 valt buiten het bereik dat VitePress 1.6 opgeeft. Controleer na een update daarom de build én een pagina met een diagram.
