<?php

declare(strict_types=1);

namespace App\Http\Controllers\Reservations;

use App\Http\Controllers\Controller;
use App\Http\Messages\ReservationMessages;
use App\Http\Requests\Reservations\QuoteReservationRequest;
use App\Services\Reservations\ReservationService;
use Illuminate\Http\JsonResponse;

final class ReservationQuoteController extends Controller
{
    public function __invoke(QuoteReservationRequest $request, ReservationService $reservationService, ReservationMessages $messages): JsonResponse
    {
        $quote = $reservationService->quote($request->toPeriod());

        return response()->json([
            'machineId' => $quote->machineId,
            'pickupOn' => $quote->pickupOn,
            'returnOn' => $quote->returnOn,
            'price' => $quote->price,
            'inspectionOn' => $quote->inspectionOn,
            'availableAgainOn' => $quote->availableAgainOn,
            'days' => $quote->days,
            'conflictMessage' => $quote->conflict === null ? null : $messages->machineUnavailable($quote->conflict),
        ]);
    }
}
