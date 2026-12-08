<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'title',
    'subtitle',
    'subtitle_l1',
    'tagline',
    'description',
    'fb_link',
    'insta_link',
    'yt_link',
    'wp_link',
    'address',
    'mobile',
    'email',
    'copywrite',
])]

class FooterSetting extends Model
{
    //
}
