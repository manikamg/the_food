<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\View;
use App\Services\Api\V1\LogoService;
use App\Services\Api\V1\FooterSettingService;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        View::composer('layouts.website', function ($view) {

            $logoService = app(LogoService::class);
            $footerSettingService = app(FooterSettingService::class);

            $view->with([
                'logos' => $logoService->getAllLogos(),
                'footerSettings' => $footerSettingService->getFooterSettings(),
            ]);

        });  
    }
}