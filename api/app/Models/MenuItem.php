<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable([
    'name',
    'slug',
    'description',
    'image',
    'type',
])]
class MenuItem extends Model
{
    use HasUuids;

    public function counterMenuItems(): HasMany
    {
        return $this->hasMany(CounterMenuItem::class);
    }
}
