<?php

declare(strict_types=1);

namespace App\Repositories\Reservations;

use App\Data\Machines\MachineData;
use App\Data\Reservations\CreateReservationData;
use App\Data\Reservations\RentalPriceData;
use App\Data\Reservations\ReservationData;
use App\Exceptions\MachineUnavailableException;
use App\Models\Machine;
use App\Models\Reservation;
use App\Queries\Reservations\ReservationProjection;
use App\Support\Day;
use Carbon\CarbonImmutable;
use Illuminate\Database\QueryException;

/**
 * Writes reservations. Every write starts by locking the machine, so two requests for the same
 * machine wait for each other and always in the same order. Call the methods inside a transaction.
 */
final readonly class ReservationRepository
{
    private const string EXCLUSION_VIOLATION = '23P01';

    public function __construct(private ReservationProjection $projection) {}

    /**
     * Returns the daily rate as it is after waiting for others, not as the browser showed it.
     */
    public function lockMachine(int $machineId): MachineData
    {
        $machine = Machine::query()->lockForUpdate()->findOrFail($machineId);

        return new MachineData(
            id: $machine->id,
            name: $machine->name,
            number: $machine->number,
            kind: $machine->kind,
            dailyRateCents: $machine->daily_rate_cents,
        );
    }

    /**
     * Reads the reservation again after the lock, so a second click sees what the first one changed.
     */
    public function lockReservation(int $reservationId, CarbonImmutable $today): ReservationData
    {
        $machineId = Reservation::query()->findOrFail($reservationId, ['id', 'machine_id'])->machine_id;
        $this->lockMachine($machineId);

        return $this->find($reservationId, $today);
    }

    /**
     * @throws MachineUnavailableException When the database refuses an overlap the service did not see.
     */
    public function create(CreateReservationData $data, CarbonImmutable $blockedUntil, RentalPriceData $price, CarbonImmutable $today): ReservationData
    {
        try {
            $reservationId = Reservation::query()->create([
                'machine_id' => $data->period->machineId,
                'company_name' => $data->companyName,
                'phone' => $data->phone,
                'pickup_on' => Day::toText($data->period->pickupOn),
                'return_on' => Day::toText($data->period->returnOn),
                'blocked_until' => Day::toText($blockedUntil),
                'daily_rate_cents' => $price->dailyRateCents,
                'total_cents' => $price->totalCents,
            ])->id;
        } catch (QueryException $exception) {
            // Not passed on as previous exception: it holds the customer's name and phone number.
            if ($exception->getCode() === self::EXCLUSION_VIOLATION) {
                throw new MachineUnavailableException(null);
            }

            throw $exception;
        }

        return $this->find($reservationId, $today);
    }

    public function markCancelled(int $reservationId, CarbonImmutable $cancelledAt): void
    {
        Reservation::query()->whereKey($reservationId)->update(['cancelled_at' => $cancelledAt]);
    }

    public function markReturned(int $reservationId, CarbonImmutable $returnedOn, CarbonImmutable $blockedUntil): void
    {
        Reservation::query()->whereKey($reservationId)->update([
            'returned_on' => Day::toText($returnedOn),
            'blocked_until' => Day::toText($blockedUntil),
        ]);
    }

    private function find(int $reservationId, CarbonImmutable $today): ReservationData
    {
        return $this->projection->toData(
            $this->projection->query($today)->where('reservations.id', $reservationId)->firstOrFail(),
        );
    }
}
