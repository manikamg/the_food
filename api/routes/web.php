<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Web\CounterPageController;
use App\Http\Controllers\Web\CounterMenuController;

// Admin Controllers
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\CounterController;

// Web Routes--------------------------------------------------------------------
Route::get('/', function () {
    return view('welcome');
});
