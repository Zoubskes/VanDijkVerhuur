<?php

declare(strict_types=1);

namespace App\Http\Requests\Reservations;

use App\Rules\Workday;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Http\FormRequest;

final class RegisterReturnRequest extends FormRequest
{
    /**
     * @return array<string, list<mixed>>
     */
    public function rules(): array
    {
        return [
            'returnedOn' => ['bail', 'required', 'date_format:Y-m-d', new Workday, 'before_or_equal:today'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'returnedOn.required' => 'Vul de dag in.',
            'returnedOn.date_format' => 'Vul een geldige dag in.',
            'returnedOn.before_or_equal' => 'Deze dag moet nog komen.',
        ];
    }

    public function returnedOn(): CarbonImmutable
    {
        return CarbonImmutable::parse($this->string('returnedOn')->toString());
    }
}
