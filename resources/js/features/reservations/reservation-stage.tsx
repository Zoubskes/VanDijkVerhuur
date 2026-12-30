import { DescriptionList } from '@/components/ui/description-list';
import { MachineDrawing } from '@/features/machines/machine-drawing';
import type { Machine } from '@/features/machines/types';
import type { ReservationQuote } from '@/features/reservations/types';
import { formatLongDay } from '@/lib/day';
import { formatEuro } from '@/lib/money';

type ReservationStageProps = {
    machine: Machine | null;
    quote: ReservationQuote | null;
    hasQuoteFailed: boolean;
};

/**
 * What Henk needs while a customer is on the phone: the price, or who has the machine.
 */
export function ReservationStage({
    machine,
    quote,
    hasQuoteFailed,
}: ReservationStageProps) {
    return (
        <section
            aria-label="Prijs en beschikbaarheid"
            className="flex flex-col bg-asphalt text-white"
        >
            <div className="flex flex-1 flex-col sky-gradient px-[clamp(16px,3.4vw,56px)] pt-34 md:pt-30">
                <h1 className="text-[clamp(40px,5vw,70px)]">
                    {machine?.name ?? 'Nieuwe afspraak'}
                </h1>
                <div className="-mb-6 grid flex-1 place-items-end justify-center pt-7">
                    <div
                        key={machine?.id ?? 0}
                        className="w-60 motion-safe:animate-park lg:w-107"
                    >
                        <MachineDrawing
                            kind={machine?.kind ?? 'mini_excavator'}
                        />
                    </div>
                </div>
            </div>
            <div
                aria-live="polite"
                className="grid content-start gap-3.5 px-[clamp(16px,3.4vw,56px)] pt-9 pb-7 text-lg lg:min-h-82 lg:pb-10"
            >
                <StageMessage
                    machine={machine}
                    quote={quote}
                    hasQuoteFailed={hasQuoteFailed}
                />
            </div>
        </section>
    );
}

function StageMessage({
    machine,
    quote,
    hasQuoteFailed,
}: ReservationStageProps) {
    if (hasQuoteFailed) {
        return (
            <p>
                De prijs kon niet worden opgehaald. Controleer de verbinding en
                kies de dagen opnieuw.
            </p>
        );
    }

    if (machine === null) {
        return (
            <p>
                Kies een machine en twee dagen. De prijs staat hier voordat je
                opslaat.
            </p>
        );
    }

    if (quote === null) {
        return (
            <>
                <Amount>{formatEuro(machine.dailyRateCents)}</Amount>
                <p>
                    per dag. Kies de ophaaldag en de terugbrengdag voor het
                    totaal.
                </p>
            </>
        );
    }

    if (quote.conflictMessage !== null) {
        return (
            <>
                <p className="font-display text-[clamp(60px,7vw,104px)] leading-[0.86] font-black text-danger-surface">
                    Bezet
                </p>
                <p>{quote.conflictMessage}</p>
            </>
        );
    }

    const { paidDays, dailyRateCents, totalCents } = quote.price;

    return (
        <>
            <Amount>{formatEuro(totalCents)}</Amount>
            <p>
                {paidDays} {paidDays === 1 ? 'dag' : 'dagen'} ×{' '}
                {formatEuro(dailyRateCents)}. De dag van terugkomst telt niet
                mee.
            </p>
            <DescriptionList
                items={[
                    {
                        term: 'Keuring',
                        description: formatLongDay(quote.inspectionOn),
                    },
                    {
                        term: 'Weer mee vanaf',
                        description: formatLongDay(quote.availableAgainOn),
                    },
                ]}
            />
        </>
    );
}

function Amount({ children }: { children: string }) {
    return (
        <p className="font-display text-[clamp(84px,11vw,168px)] leading-[0.82] font-black whitespace-nowrap text-yellow tabular-nums">
            {children}
        </p>
    );
}
