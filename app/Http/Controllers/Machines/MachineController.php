<?php

declare(strict_types=1);

namespace App\Http\Controllers\Machines;

use App\Enums\MachineStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\PageFilters;
use App\Services\Machines\MachineService;
use App\Support\Day;
use Inertia\Inertia;
use Inertia\Response;

final class MachineController extends Controller
{
    public function index(PageFilters $filters, MachineService $machineService): Response
    {
        $search = $filters->text('zoek');
        $status = MachineStatus::tryFrom($filters->text('status'));
        $from = $filters->day('vanaf');

        return Inertia::render('machines/index', [
            'overview' => $machineService->overview($search, $status, $from),
            'filters' => [
                'search' => $search,
                'status' => $status,
                'from' => $from === null ? null : Day::toText($from),
            ],
        ]);
    }
}
