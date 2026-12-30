<?php

declare(strict_types=1);

namespace App\Http\Requests\Reservations;

use App\Data\Reservations\CreateReservationData;

final class StoreReservationRequest extends RentalPeriodRequest
{
    /**
     * @return array<string, list<mixed>>
     */
    public function rules(): array
    {
        return [
            ...parent::rules(),
            'companyName' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            ...parent::messages(),
            'companyName.required' => 'Vul de bedrijfsnaam in.',
            'companyName.*' => 'Deze bedrijfsnaam is te lang.',
            'phone.required' => 'Vul het telefoonnummer in.',
            'phone.*' => 'Dit telefoonnummer is te lang.',
        ];
    }

    public function toData(): CreateReservationData
    {
        return new CreateReservationData(
            period: $this->toPeriod(),
            companyName: $this->string('companyName')->toString(),
            phone: $this->string('phone')->toString(),
        );
    }
}
