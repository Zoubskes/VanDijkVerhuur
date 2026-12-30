<?php

declare(strict_types=1);

namespace App\Enums;

/**
 * Only decides which drawing is shown. No business rule depends on it.
 */
enum MachineKind: string
{
    case BoomLift = 'boom_lift';
    case ScissorLift = 'scissor_lift';
    case MiniExcavator = 'mini_excavator';
    case PlateCompactor = 'plate_compactor';
    case WheelLoader = 'wheel_loader';
    case Rammer = 'rammer';
    case ConcreteMixer = 'concrete_mixer';
    case Generator = 'generator';
}
