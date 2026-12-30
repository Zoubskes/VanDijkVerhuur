<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\MachineKind;
use Database\Factories\MachineFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property MachineKind $kind
 */
class Machine extends Model
{
    /** @use HasFactory<MachineFactory> */
    use HasFactory;

    protected $fillable = ['name', 'number', 'kind', 'daily_rate_cents'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['kind' => MachineKind::class];
    }
}
