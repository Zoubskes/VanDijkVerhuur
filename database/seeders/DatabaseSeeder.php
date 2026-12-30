<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\MachineKind;
use App\Models\Machine;
use App\Models\Reservation;
use App\Services\Reservations\RentalPriceCalculator;
use App\Support\Day;
use App\Support\Workdays;
use Carbon\CarbonImmutable;
use Illuminate\Database\Seeder;

/**
 * Made-up demo data. All days are relative to today, so every status and state is always visible.
 */
final class DatabaseSeeder extends Seeder
{
    public function __construct(
        private readonly Workdays $workdays,
        private readonly RentalPriceCalculator $priceCalculator,
    ) {}

    public function run(): void
    {
        foreach ([
            ['Hoogwerker 12 meter', 'HW-012', MachineKind::BoomLift, 14500],
            ['Hoogwerker 16 meter', 'HW-016', MachineKind::BoomLift, 18500],
            ['Hoogwerker 20 meter', 'HW-020', MachineKind::BoomLift, 24000],
            ['Schaarlift 8 meter', 'SL-008', MachineKind::ScissorLift, 9500],
            ['Minigraver 1,0 ton', 'MG-010', MachineKind::MiniExcavator, 9000],
            ['Minigraver 1,8 ton', 'MG-018', MachineKind::MiniExcavator, 11000],
            ['Minigraver 2,7 ton', 'MG-027', MachineKind::MiniExcavator, 13500],
            ['Trilplaat 90 kilo', 'TP-090', MachineKind::PlateCompactor, 3500],
            ['Trilplaat 160 kilo', 'TP-160', MachineKind::PlateCompactor, 4500],
            ['Trilplaat 400 kilo', 'TP-400', MachineKind::PlateCompactor, 7000],
            ['Knikmops 1,2 ton', 'KM-012', MachineKind::WheelLoader, 12500],
            ['Trilstamper', 'TS-065', MachineKind::Rammer, 3800],
            ['Betonmolen 140 liter', 'BM-140', MachineKind::ConcreteMixer, 2500],
            ['Aggregaat 6 kVA', 'AG-006', MachineKind::Generator, 4000],
        ] as [$name, $number, $kind, $dailyRateCents]) {
            Machine::query()->create(['name' => $name, 'number' => $number, 'kind' => $kind, 'daily_rate_cents' => $dailyRateCents]);
        }

        $this->reserve('TP-090', 'Stratenmakersbedrijf Kuiper', '0187-555 014', -9, -7, returned: -7);
        // Agreed before the yearly price increase, so the total differs from the current daily rate.
        $this->reserve('MG-010', 'Bouwbedrijf Jansen', '0187-555 021', -8, -5, returned: -4, dailyRateCents: 8500);
        $this->reserve('HW-020', 'Schilderwerken De Wit', '010-555 0132', -6, -4, isCancelled: true);
        $this->reserve('MG-018', 'Hoveniersbedrijf Groen', '06-555 01 446', -5, -2);
        $this->reserve('SL-008', 'Installatiebureau Smit', '010-555 0177', -4, -1, returned: -1);
        $this->reserve('TP-160', 'Van Vliet Bestrating', '0187-555 038', -3, 1, returned: 0);
        $this->reserve('HW-012', 'Bouwbedrijf Jansen', '0187-555 021', -2, 2);
        $this->reserve('TP-400', 'Aannemer Bakker & Zn', '078-555 0109', -2, 0);
        $this->reserve('BM-140', 'Metselwerken Peeters', '06-555 01 780', -1, 0);
        $this->reserve('MG-018', 'Rioolservice Zuid', '010-555 0190', 0, 3);
        $this->reserve('HW-016', 'Dakdekkers Verhoeven', '06-555 01 213', 0, 4);
        $this->reserve('TS-065', 'Van Vliet Bestrating', '0187-555 038', 0, 1);
        $this->reserve('KM-012', 'Tuincentrum De Linde', '078-555 0155', 2, 4);
        $this->reserve('HW-012', 'Schilderwerken De Wit', '010-555 0132', 6, 8);
        $this->reserve('MG-027', 'Aannemer Bakker & Zn', '078-555 0109', 3, 7, isCancelled: true);
    }

    /**
     * Days are a number of workdays before or after today.
     */
    private function reserve(
        string $machineNumber,
        string $companyName,
        string $phone,
        int $pickup,
        int $return,
        ?int $returned = null,
        ?int $dailyRateCents = null,
        bool $isCancelled = false,
    ): void {
        $machine = Machine::query()->where('number', $machineNumber)->firstOrFail();
        $pickupOn = $this->workday($pickup);
        $returnOn = $this->workday($return);
        $returnedOn = $returned === null ? null : $this->workday($returned);
        $price = $this->priceCalculator->calculate($dailyRateCents ?? $machine->daily_rate_cents, $pickupOn, $returnOn);

        Reservation::query()->create([
            'machine_id' => $machine->id,
            'company_name' => $companyName,
            'phone' => $phone,
            'pickup_on' => Day::toText($pickupOn),
            'return_on' => Day::toText($returnOn),
            'blocked_until' => Day::toText($this->workdays->next($returnedOn ?? $returnOn)),
            'daily_rate_cents' => $price->dailyRateCents,
            'total_cents' => $price->totalCents,
            'returned_on' => $returnedOn === null ? null : Day::toText($returnedOn),
            'cancelled_at' => $isCancelled ? $pickupOn->min(CarbonImmutable::now()) : null,
        ]);
    }

    private function workday(int $offset): CarbonImmutable
    {
        $day = $this->workdays->latestUpTo(CarbonImmutable::today());

        for ($step = 0; $step < abs($offset); $step++) {
            $day = $offset > 0 ? $this->workdays->next($day) : $this->workdays->latestUpTo($day->subDay());
        }

        return $day;
    }
}
