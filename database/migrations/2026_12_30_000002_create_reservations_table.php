<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reservations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('machine_id')->constrained()->restrictOnDelete();
            $table->string('company_name');
            $table->string('phone', 50);
            $table->date('pickup_on')->index();
            $table->date('return_on');
            $table->date('blocked_until');
            $table->integer('daily_rate_cents');
            $table->integer('total_cents');
            $table->date('returned_on')->nullable();
            $table->timestampTz('cancelled_at')->nullable();
            $table->timestampsTz();

            $table->index(['machine_id', 'blocked_until']);
        });

        DB::statement(<<<'SQL'
            ALTER TABLE reservations
                ADD CONSTRAINT reservations_company_name_filled CHECK (btrim(company_name) <> ''),
                ADD CONSTRAINT reservations_phone_filled CHECK (btrim(phone) <> ''),
                ADD CONSTRAINT reservations_amounts_positive CHECK (daily_rate_cents > 0 AND total_cents > 0),
                ADD CONSTRAINT reservations_return_after_pickup CHECK (return_on >= pickup_on AND returned_on >= pickup_on),
                ADD CONSTRAINT reservations_inspection_after_return CHECK (blocked_until > COALESCE(returned_on, return_on)),
                ADD CONSTRAINT reservations_no_weekend CHECK (
                    extract(isodow FROM pickup_on) < 6
                    AND extract(isodow FROM return_on) < 6
                    AND extract(isodow FROM blocked_until) < 6
                    AND (returned_on IS NULL OR extract(isodow FROM returned_on) < 6)
                ),
                ADD CONSTRAINT reservations_not_cancelled_and_returned CHECK (returned_on IS NULL OR cancelled_at IS NULL)
            SQL);

        // Lets one constraint combine "same machine" with "overlapping days".
        DB::statement('CREATE EXTENSION IF NOT EXISTS btree_gist');

        // Returned machines are left out: a late return must be recorded even when the next rental has started.
        DB::statement(<<<'SQL'
            ALTER TABLE reservations ADD CONSTRAINT reservations_no_overlap
            EXCLUDE USING gist (
                machine_id WITH =,
                daterange(pickup_on, blocked_until, '[]') WITH &&
            ) WHERE (cancelled_at IS NULL AND returned_on IS NULL)
            SQL);
    }

    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};
