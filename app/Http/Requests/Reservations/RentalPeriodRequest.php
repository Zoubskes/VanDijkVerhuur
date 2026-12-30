<?php

declare(strict_types=1);

namespace App\Http\Requests\Reservations;

use App\Data\Reservations\RentalPeriodData;
use App\Rules\Workday;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Http\FormRequest;

/**
 * The rules for a machine and period. The quote and saving share them, so a period that gets a price
 * is never refused for its days afterwards.
 */
abstract class RentalPeriodRequest extends FormRequest
{
    /**
     * @return array<string, list<mixed>>
     */
    public function rules(): array
    {
        return [
            'machineId' => ['bail', 'required', 'integer', 'min:1'],
            'pickupOn' => ['bail', 'required', 'date_format:Y-m-d', new Workday, 'after_or_equal:today', 'before:+2 years'],
            'returnOn' => ['bail', 'required', 'date_format:Y-m-d', new Workday, 'after_or_equal:pickupOn', 'before:+2 years'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'machineId.*' => 'Kies een machine.',
            'pickupOn.required' => 'Vul de ophaaldag in.',
            'pickupOn.date_format' => 'Vul een geldige dag in.',
            'pickupOn.after_or_equal' => 'Deze dag is al voorbij. Kies vandaag of later.',
            'pickupOn.before' => 'Kies een dag binnen twee jaar.',
            'returnOn.required' => 'Vul de terugbrengdag in.',
            'returnOn.date_format' => 'Vul een geldige dag in.',
            'returnOn.after_or_equal' => 'Terugbrengen kan niet vóór het ophalen.',
            'returnOn.before' => 'Kies een dag binnen twee jaar.',
        ];
    }

    public function toPeriod(): RentalPeriodData
    {
        return new RentalPeriodData(
            machineId: $this->integer('machineId'),
            pickupOn: CarbonImmutable::parse($this->string('pickupOn')->toString()),
            returnOn: CarbonImmutable::parse($this->string('returnOn')->toString()),
        );
    }
}
