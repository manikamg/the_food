<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'image',
    'eyebrow',
    'title_top',
    'title_center',
    'title_highlight',
    'title_end',
    'description',
    'counter_head_description',
    'counter_footer_title',
])]
class HomeSetting extends Model
{
    //
}