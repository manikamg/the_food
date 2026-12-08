<?php

namespace App\Services\Api\v1;

use Illuminate\Http\UploadedFile;
use RuntimeException;

class ImageService
{
    public function compressToWebp(UploadedFile $file): string
    {
        if (!function_exists('imagewebp')) {
            throw new RuntimeException('GD WebP support is not available.');
        }

        $image = imagecreatefromstring(
            file_get_contents($file->getRealPath())
        );

        if (!$image) {
            throw new RuntimeException('Unable to process uploaded image.');
        }

        $width = imagesx($image);
        $height = imagesy($image);

        try {
            while (true) {
                ob_start();
                imagewebp($image, null, 100);
                $content = ob_get_clean();

                $size = strlen($content);

                if ($size <= 55 * 1024) {
                    return $content;
                }

                if ($width <= 100 || $height <= 100) {
                    if ($size <= 100 * 1024) {
                        return $content;
                    }

                    throw new RuntimeException(
                        'Image could not be compressed below 100 KB.'
                    );
                }

                $newWidth = max(1, (int) ($width * 0.9));
                $newHeight = max(1, (int) ($height * 0.9));

                $resizedImage = imagecreatetruecolor(
                    $newWidth,
                    $newHeight
                );

                imagealphablending($resizedImage, false);
                imagesavealpha($resizedImage, true);

                imagecopyresampled(
                    $resizedImage,
                    $image,
                    0, 0, 0, 0,
                    $newWidth,
                    $newHeight,
                    $width,
                    $height
                );

                imagedestroy($image);

                $image = $resizedImage;
                $width = $newWidth;
                $height = $newHeight;
            }
        } finally {
            imagedestroy($image);
        }
    }
}

