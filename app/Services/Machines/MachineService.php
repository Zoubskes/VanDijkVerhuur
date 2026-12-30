<?php

declare(strict_types=1);

namespace App\Services\Machines;

use App\Data\Machines\BoardDayData;
use App\Data\Machines\MachineCalendarData;
use App\Data\Machines\MachineData;
use App\Data\Machines\MachineOverviewData;
use App\Data\Machines\MachineOverviewItemData;
use App\Data\Machines\OccupiedPeriodData;
use App\Data\Reservations\CalendarDayData;
use App\Enums\DayMeaning;
use App\Enums\MachineStatus;
use App\Queries\Machines\GetMachineOccupancyQuery;
use App\Queries\Machines\GetMachineOptionsQuery;
use App\Queries\Machines\GetMachineReservationsQuery;
use App\Queries\Yard\GetYardListQuery;
use App\Services\Reservations\ReservationDetailsFactory;
use App\Support\Day;
use App\Support\Workdays;
use Carbon\CarbonImmutable;

/**
 * Shows what machines are doing. Searching and filtering happen in PHP: there are about forty
 * machines and their status is calculated here, not stored.
 */
final readonly class MachineService
{
    private const int BOARD_DAYS = 21;

    private const int CALENDAR_DAYS = 28;

    public function __construct(
        private Workdays $workdays,
        private MachineStatusResolver $statusResolver,
        private ReservationDetailsFactory $detailsFactory,
        private GetMachineOptionsQuery $getMachineOptions,
        private GetMachineReservationsQuery $getMachineReservations,
        private GetMachineOccupancyQuery $getMachineOccupancy,
        private GetYardListQuery $getYardList,
    ) {}

    /**
     * @param  CarbonImmutable|null  $from  Any day in the first week of the board, or null for this week.
     */
    public function overview(string $search, ?MachineStatus $status, ?CarbonImmutable $from): MachineOverviewData
    {
        $today = CarbonImmutable::today();
        $firstDay = ($from ?? $today)->startOfWeek();
        $lastDay = $firstDay->addDays(self::BOARD_DAYS - 1);
        $reservations = $this->getMachineReservations->get($firstDay, $lastDay, $today);
        $yardDay = $this->getYardList->get($today);

        $machines = array_map(function (MachineData $machine) use ($reservations, $today): MachineOverviewItemData {
            $ownReservations = $reservations[$machine->id] ?? [];
            $current = $this->statusResolver->resolve($ownReservations, $today);

            return new MachineOverviewItemData(
                machine: $machine,
                status: $current->status,
                currentRental: $current->status === MachineStatus::Rented && $current->reservation !== null
                    ? $this->detailsFactory->make($current->reservation, $today)
                    : null,
                reservations: $this->detailsFactory->makeList($ownReservations, $today),
            );
        }, $this->getMachineOptions->get());

        $visible = array_filter(
            $machines,
            fn (MachineOverviewItemData $item): bool => ($status === null || $item->status === $status)
                && ($search === '' || mb_stripos("{$item->machine->name} {$item->machine->number}", $search) !== false),
        );

        return new MachineOverviewData(
            today: Day::toText($today),
            pickupCount: count($yardDay->pickups),
            returnCount: count($yardDay->returns),
            lateCount: count($yardDay->late),
            machines: $machines,
            visibleMachineIds: array_values(array_map(fn (MachineOverviewItemData $item): int => $item->machine->id, $visible)),
            statusCounts: array_count_values(array_map(fn (MachineOverviewItemData $item): string => $item->status->value, $machines)),
            days: $this->boardDays($firstDay, $today),
            previousFrom: Day::toText($firstDay->subWeek()),
            nextFrom: Day::toText($firstDay->addWeek()),
        );
    }

    /**
     * @return list<MachineData>
     */
    public function options(): array
    {
        return $this->getMachineOptions->get();
    }

    /**
     * Four weeks in which a customer can choose days. It never starts before this week.
     *
     * @param  int|null  $machineId  Null while no machine is chosen, then nothing is occupied.
     */
    public function calendar(?int $machineId, ?CarbonImmutable $from): MachineCalendarData
    {
        $today = CarbonImmutable::today();
        $firstPossibleDay = $today->startOfWeek();
        $firstDay = ($from ?? $today)->startOfWeek()->max($firstPossibleDay);
        $lastDay = $firstDay->addDays(self::CALENDAR_DAYS - 1);
        $occupiedPeriods = $machineId === null
            ? []
            : $this->getMachineOccupancy->get($machineId, $firstDay, $lastDay, $today);

        $days = [];

        for ($day = $firstDay; $day->lessThanOrEqualTo($lastDay); $day = $day->addDay()) {
            $days[] = $this->describeDay($day, $occupiedPeriods, $today);
        }

        return new MachineCalendarData(
            days: $days,
            previousFrom: $firstDay->equalTo($firstPossibleDay)
                ? null
                : Day::toText($firstDay->subWeeks(2)->max($firstPossibleDay)),
            nextFrom: Day::toText($firstDay->addWeeks(2)),
        );
    }

    /**
     * @param  list<OccupiedPeriodData>  $occupiedPeriods
     */
    private function describeDay(CarbonImmutable $day, array $occupiedPeriods, CarbonImmutable $today): CalendarDayData
    {
        $isWorkday = $this->workdays->isWorkday($day);
        $isPast = $day->lessThan($today);
        $occupiedPeriod = array_find(
            $occupiedPeriods,
            fn (OccupiedPeriodData $occupied): bool => $day->betweenIncluded($occupied->from, $occupied->until),
        );

        $meaning = match (true) {
            ! $isWorkday => DayMeaning::Closed,
            $isPast => DayMeaning::Past,
            $occupiedPeriod !== null => DayMeaning::Occupied,
            default => DayMeaning::Open,
        };

        return new CalendarDayData(
            date: Day::toText($day),
            meaning: $meaning,
            companyName: $meaning === DayMeaning::Occupied ? $occupiedPeriod->companyName : null,
            isSelectable: $isWorkday && ! $isPast,
        );
    }

    /**
     * @return list<BoardDayData>
     */
    private function boardDays(CarbonImmutable $firstDay, CarbonImmutable $today): array
    {
        return array_map(function (int $offset) use ($firstDay, $today): BoardDayData {
            $day = $firstDay->addDays($offset);
            $isWorkday = $this->workdays->isWorkday($day);

            return new BoardDayData(
                date: Day::toText($day),
                isClosed: ! $isWorkday,
                isToday: $day->equalTo($today),
                isSelectable: $isWorkday && $day->greaterThanOrEqualTo($today),
            );
        }, range(0, self::BOARD_DAYS - 1));
    }
}
