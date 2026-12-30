# Van Dijk Verhuur

Verhuurplanning voor bouwmaterieel. Vervangt de planning in Excel en voorkomt dat twee klanten dezelfde machine krijgen.

**Stack:** Laravel, Inertia, React, TypeScript, Tailwind en PostgreSQL.

**Status:** alle use cases van versie 1 zijn gebouwd. De demo volgt. Zie de [roadmap](docs/product/roadmap.md).

## Starten

Vereist PHP 8.4 of nieuwer met `pdo_pgsql`, Composer, Node.js 22.18 of nieuwer en Docker.

```powershell
Copy-Item .env.example .env
docker compose up -d --wait
composer install
php artisan key:generate
php artisan migrate --seed
npm ci
php artisan dev
```

Open daarna <http://127.0.0.1:8020/>. `--seed` vult de database met verzonnen machines en afspraken rond vandaag. De volgende keer zijn `docker compose up -d --wait` en `php artisan dev` genoeg. `composer run dev` doet hetzelfde als `php artisan dev`.

Alle generieke componenten staan lokaal op <http://127.0.0.1:8020/componenten>.

De database draait op poort 5450. Tests gebruiken een eigen database in dezelfde container, zie [Testen](docs/development/testing.md).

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

```powershell
npm --prefix docs ci
npm --prefix docs run dev
```

Open daarna <http://127.0.0.1:4176/>.
