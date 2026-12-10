<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\Api\V1\FooterSettingService;

// Author: G Manikam | Software Engineer | Full Stack Developer ---------------------------
class FooterSettingController extends Controller
{
    protected $footerSettingService;

    public function __construct(FooterSettingService $footerSettingService)
    {
        $this->footerSettingService = $footerSettingService;
    }

    public function index()
    {
        $footerSettings = $this->footerSettingService->getFooterSettings();

        return response()->json([
            'success' => true,
            'error' => false,
            'message' => 'Footer settings retrieved successfully.',
            'data' => $footerSettings,
        ], 200);
    }
}