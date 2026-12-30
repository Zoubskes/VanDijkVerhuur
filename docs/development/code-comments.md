# Summary's en commentaar

Een summary vertelt wat je **niet** uit de code kunt halen: de reden, een grens, een aanname of een gevolg. Summary's zijn in het Engels, net als de code.

## Waar verplicht?

| Onderdeel | Summary |
| --- | --- |
| Service, query en repository | Altijd op de class |
| Publieke methode | Als er een regel, neveneffect of uitzondering is die de naam niet vertelt |
| Data-object | Op velden met een eenheid, bijzondere `null` of beperking |
| Generieke component | Altijd: wanneer gebruik je hem? |
| Test | Alleen als de testnaam de reden niet duidelijk maakt |

## Voorbeelden

```php
// Goed: legt vast wat je anders pas bij een incident ontdekt.
/**
 * Finds the reservation that blocks a machine. The inspection day counts as blocked,
 * so a machine returned on Tuesday still conflicts with a pickup on Wednesday.
 */
final readonly class FindConflictingReservationQuery
```

```php
// Niet doen: herhaalt de naam.
/**
 * Finds a conflicting reservation.
 */
final readonly class FindConflictingReservationQuery
```

```tsx
/**
 * Groups a label, input and error message so screen readers announce them together.
 * Use this for every form field instead of a bare input.
 */
export function FormField({ label, error, children }: FormFieldProps) {
```

## Regels

- Gebruik PHPDoc (`/** */`) in PHP en TSDoc in TypeScript.
- Voeg `@param` en `@return` alleen toe als ze meer zeggen dan het type, zoals `list<MachineOverviewData>`.
- Noem uitzonderingen die een aanroeper moet afhandelen met `@throws`.
- Zet bij een aanname van de klant dat het een aanname is.
- Werk de summary bij in dezelfde wijziging als het gedrag. Een onjuiste summary is erger dan geen summary.
- Laat geen uitgecommentarieerde code achter.
