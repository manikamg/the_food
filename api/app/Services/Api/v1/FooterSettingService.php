<?php

namespace App\Services\Api\V1;

use App\Models\FooterSetting;

class FooterSettingService
{
    // Get the first footer setting.
    public function getFooterSettings()
    {
        return FooterSetting::first();
    }

}