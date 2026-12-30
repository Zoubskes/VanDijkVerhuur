<?php

declare(strict_types=1);

namespace App\Services\Reservations;

use App\Data\Machines\OccupiedPeriodData;
use App\Data\Reservations\CalendarDayData;
use App\Data\Reservations\CreateReservationData;
use App\Data\Reservations\RegisteredReturnData;
use App\Data\Reservations\RentalPeriodData;
use App\Data\Reservations\ReservationData;
use App\Data\Reservations\ReservationListData;
use App\Data\Reservations\ReservationQuoteData;
use App\Enums\DayMeaning;
use App\Enums\ReservationState;
use App\Exceptions\MachineUnavailableException;
use App\Exceptions\ReservationNotCancellableException;
use App\Exceptions\ReturnNotAllowedException;
use App\Queries\Machines\GetMachineOccupancyQuery;
use App\Queries\Machines\GetMachineRateQuery;
use App\Queries\Reservations\FindAffectedReservationQuery;
use App\Queries\Reservations\FindConflictingReservationQuery;
use App\Queries\Reservations\GetReservationsQuery;
use App\Repositories\Reservations\ReservationRepository;
use App\Support\Day;
use App\Support\Workdays;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;

/**
 * Guards the main promise: a machine is never promised to two customers at once. Checking and saving
 * happen in one transaction after the machine is locked. The database constraint is only the safety
 * net, because it does not know about overdue machines and inspections after an actual return.
 */
final readonly class ReservationService
{
    public function __construct(
        private Workdays $workdays,
        private RentalPriceCalculator $priceCalculator,
        private ReservationActions $actions,
        private ReservationDetailsFactory $detailsFactory,
        private ReservationRepository $repository,
        private FindConflictingReservationQuery $findConflictingReservation,
        private FindAffectedReservationQuery $findAffectedReservation,
        private GetMachineOccupancyQuery $getMachineOccupancy,
        private GetMachineRateQuery $getMachineRate,
        private GetReservationsQuery $getReservations,
    ) {}

    /**
     * Tells whether the machine is free and what it costs. This reserves nothing.
     */
    public function quote(RentalPeriodData $period): ReservationQuoteData
    {
        $today = CarbonImmutable::today();
        $inspectionOn = $this->workdays->next($period->returnOn);

        return new ReservationQuoteData(
            machineId: $period->machineId,
            pickupOn: Day::toText($period->pickupOn),
            returnOn: Day::toText($period->returnOn),
            price: $this->priceCalculator->calculate($this->getMachineRate->get($period->machineId), $period->pickupOn, $period->returnOn),
            inspectionOn: Day::toText($inspectionOn),
            availableAgainOn: Day::toText($this->workdays->next($inspectionOn)),
            days: $this->describeDays($period, $inspectionOn, $today),
            conflict: $this->findConflictingReservation->find($period->machineId, $period->pickupOn, $inspectionOn, $today),
        );
    }

    /**
     * @throws MachineUnavailableException
     */
    public function reserve(CreateReservationData $data): ReservationData
    {
        $today = CarbonImmutable::today();
        $period = $data->period;
        $blockedUntil = $this->workdays->next($period->returnOn);

        return DB::transaction(function () use ($data, $period, $blockedUntil, $today): ReservationData {
            $machine = $this->repository->lockMachine($period->machineId);
            $conflict = $this->findConflictingReservation->find($machine->id, $period->pickupOn, $blockedUntil, $today);

            if ($conflict !== null) {
                throw new MachineUnavailableException($conflict);
            }

            $price = $this->priceCalculator->calculate($machine->dailyRateCents, $period->pickupOn, $period->returnOn);

            return $this->repository->create($data, $blockedUntil, $price, $today);
        });
    }

    public function list(string $search, ?ReservationState $state, int $page): ReservationListData
    {
        $today = CarbonImmutable::today();
        $result = $this->getReservations->get($search, $state, $page, $today);

        return new ReservationListData(
            reservations: $this->detailsFactory->makeList($result->reservations, $today),
            stateCounts: $result->stateCounts,
            currentPage: $result->currentPage,
            lastPage: $result->lastPage,
        );
    }

    /**
     * Frees the machine but keeps the reservation, because the customer wants to look it up later.
     *
     * @throws ReservationNotCancellableException
     */
    public function cancel(int $reservationId): ReservationData
    {
        $today = CarbonImmutable::today();

        return DB::transaction(function () use ($reservationId, $today): ReservationData {
            $reservation = $this->repository->lockReservation($reservationId, $today);

            if (! $this->actions->canCancel($reservation, $today)) {
                throw new ReservationNotCancellableException($reservation->state);
            }

            $this->repository->markCancelled($reservationId, CarbonImmutable::now());

            return $reservation;
        });
    }

    /**
     * Always saves an actual return, also when the inspection gets in the way of the next customer.
     * Refusing it would leave the planning wrong while the machine is back on the yard.
     *
     * @throws ReturnNotAllowedException
     */
    public function registerReturn(int $reservationId, CarbonImmutable $returnedOn): RegisteredReturnData
    {
        $today = CarbonImmutable::today();
        $inspectionOn = $this->workdays->next($returnedOn);

        return DB::transaction(function () use ($reservationId, $returnedOn, $inspectionOn, $today): RegisteredReturnData {
            $reservation = $this->repository->lockReservation($reservationId, $today);

            if (! $this->actions->canRegisterReturn($reservation, $today)) {
                throw new ReturnNotAllowedException($reservation->state);
            }

            if ($returnedOn->lessThan($reservation->pickupOn)) {
                throw new ReturnNotAllowedException($reservation->state, $reservation->pickupOn);
            }

            $this->repository->markReturned($reservationId, $returnedOn, $inspectionOn);

            return new RegisteredReturnData(
                machineName: $reservation->machine->name,
                inspectionOn: $inspectionOn,
                availableAgainOn: $this->workdays->next($inspectionOn),
                affectedReservation: $this->findAffectedReservation->find($reservation, $inspectionOn, $today),
            );
        });
    }

    /**
     * @return list<CalendarDayData>
     */
    private function describeDays(RentalPeriodData $period, CarbonImmutable $inspectionOn, CarbonImmutable $today): array
    {
        $paidDays = array_map(Day::toText(...), $this->priceCalculator->paidDays($period->pickupOn, $period->returnOn));
        $occupiedPeriods = $this->getMachineOccupancy->get($period->machineId, $period->pickupOn, $inspectionOn, $today);

        return array_map(function (CarbonImmutable $day) use ($period, $paidDays, $occupiedPeriods): CalendarDayData {
            $occupiedPeriod = array_find(
                $occupiedPeriods,
                fn (OccupiedPeriodData $occupied): bool => $day->betweenIncluded($occupied->from, $occupied->until),
            );
            $isPaid = in_array(Day::toText($day), $paidDays, true);
            $isReturn = $day->equalTo($period->returnOn);

            return new CalendarDayData(
                date: Day::toText($day),
                meaning: match (true) {
                    $occupiedPeriod !== null => DayMeaning::Conflict,
                    $isPaid && $isReturn => DayMeaning::PaidReturn,
                    $isPaid => DayMeaning::Paid,
                    $isReturn => DayMeaning::Return,
                    default => DayMeaning::Inspection,
                },
                companyName: $occupiedPeriod?->companyName,
                isSelectable: true,
            );
        }, $this->workdays->between($period->pickupOn, $inspectionOn->addDay()));
    }
}
