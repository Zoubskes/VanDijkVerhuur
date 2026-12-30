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
        Schema::create('machines', function (Blueprint $table): void {
            $table->id();
            $table->string('name');
            $table->string('number', 50)->unique();
            $table->string('kind', 50);
            $table->integer('daily_rate_cents');
            $table->timestampsTz();
        });

        DB::statement(<<<'SQL'
            ALTER TABLE machines
                ADD CONSTRAINT machines_name_filled CHECK (btrim(name) <> ''),
                ADD CONSTRAINT machines_number_filled CHECK (btrim(number) <> ''),
                ADD CONSTRAINT machines_daily_rate_positive CHECK (daily_rate_cents > 0),
                ADD CONSTRAINT machines_kind_known CHECK (kind IN (
                    'boom_lift', 'scissor_lift', 'mini_excavator', 'plate_compactor',
                    'wheel_loader', 'rammer', 'concrete_mixer', 'generator'
                ))
            SQL);
    }

    public function down(): void
    {
        Schema::dropIfExists('machines');
    }
};
