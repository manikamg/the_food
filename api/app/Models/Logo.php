<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'image',
    'alt_text',
    'link',
    'is_active',
])]

class Logo extends Model
{
    //
}
