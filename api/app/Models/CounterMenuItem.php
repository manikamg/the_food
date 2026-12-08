<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'counter_id',
    'category_id',
    'name',
    'slug',
    'description',
    'price',
    'image',
    'type',
    'is_popular',
    'is_available',
    'display_order',
])]
class CounterMenuItem extends Model
{
    use HasUuids;

    public function counter(): BelongsTo
    {
        return $this->belongsTo(Counter::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(MenuCategory::class, 'category_id');
    }
}
