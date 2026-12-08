<?php

namespace App\Services\Api\V1;

use App\Models\Counter;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;


class CounterService
{
    public function getAllCounters()
    {
        return Counter::query()
            ->where('is_active', true)
            ->orderBy('display_order')
            ->get();
    }

    public function getCounterById(string $id)
    {
        return Counter::findOrFail($id);
    }

    public function createCounter(array $data)
    {
        $image = $data['image'];
        unset($data['image']);

        $imagePath = null;

        try {
            $imagePath = $image->store('counters', 'public');

            if (!$imagePath) {
                throw new \RuntimeException(
                    'Unable to store the uploaded image.'
                );
            }

            $imageUrl = Storage::disk('public')->url($imagePath);

            return DB::transaction(function () use ($data, $imageUrl) {
                return Counter::create([
                    ...$data,
                    'image' => $imageUrl,
                ]);
            });

        } catch (\Throwable $exception) {
            if ($imagePath) {
                Storage::disk('public')->delete($imagePath);
            }

            throw $exception;
        }
    }

}