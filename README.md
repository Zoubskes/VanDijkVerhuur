# Van Dijk Verhuur

Verhuurplanning voor bouwmaterieel. Vervangt de planning in Excel en voorkomt dat twee klanten dezelfde machine krijgen.

**Stack:** Laravel, Inertia, React, TypeScript, Tailwind en PostgreSQL.

**Status:** ontwerp. De documentatie, technische analyse en het design staan, de applicatie volgt. Zie de [roadmap](docs/product/roadmap.md).

## Begin hier

| Ik wil | Lees |
| --- | --- |
| Weten wat we bouwen en voor wie | [Visie en scope](docs/product/vision-and-scope.md) |
| De regels van de verhuur begrijpen | [Bedrijfsregels](docs/product/business-rules.md) |
| Weten wat een gebruiker kan doen | [Use cases](docs/use-cases/index.md) |
| Weten hoe ver we zijn | [Roadmap en status](docs/product/roadmap.md) |
| De lagen en het datamodel begrijpen | [Systeem en lagen](docs/architecture/index.md) |
| Weten waarom iets zo gekozen is | [Architectuurbesluiten](docs/architecture/decisions/index.md) |
| Zien hoe het eruitziet | [Design](DESIGN.md) |
| Code schrijven of reviewen | [Conventies](CONVENTIONS.md) |

## Documentatie als site bekijken

Vereist Node.js 22.

```powershell
npm --prefix docs ci
npm --prefix docs run dev
```

Open daarna <http://127.0.0.1:4176/>.
