<?php

namespace App\Services\Api\V1;

use App\Models\Counter;
use App\Models\CounterMenuItem;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use App\Services\Api\V1\ImageService;
use Illuminate\Support\Str;
use Throwable;

class CounterMenuItemService
{

    public function __construct(
        private ImageService $imageService
    ) {}

    public function index(Counter $counter)
    {
        return $counter->counterMenuItems()
            ->with('category:id,name,image,display_order')
            ->orderBy('display_order')
            ->orderBy('name')
            ->get();
    }

    public function show(Counter $counter, string $itemId): CounterMenuItem
    {
        return $counter->counterMenuItems()
            ->with('category:id,name,display_order')
            ->findOrFail($itemId);
    }

    public function store(Counter $counter, array $data): CounterMenuItem
    {
        $imagePath = null;

        try {
            if (($data['image'] ?? null) instanceof UploadedFile) {
                $webpContent = $this->imageService->compressToWebp($data['image']);

                $imagePath = 'counter-menu-items/' . Str::uuid() . '.webp';

                $stored = Storage::disk('public')->put($imagePath, $webpContent);

                if (!$stored) {
                    throw new \RuntimeException(
                        'Unable to store the menu item image.'
                    );
                }

                $data['image'] = Storage::disk('public')->url($imagePath);
            } else {
                unset($data['image']);
            }

            $item = $counter->counterMenuItems()->create($data);

            return $item->load('category:id,name');

        } catch (Throwable $e) {
            if ($imagePath) {
                Storage::disk('public')->delete($imagePath);
            }

            throw $e;
        }
    }


}
