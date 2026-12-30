# Begrippen

Eén woord per begrip, in het scherm en in de code. Zo praten klant, documentatie en code over hetzelfde.

| Scherm | Code | Betekenis |
| --- | --- | --- |
| Machine | `Machine` | Eén verhuurbaar apparaat met een eigen nummer |
| Dagprijs | `daily_rate_cents` | Prijs per te betalen dag, in centen |
| Afspraak | `Reservation` | Toezegging van een machine aan een klant voor bepaalde dagen |
| Bedrijfsnaam | `company_name` | De klant die huurt |
| Ophaaldag | `pickup_on` | Afgesproken eerste dag |
| Terugbrengdag | `return_on` | Afgesproken laatste dag bij de klant |
| Teruggekomen op | `returned_on` | De dag waarop de machine echt terug was |
| Keuringsdag | `blocked_until` | Laatste dag waarop de machine bezet is |
| Totaal | `total_cents` | Afgesproken bedrag, in centen |
| Afgezegd op | `cancelled_at` | Moment van afzeggen |
| Vrij | `available` | Kan vandaag mee |
| Verhuurd | `rented` | Is bij een klant, of te laat |
| In keuring | `in_inspection` | Is terug, kan nog niet mee |
| Terreinlijst | `YardList` | Wat gaat vandaag weg en komt terug |

Namen op `_on` zijn een datum zonder tijd. Namen op `_at` zijn een moment. Namen op `_cents` zijn gehele centen.
