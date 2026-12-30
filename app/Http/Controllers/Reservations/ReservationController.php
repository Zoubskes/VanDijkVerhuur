<?php

declare(strict_types=1);

namespace App\Http\Controllers\Reservations;

use App\Data\Machines\MachineData;
use App\Enums\ReservationState;
use App\Http\Controllers\Controller;
use App\Http\Messages\ReservationMessages;
use App\Http\Requests\PageFilters;
use App\Http\Requests\Reservations\StoreReservationRequest;
use App\Services\Machines\MachineService;
use App\Services\Reservations\ReservationService;
use App\Support\Day;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

final class ReservationController extends Controller
{
    public function index(PageFilters $filters, ReservationService $reservationService): Response
    {
        $search = $filters->text('zoek');
        $state = ReservationState::tryFrom($filters->text('stand'));

        return Inertia::render('reservations/index', [
            'list' => $reservationService->list($search, $state, $filters->number('pagina') ?? 1),
            'filters' => ['search' => $search, 'state' => $state],
        ]);
    }

    public function create(PageFilters $filters, MachineService $machineService): Response
    {
        $machines = $machineService->options();
        $machineId = $filters->number('machine');
        $pickupOn = $filters->day('ophaaldag');
        $isKnownMachine = array_any($machines, fn (MachineData $machine): bool => $machine->id === $machineId);

        return Inertia::render('reservations/create', [
            'machines' => $machines,
            'initialMachineId' => $isKnownMachine ? $machineId : null,
            'initialPickupOn' => $pickupOn === null ? null : Day::toText($pickupOn),
            'calendar' => $machineService->calendar($isKnownMachine ? $machineId : null, $filters->day('vanaf') ?? $pickupOn),
        ]);
    }

    public function store(StoreReservationRequest $request, ReservationService $reservationService, ReservationMessages $messages): RedirectResponse
    {
        $reservation = $reservationService->reserve($request->toData());

        Inertia::flash(['messages' => [$messages->reserved($reservation)], 'newReservationId' => $reservation->id]);

        return to_route('machines.index', ['vanaf' => Day::toText($reservation->pickupOn)]);
    }
}
