<?php

declare(strict_types=1);

namespace App\Http\Messages;

use App\Data\Reservations\RegisteredReturnData;
use App\Data\Reservations\ReservationData;
use App\Enums\ReservationState;
use App\Exceptions\ReturnNotAllowedException;
use Carbon\CarbonImmutable;
use Illuminate\Support\Number;

/**
 * Explains in Dutch what happened to a reservation and what to do next.
 *
 * @phpstan-type Message array{tone: 'success'|'warning'|'danger', title: string, text: string}
 */
final readonly class ReservationMessages
{
    /**
     * @param  ReservationData|null  $conflict  Null when only the database noticed the overlap.
     */
    public function machineUnavailable(?ReservationData $conflict): string
    {
        if ($conflict === null) {
            return 'Deze machine is net vastgelegd. Controleer de dagen.';
        }

        if ($conflict->state === ReservationState::Late) {
            return "{$conflict->companyName} had deze machine {$this->day($conflict->returnOn)} moeten terugbrengen, maar hij is nog niet terug."
                ." De keuring kan op zijn vroegst {$this->day($conflict->occupiedUntil)}.";
        }

        return "Deze machine is bezet door {$conflict->companyName} van {$this->day($conflict->pickupOn)}"
            ." tot en met {$this->day($conflict->returnedOn ?? $conflict->returnOn)}."
            ." De keuring is {$this->day($conflict->blockedUntil)}.";
    }

    /**
     * @return Message
     */
    public function reserved(ReservationData $reservation): array
    {
        return [
            'tone' => 'success',
            'title' => 'Afspraak opgeslagen',
            'text' => "{$reservation->machine->name} voor {$reservation->companyName}, van {$this->day($reservation->pickupOn)}"
                ." tot en met {$this->day($reservation->returnOn)}. Totaal {$this->euro($reservation->totalCents)}.",
        ];
    }

    /**
     * @return Message
     */
    public function cancelled(ReservationData $reservation): array
    {
        return [
            'tone' => 'success',
            'title' => 'Afspraak afgezegd',
            'text' => "{$reservation->machine->name} is weer vrij van {$this->day($reservation->pickupOn)} tot en met {$this->day($reservation->returnOn)}.",
        ];
    }

    /**
     * @return Message
     */
    public function notCancellable(ReservationState $state): array
    {
        return [
            'tone' => 'danger',
            'title' => 'Afzeggen kan niet meer',
            'text' => match ($state) {
                ReservationState::Cancelled => 'Deze afspraak was al afgezegd.',
                ReservationState::Returned => 'De machine is al terug.',
                default => 'De ophaaldag is voorbij. Leg de terugkomst vast als de machine terug is.',
            },
        ];
    }

    /**
     * The warning comes first, because calling the next customer cannot wait.
     *
     * @return list<Message>
     */
    public function returned(RegisteredReturnData $return): array
    {
        $messages = [[
            'tone' => 'success',
            'title' => 'Terugkomst opgeslagen',
            'text' => "De keuring van {$return->machineName} is {$this->day($return->inspectionOn)}. Vanaf {$this->day($return->availableAgainOn)} kan hij weer mee.",
        ]];

        if ($return->affectedReservation !== null) {
            $next = $return->affectedReservation;
            array_unshift($messages, [
                'tone' => 'warning',
                'title' => "Bel {$next->companyName}, {$next->phone}",
                'text' => "De ophaaldag van deze machine is {$this->day($next->pickupOn)}, maar dan is de keuring nog niet klaar.",
            ]);
        }

        return $messages;
    }

    public function returnNotAllowed(ReturnNotAllowedException $exception): string
    {
        if ($exception->pickupOn !== null) {
            return "Dit is vóór de ophaaldag, {$this->day($exception->pickupOn)}.";
        }

        return match ($exception->state) {
            ReservationState::Returned => 'De terugkomst was al vastgelegd.',
            ReservationState::Cancelled => 'Deze afspraak is afgezegd.',
            default => 'Deze machine is nog niet opgehaald.',
        };
    }

    private function euro(int $cents): string
    {
        return Number::currency($cents / 100, 'EUR', 'nl', $cents % 100 === 0 ? 0 : 2) ?: '';
    }

    private function day(CarbonImmutable $day): string
    {
        return $day->isoFormat('dddd D MMMM');
    }
}
