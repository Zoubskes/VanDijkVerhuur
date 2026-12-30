<?php

declare(strict_types=1);

namespace App\Queries\Reservations;

use App\Data\Machines\MachineData;
use App\Data\Reservations\ReservationData;
use App\Enums\MachineKind;
use App\Enums\ReservationState;
use App\Models\Reservation;
use App\Support\Day;
use App\Support\Workdays;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;

/**
 * The single definition of the state of a reservation and of how long it occupies a machine.
 * Both are calculated in SQL, so every query can filter on them. Every read of a reservation starts here.
 */
final readonly class ReservationProjection
{
    /** The first condition that applies wins. Needs stateBindings(). */
    public const string STATE = "(CASE
        WHEN cancelled_at IS NOT NULL THEN 'cancelled'
        WHEN returned_on IS NOT NULL THEN 'returned'
        WHEN return_on < ? THEN 'late'
        WHEN pickup_on <= ? THEN 'running'
        ELSE 'planned'
    END)";

    /** An overdue machine cannot be inspected before the next workday, whatever was agreed. */
    private const string OCCUPIED_UNTIL = '(CASE
        WHEN returned_on IS NULL AND return_on < ? THEN GREATEST(blocked_until, ?::date)
        ELSE blocked_until
    END)';

    public function __construct(private Workdays $workdays) {}

    /**
     * @return Builder<Reservation>
     */
    public function query(CarbonImmutable $today): Builder
    {
        return Reservation::query()
            ->join('machines', 'machines.id', '=', 'reservations.machine_id')
            ->select([
                'reservations.*',
                'machines.name as machine_name',
                'machines.number as machine_number',
                'machines.kind as machine_kind',
                'machines.daily_rate_cents as machine_daily_rate_cents',
            ])
            ->selectRaw(self::STATE.' as state', $this->stateBindings($today))
            ->selectRaw(self::OCCUPIED_UNTIL.'::text as occupied_until', $this->occupiedUntilBindings($today));
    }

    /**
     * Reservations that occupy their machine on at least one day of the given period.
     *
     * @return Builder<Reservation>
     */
    public function occupying(CarbonImmutable $from, CarbonImmutable $until, CarbonImmutable $today): Builder
    {
        return $this->query($today)
            ->whereNull('cancelled_at')
            ->where('pickup_on', '<=', Day::toText($until))
            ->whereRaw(self::OCCUPIED_UNTIL.' >= ?', [...$this->occupiedUntilBindings($today), Day::toText($from)]);
    }

    /**
     * @return list<string>
     */
    public function stateBindings(CarbonImmutable $today): array
    {
        return [Day::toText($today), Day::toText($today)];
    }

    public function toData(Reservation $reservation): ReservationData
    {
        return new ReservationData(
            id: $reservation->id,
            machine: new MachineData(
                id: $reservation->machine_id,
                name: $reservation->getAttribute('machine_name'),
                number: $reservation->getAttribute('machine_number'),
                kind: MachineKind::from($reservation->getAttribute('machine_kind')),
                dailyRateCents: $reservation->getAttribute('machine_daily_rate_cents'),
            ),
            companyName: $reservation->company_name,
            phone: $reservation->phone,
            pickupOn: $reservation->pickup_on,
            returnOn: $reservation->return_on,
            blockedUntil: $reservation->blocked_until,
            occupiedUntil: CarbonImmutable::parse($reservation->getAttribute('occupied_until')),
            returnedOn: $reservation->returned_on,
            totalCents: $reservation->total_cents,
            state: ReservationState::from($reservation->getAttribute('state')),
        );
    }

    /**
     * @param  Builder<Reservation>  $query
     * @return list<ReservationData>
     */
    public function getData(Builder $query): array
    {
        return array_values($query->get()->map($this->toData(...))->all());
    }

    /**
     * @return list<string>
     */
    private function occupiedUntilBindings(CarbonImmutable $today): array
    {
        return [Day::toText($today), Day::toText($this->workdays->next($today))];
    }
}
