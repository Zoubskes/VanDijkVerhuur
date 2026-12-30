<?php

declare(strict_types=1);

use App\Http\Controllers\Machines\MachineController;
use App\Http\Controllers\Reservations\ReservationCancellationController;
use App\Http\Controllers\Reservations\ReservationController;
use App\Http\Controllers\Reservations\ReservationQuoteController;
use App\Http\Controllers\Reservations\ReservationReturnController;
use App\Http\Controllers\Yard\YardListController;
use Illuminate\Support\Facades\Route;

// A longer number does not fit in the database, so it can never be an existing reservation.
Route::pattern('reservation', '[0-9]{1,18}');

Route::get('/', [MachineController::class, 'index'])->name('machines.index');

Route::get('/afspraken', [ReservationController::class, 'index'])->name('reservations.index');
Route::post('/afspraken', [ReservationController::class, 'store'])->name('reservations.store');
Route::get('/afspraken/nieuw', [ReservationController::class, 'create'])->name('reservations.create');
Route::get('/afspraken/prijs', ReservationQuoteController::class)->name('reservations.quote');
Route::put('/afspraken/{reservation}/afzegging', ReservationCancellationController::class)->name('reservations.cancel');
Route::put('/afspraken/{reservation}/terugkomst', ReservationReturnController::class)->name('reservations.return');

Route::get('/terrein', YardListController::class)->name('yard.index');

if (app()->isLocal()) {
    Route::inertia('/componenten', 'component-catalogue/index')->name('component-catalogue');
}
