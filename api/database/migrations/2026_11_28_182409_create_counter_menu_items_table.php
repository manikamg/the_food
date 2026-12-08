<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('counter_menu_items', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));

            $table->foreignUuid('counter_id')
                ->constrained('counters')
                ->cascadeOnDelete();

            $table->foreignUuid('category_id')
                ->constrained('menu_categories')
                ->cascadeOnDelete();

            $table->string('name', 150);
            $table->string('slug', 180);
            $table->text('description')->nullable();
            $table->enum('type', ['veg', 'non-veg']);

            $table->decimal('price', 10, 2);
            $table->text('image')->nullable();
            $table->boolean('is_popular')->default(false);
            $table->boolean('is_available')->default(true);
            $table->unsignedInteger('display_order')->default(0);

            $table->timestampsTz();

            $table->index('category_id');
            $table->index(['counter_id', 'display_order']);
        });

        DB::statement('
            ALTER TABLE counter_menu_items
            ADD CONSTRAINT counter_menu_items_price_check
            CHECK (price >= 0)
        ');
    }

    public function down(): void
    {
        Schema::dropIfExists('counter_menu_items');
    }
};

