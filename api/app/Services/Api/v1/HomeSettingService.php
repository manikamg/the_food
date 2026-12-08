<?php

namespace App\Services\Api\V1;

use App\Models\HomeSetting;
use Illuminate\Support\Facades\Storage;

class HomeSettingService
{
    // Get the first home settings.
    public function getHomeSettings()
    {
        return HomeSetting::first();
    }

}
