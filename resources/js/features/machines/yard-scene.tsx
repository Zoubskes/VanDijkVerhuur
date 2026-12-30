import { Link } from '@inertiajs/react';
import { HorizonDrawing } from '@/features/machines/horizon-drawing';
import { MachineDrawing } from '@/features/machines/machine-drawing';
import { machineStatusPresentation } from '@/features/machines/machine-status';
import type {
    MachineKind,
    MachineOverview,
    MachineOverviewItem,
} from '@/features/machines/types';
import { formatLongDay, formatShortDay } from '@/lib/day';
import { cn } from '@/lib/utils';
import { create as createReservation } from '@/routes/reservations';
import { index as yardIndex } from '@/routes/yard';

type YardSceneProps = {
    overview: MachineOverview;
};

const baseScale: Record<MachineKind, number> = {
    boom_lift: 1,
    scissor_lift: 1,
    mini_excavator: 1,
    plate_compactor: 0.72,
    wheel_loader: 1,
    rammer: 0.76,
    concrete_mixer: 0.8,
    generator: 0.74,
};

/**
 * A bigger machine costs more per day, so the rate decides the size among machines of the same kind.
 */
function drawingScale(
    { machine }: MachineOverviewItem,
    items: MachineOverviewItem[],
) {
    const smallerMachines = items.filter(
        (other) =>
            other.machine.kind === machine.kind &&
            other.machine.dailyRateCents < machine.dailyRateCents,
    );

    return baseScale[machine.kind] + Math.min(smallerMachines.length, 2) * 0.09;
}

/**
 * The yard of today with a bay for every machine. It always shows all machines, so a filter on the
 * planning board does not make it look as if machines have disappeared.
 */
export function YardScene({ overview }: YardSceneProps) {
    const { machines, pickupCount, returnCount, lateCount } = overview;
    const availableCount = overview.statusCounts.available ?? 0;

    return (
        <section className="relative isolate overflow-hidden bg-asphalt text-white">
            <div className="relative isolate sky-gradient pt-34 pb-32 md:pt-29">
                <HorizonDrawing />
                <div className="page-width">
                    <h1 className="max-w-[5.6em] text-[clamp(52px,10vw,138px)] leading-[0.86]">
                        {availableCount}{' '}
                        {availableCount === 1
                            ? 'machine staat'
                            : 'machines staan'}{' '}
                        klaar
                    </h1>
                    <p className="mt-4 max-w-[34em] text-lg text-pretty md:text-xl">
                        <span className="inline-block first-letter:uppercase">
                            {formatLongDay(overview.today)}
                        </span>
                        . Er {pickupCount === 1 ? 'gaat' : 'gaan'} er vandaag{' '}
                        {pickupCount} weg en er{' '}
                        {returnCount === 1 ? 'komt' : 'komen'} er {returnCount}{' '}
                        terug.{' '}
                        {lateCount > 0 && (
                            <strong>
                                {lateCount} {lateCount === 1 ? 'is' : 'zijn'} te
                                laat.{' '}
                            </strong>
                        )}
                        <Link
                            href={yardIndex()}
                            className="underline underline-offset-4"
                        >
                            Bekijk de terreinlijst
                        </Link>
                    </p>
                </div>
            </div>
            <div
                role="region"
                aria-label="Terrein"
                tabIndex={0}
                className="relative -mt-24 overflow-x-auto"
            >
                <ul className="mx-auto grid max-w-370 min-w-265 grid-cols-7 px-6 pb-6">
                    {machines.map((item, index) => (
                        <Bay
                            key={item.machine.id}
                            item={item}
                            index={index}
                            scale={drawingScale(item, machines)}
                        />
                    ))}
                </ul>
            </div>
        </section>
    );
}

type BayProps = {
    item: MachineOverviewItem;
    index: number;
    scale: number;
};

function Bay({
    item: { machine, status, currentRental },
    index,
    scale,
}: BayProps) {
    const isLate = currentRental?.state === 'late';
    const rentalText =
        currentRental &&
        `${isLate ? 'Te laat bij' : 'Bij'} ${currentRental.companyName}`;
    const parking = {
        className: 'motion-safe:animate-park',
        style: { animationDelay: `${Math.min(index, 20) * 35}ms` },
    };

    return (
        <li className="relative after:absolute after:bottom-3 after:left-0 after:h-18.5 after:w-0.75 after:-skew-x-14 after:bg-white/65 nth-[7n+1]:after:hidden">
            <Link
                href={createReservation({ query: { machine: machine.id } })}
                aria-label={[
                    machine.name,
                    machine.number,
                    rentalText ?? machineStatusPresentation[status].label,
                    'Afspraak maken',
                ].join(', ')}
                className="group grid h-full min-h-46.5 content-end justify-items-center rounded-control px-1.5 pb-3 text-center"
            >
                {currentRental ? (
                    <span
                        {...parking}
                        className={cn(
                            parking.className,
                            'mx-1.5 mb-2.5 grid min-h-22 w-[calc(100%-12px)] place-content-center rounded-control border-3 border-dashed p-1.5 text-sm leading-tight font-semibold wrap-break-word hyphens-auto',
                            isLate
                                ? 'border-danger-surface text-danger-surface'
                                : 'border-white/45',
                        )}
                    >
                        {rentalText}
                        <span className="font-normal">
                            {isLate ? 'verwacht' : 'terug'}{' '}
                            {formatShortDay(currentRental.returnOn)}
                        </span>
                    </span>
                ) : (
                    <>
                        {status === 'in_inspection' && (
                            <span className="mb-1 rounded-badge bg-inspection px-2.5 py-0.5 text-sm font-bold text-ink">
                                Keuring
                            </span>
                        )}
                        <span
                            {...parking}
                            className={cn(
                                parking.className,
                                'mb-1 block w-full',
                            )}
                        >
                            <span
                                className="mx-auto block max-w-full transition-transform group-hover:-translate-y-2 group-hover:scale-105"
                                style={{ width: 150 * scale }}
                            >
                                <MachineDrawing kind={machine.kind} />
                            </span>
                        </span>
                    </>
                )}
                <span className="font-display text-2xl leading-none font-black">
                    {machine.number}
                </span>
                <span className="min-h-9 text-sm leading-tight text-mist">
                    {machine.name}
                </span>
            </Link>
        </li>
    );
}
