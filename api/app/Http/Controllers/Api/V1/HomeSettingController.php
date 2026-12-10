<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\Api\V1\HomeSettingService;

// Author: G Manikam | Software Engineer | Full Stack Developer ---------------------------
class HomeSettingController extends Controller
{
    protected $homeSettingService;

    public function __construct(HomeSettingService $homeSettingService)
    {
        $this->homeSettingService = $homeSettingService;
    }

    public function index()
    {
        $homeSettings = $this->homeSettingService->getHomeSettings();

        return response()->json([
            'success' => true,
            'error' => false,
            'message' => 'Home settings retrieved successfully.',
            'data' => $homeSettings,
        ], 200);
    }

}
