<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('counters', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));

            $table->string('name', 150);
            $table->string('slug', 150)->unique();
            $table->string('category', 100);
            $table->string('category_label', 150);
            $table->string('cuisine', 150);
            $table->text('description');
            $table->decimal('rating', 2, 1)->default(0.0);
            $table->unsignedInteger('reviews')->default(0);
            $table->text('image');
            $table->string('tag', 100)->nullable();
            $table->string('accent', 20)->nullable();
            $table->boolean('popular')->default(false);
            $table->unsignedInteger('display_order')->default(0);
            $table->boolean('is_active')->default(true);

            $table->timestampsTz();


            $table->index('category');
            $table->index('display_order');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('counters');
    }
};
