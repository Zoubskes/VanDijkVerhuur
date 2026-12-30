<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'machines/index')->name('machines.index');

if (app()->isLocal()) {
    Route::inertia('/componenten', 'component-catalogue/index')->name('component-catalogue');
}
