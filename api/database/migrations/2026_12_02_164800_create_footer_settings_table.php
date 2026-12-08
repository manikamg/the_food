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
        Schema::create('footer_settings', function (Blueprint $table) {
            $table->id();
            $table->string('title', 150);
            $table->string('subtitle', 150);
            $table->string('subtitle_l1', 150);
            $table->string('tagline', 150)->nullable();
            $table->text('description')->nullable();
            $table->string('fb_link', 250);
            $table->string('insta_link', 250);
            $table->string('yt_link', 250);
            $table->string('wp_link', 250);
            $table->text('address');
            $table->string('mobile', 50);
            $table->string('email', 250);
            $table->text('copywrite');
            $table->timestampsTz();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('footer_settings');
    }
};
