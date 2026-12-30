<?php

declare(strict_types=1);

namespace App\Enums;

enum MachineStatus: string
{
    case Available = 'available';
    case Rented = 'rented';
    case InInspection = 'in_inspection';
}
