<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('home_settings', function (Blueprint $table) {
            $table->id();
            $table->text('image')->nullable();
            $table->string('eyebrow', 150);
            $table->string('title_top', 100);
            $table->string('title_center', 100);
            $table->string('title_highlight', 100)->nullable();
            $table->string('title_end', 100)->nullable();
            $table->text('description')->nullable();
            $table->text('counter_head_description')->nullable();
            $table->string('counter_footer_title')->nullable();
            $table->timestampsTz();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('home_settings');
    }
};
