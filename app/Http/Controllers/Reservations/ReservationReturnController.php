<?php

declare(strict_types=1);

namespace App\Http\Controllers\Reservations;

use App\Http\Controllers\Controller;
use App\Http\Messages\ReservationMessages;
use App\Http\Requests\Reservations\RegisterReturnRequest;
use App\Services\Reservations\ReservationService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

final class ReservationReturnController extends Controller
{
    public function __invoke(RegisterReturnRequest $request, int $reservation, ReservationService $reservationService, ReservationMessages $messages): RedirectResponse
    {
        $return = $reservationService->registerReturn($reservation, $request->returnedOn());

        return Inertia::flash('messages', $messages->returned($return))->back();
    }
}
