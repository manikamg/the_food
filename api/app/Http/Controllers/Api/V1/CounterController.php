<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Services\Api\V1\CounterService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

// Author: G Manikam | Software Engineer | Full Stack Developer ---------------------------
class CounterController extends Controller
{
    public function __construct(
        protected CounterService $counterService
    ) {
    }

    public function index(): JsonResponse
    {
        $counters = $this->counterService->getAllCounters();

        return response()->json([
            'success' => true,
            'message' => 'Counters retrieved successfully.',
            'data' => $counters,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $image = $request->file('image');

        if ($image && !$image->isValid()) {
            $error = match ($image->getError()) {
                UPLOAD_ERR_INI_SIZE =>
                    'Image exceeds the PHP upload_max_filesize limit.',

                UPLOAD_ERR_FORM_SIZE =>
                    'Image exceeds the form upload size limit.',

                UPLOAD_ERR_PARTIAL =>
                    'Image was only partially uploaded.',

                UPLOAD_ERR_NO_FILE =>
                    'No image file was uploaded.',

                UPLOAD_ERR_NO_TMP_DIR =>
                    'PHP temporary upload directory is missing.',

                UPLOAD_ERR_CANT_WRITE =>
                    'Failed to write image to disk.',

                UPLOAD_ERR_EXTENSION =>
                    'A PHP extension stopped the upload.',

                default =>
                    'Unknown image upload error.',
            };

            return response()->json([
                'success' => false,
                'message' => 'Image upload failed.',
                'error' => $error,
            ], 422);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'slug' => ['required', 'string', 'max:150', 'unique:counters,slug'],
            'category' => ['required', 'string', 'max:100'],
            'category_label' => ['required', 'string', 'max:150'],
            'cuisine' => ['required', 'string', 'max:150'],
            'description' => ['required', 'string'],
            'rating' => ['nullable', 'numeric', 'between:0,9.9'],
            'reviews' => ['nullable', 'integer', 'min:0'],
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp,avif', 'max:5120'],
            'tag' => ['nullable', 'string', 'max:100'],
            'accent' => ['nullable', 'string', 'max:20'],
            'popular' => ['sometimes', 'boolean'],
            'display_order' => ['sometimes', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        try {
            $counter = $this->counterService->createCounter($validated);

            return response()->json([
                'success' => true,
                'message' => 'Counter created successfully.',
                'data' => $counter,
            ], 201);

        } catch (\Throwable $exception) {
            report($exception);

            return response()->json([
                'success' => false,
                'message' => 'Failed to create counter.',
                'error' => config('app.debug')
                    ? $exception->getMessage()
                    : 'An unexpected server error occurred.',
            ], 500);
        }
    }

    public function show(string $id): JsonResponse
    {
        $counter = $this->counterService->getCounterById($id);

        return response()->json([
            'success' => true,
            'message' => 'Counter retrieved successfully.',
            'data' => $counter,
        ]);
    }

}
