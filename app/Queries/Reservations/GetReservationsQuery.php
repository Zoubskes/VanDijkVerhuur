<?php

declare(strict_types=1);

namespace App\Queries\Reservations;

use App\Data\Reservations\ReservationPageData;
use App\Enums\ReservationState;
use App\Models\Reservation;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;

/**
 * Reads one page of reservations, newest pickup day first. The counts follow the search term but
 * not the chosen state, so they tell what another filter would show.
 */
final readonly class GetReservationsQuery
{
    private const int PER_PAGE = 25;

    public function __construct(private ReservationProjection $projection) {}

    public function get(string $search, ?ReservationState $state, int $page, CarbonImmutable $today): ReservationPageData
    {
        /** @var array<string, int> $stateCounts */
        $stateCounts = $this->matching($search, $today)
            ->reorder()
            ->toBase()
            ->select([])
            ->selectRaw(ReservationProjection::STATE.' as state, count(*) as total', $this->projection->stateBindings($today))
            ->groupBy('state')
            ->pluck('total', 'state')
            ->all();

        $total = $state === null ? array_sum($stateCounts) : ($stateCounts[$state->value] ?? 0);
        $lastPage = max(1, (int) ceil($total / self::PER_PAGE));
        $currentPage = min(max(1, $page), $lastPage);

        $reservations = $this->matching($search, $today)
            ->when($state !== null, fn (Builder $query) => $query->whereRaw(
                ReservationProjection::STATE.' = ?',
                [...$this->projection->stateBindings($today), $state?->value],
            ))
            ->orderByDesc('pickup_on')
            ->orderByDesc('reservations.id')
            ->forPage($currentPage, self::PER_PAGE);

        return new ReservationPageData(
            reservations: $this->projection->getData($reservations),
            stateCounts: $stateCounts,
            currentPage: $currentPage,
            lastPage: $lastPage,
        );
    }

    /**
     * @return Builder<Reservation>
     */
    private function matching(string $search, CarbonImmutable $today): Builder
    {
        // A typed % or _ is ordinary text, not a wildcard.
        $pattern = '%'.addcslashes($search, '\\%_').'%';

        return $this->projection->query($today)->when(
            $search !== '',
            fn (Builder $query) => $query->where(
                fn (Builder $either) => $either
                    ->where('company_name', 'ilike', $pattern)
                    ->orWhere('phone', 'ilike', $pattern)
                    ->orWhere('machines.name', 'ilike', $pattern)
                    ->orWhere('machines.number', 'ilike', $pattern),
            ),
        );
    }
}
