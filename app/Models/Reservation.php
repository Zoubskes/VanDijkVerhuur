<?php

declare(strict_types=1);

namespace App\Models;

use Carbon\CarbonImmutable;
use Database\Factories\ReservationFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property CarbonImmutable $pickup_on
 * @property CarbonImmutable $return_on
 * @property CarbonImmutable $blocked_until
 * @property CarbonImmutable|null $returned_on
 * @property CarbonImmutable|null $cancelled_at
 */
class Reservation extends Model
{
    /** @use HasFactory<ReservationFactory> */
    use HasFactory;

    protected $fillable = [
        'machine_id', 'company_name', 'phone', 'pickup_on', 'return_on', 'blocked_until',
        'daily_rate_cents', 'total_cents', 'returned_on', 'cancelled_at',
    ];

    /**
     * @return BelongsTo<Machine, $this>
     */
    public function machine(): BelongsTo
    {
        return $this->belongsTo(Machine::class);
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'pickup_on' => 'immutable_date',
            'return_on' => 'immutable_date',
            'blocked_until' => 'immutable_date',
            'returned_on' => 'immutable_date',
            'cancelled_at' => 'immutable_datetime',
        ];
    }
}
