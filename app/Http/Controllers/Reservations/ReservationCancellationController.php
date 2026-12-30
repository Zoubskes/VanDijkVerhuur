<?php

declare(strict_types=1);

namespace App\Http\Controllers\Reservations;

use App\Http\Controllers\Controller;
use App\Http\Messages\ReservationMessages;
use App\Services\Reservations\ReservationService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

final class ReservationCancellationController extends Controller
{
    public function __invoke(int $reservation, ReservationService $reservationService, ReservationMessages $messages): RedirectResponse
    {
        $cancelled = $reservationService->cancel($reservation);

        return Inertia::flash('messages', [$messages->cancelled($cancelled)])->back();
    }
}
