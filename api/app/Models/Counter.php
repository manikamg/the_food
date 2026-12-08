<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable([
    'name',
    'slug',
    'category',
    'category_label',
    'cuisine',
    'description',
    'rating',
    'reviews',
    'image',
    'tag',
    'accent',
    'popular',
    'display_order',
    'is_active',
])]
class Counter extends Model
{
    use HasUuids;

    public function counterMenuItems(): HasMany
    {
        return $this->hasMany(CounterMenuItem::class);
    }

    
}
