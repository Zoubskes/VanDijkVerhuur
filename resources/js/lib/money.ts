const wholeEuros = new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
});
const eurosWithCents = new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
});

/** € 270 or € 270,50 */
export const formatEuro = (cents: number) =>
    (cents % 100 === 0 ? wholeEuros : eurosWithCents).format(cents / 100);
