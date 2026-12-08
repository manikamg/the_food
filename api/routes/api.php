<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\CounterController;
use App\Http\Controllers\Api\V1\MenuCategoryController;
use App\Http\Controllers\Api\V1\CounterMenuItemController;
use App\Http\Controllers\Api\V1\HomeSettingController;
use App\Http\Controllers\Api\V1\FooterSettingController;
use App\Http\Controllers\Api\V1\LogoController;

Route::prefix('v1')->group(function () {
    // Author: G Manikam | Software Engineer | Full Stack Developer ---------------------------

    // Public Authentication Routes -----------------------------------------------------------

        // Counter routes
        Route::get('/counters', [CounterController::class, 'index']);
        Route::post('/counters', [CounterController::class, 'store']);

        // Menu item routes
        Route::get('/counters/{counter}/menu-items', [CounterMenuItemController::class, 'index']);
        Route::get('/counters/{counter}/menu-items/{item}', [CounterMenuItemController::class, 'show']);
        Route::post('/counters/{counter}/menu-items', [CounterMenuItemController::class, 'store']);

        // Home settings routes
        Route::get('/home-settings', [HomeSettingController::class, 'index']);

        // Footer settings routes
        Route::get('/footer-settings', [FooterSettingController::class, 'index']);
        
});
