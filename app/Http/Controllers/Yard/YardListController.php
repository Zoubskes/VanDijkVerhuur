<?php

declare(strict_types=1);

namespace App\Http\Controllers\Yard;

use App\Http\Controllers\Controller;
use App\Services\Yard\YardListService;
use Inertia\Inertia;
use Inertia\Response;

final class YardListController extends Controller
{
    public function __invoke(YardListService $yardListService): Response
    {
        return Inertia::render('yard/index', ['list' => $yardListService->today()]);
    }
}
